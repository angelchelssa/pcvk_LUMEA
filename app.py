import base64
import math
from pathlib import Path

import cv2
import dlib
import joblib
import numpy as np
from flask import Flask, jsonify, request, send_from_directory

BASE_DIR = Path(__file__).resolve().parent
PREDICTOR_CANDIDATES = [
    BASE_DIR / "shape_predictor_68_face_landmarks.dat",
    BASE_DIR.parent / "shape_predictor_68_face_landmarks.dat",
]
PREDICTOR_PATH = next((p for p in PREDICTOR_CANDIDATES if p.exists()), PREDICTOR_CANDIDATES[0])
MODEL_PATH = BASE_DIR / "model_svm_bentuk_wajah.joblib"

app = Flask(__name__, static_folder=str(BASE_DIR), static_url_path="")

dlib_detector = dlib.get_frontal_face_detector()
dlib_predictor = dlib.shape_predictor(str(PREDICTOR_PATH))
bundle = joblib.load(MODEL_PATH)
svm_model = bundle["model"]
scaler = bundle["scaler"]
label_encoder = bundle["label_encoder"]
best_params = bundle.get("best_params", {})

SHAPE_DISPLAY_NAMES = {
    "Heart": "Hati (Heart)",
    "Oblong": "Lonjong (Oblong)",
    "Oval": "Oval (Oval)",
    "Round": "Bulat (Round)",
    "Square": "Kotak (Square)",
}


def detect_face_strict(image_bgr):
    h_img, w_img = image_bgr.shape[:2]
    gray = cv2.cvtColor(image_bgr, cv2.COLOR_BGR2GRAY)

    rects = dlib_detector(gray, 1)
    if len(rects) == 0:
        rects = dlib_detector(cv2.equalizeHist(gray), 2)

    if len(rects) > 0:
        rect = max(rects, key=lambda r: r.width() * r.height())
        x, y, w, h = int(rect.left()), int(rect.top()), int(rect.width()), int(rect.height())
        shape = dlib_predictor(gray, rect)
        landmarks = np.array([[int(shape.part(i).x), int(shape.part(i).y)] for i in range(68)])

        lm19 = landmarks[19]
        lm24 = landmarks[24]
        forehead_x = int((lm19[0] + lm24[0]) // 2)
        forehead_y = int((lm19[1] + lm24[1]) // 2 - 20)

        if 0 <= forehead_x < w_img and 0 <= forehead_y < h_img:
            return True, (x, y, w, h), landmarks, (forehead_x, forehead_y), "Dlib"
        return False, None, None, None, "Forehead Out-of-Bounds"

    return False, None, None, None, "Not Detected"


def preprocess_and_detect_hairline(image_bgr, landmarks, forehead_pt):
    h_img, w_img = image_bgr.shape[:2]
    fx, fy = int(forehead_pt[0]), int(forehead_pt[1])

    # 1. Grayscale
    gray = cv2.cvtColor(image_bgr, cv2.COLOR_BGR2GRAY)

    # 2. Histogram Equalization
    equalized = cv2.equalizeHist(gray)

    # 3. Dynamic Skin Masking pada Dahi (HSV 7x7)
    hsv = cv2.cvtColor(image_bgr, cv2.COLOR_BGR2HSV)
    pad = 3
    y1, y2 = max(0, fy - pad), min(h_img, fy + pad + 1)
    x1, x2 = max(0, fx - pad), min(w_img, fx + pad + 1)
    forehead_roi_hsv = hsv[y1:y2, x1:x2]

    mean_h = float(np.mean(forehead_roi_hsv[:, :, 0]))
    mean_s = float(np.mean(forehead_roi_hsv[:, :, 1]))
    mean_v = float(np.mean(forehead_roi_hsv[:, :, 2]))

    lower_skin = np.array([
        max(0, int(mean_h - 25)),
        max(30, int(mean_s - 55)),
        max(40, int(mean_v - 70)),
    ], dtype=np.uint8)
    upper_skin = np.array([
        min(179, int(mean_h + 25)),
        min(255, int(mean_s + 60)),
        min(255, int(mean_v + 70)),
    ], dtype=np.uint8)
    skin_mask = cv2.inRange(hsv, lower_skin, upper_skin)

    # 4. Gaussian Blur & Canny Edge Detection
    blurred_mask = cv2.GaussianBlur(skin_mask, (5, 5), 0)
    canny_edges = cv2.Canny(blurred_mask, 50, 150)

    # 5. Scanning Upward untuk 3 Titik Batas Atas Wajah (Kiri, Tengah, Kanan)
    face_h = abs(int(landmarks[8][1]) - fy)
    win_half = max(3, int(w_img * 0.015))

    def _scan_hairline_y(sx, sy):
        max_scan_y = max(0, sy - int(face_h * 0.9))
        hy = None
        for y in range(max(0, sy - int(face_h * 0.12)), max_scan_y, -1):
            x_min_w = max(0, sx - win_half)
            x_max_w = min(w_img, sx + win_half + 1)
            if np.any(canny_edges[y, x_min_w:x_max_w] > 0):
                hy = y
                break
        if hy is None or hy >= sy:
            hy = max(0, sy - int(face_h * 0.35))
            return int(hy), False
        return int(hy), True

    lx_start = max(0, min(w_img - 1, int(landmarks[19][0])))
    ly_start = max(0, min(h_img - 1, int(landmarks[19][1]) - 20))
    rx_start = max(0, min(w_img - 1, int(landmarks[24][0])))
    ry_start = max(0, min(h_img - 1, int(landmarks[24][1]) - 20))

    (hy_left, edge_left), (hy_center, edge_center), (hy_right, edge_right) = [
        _scan_hairline_y(sx, sy) for sx, sy in [(lx_start, ly_start), (fx, fy), (rx_start, ry_start)]
    ]

    hairline_left = (int(lx_start), int(hy_left))
    hairline_center = (int(fx), int(hy_center))
    hairline_right = (int(rx_start), int(hy_right))
    hairline_pts = [hairline_left, hairline_center, hairline_right]
    landmarks_71 = np.vstack([landmarks, hairline_pts])

    return {
        "gray": gray,
        "equalized": equalized,
        "skin_mask": skin_mask,
        "blurred_mask": blurred_mask,
        "canny_edges": canny_edges,
        "hairline_pt": hairline_center,
        "hairline_pts": hairline_pts,
        "landmarks_71": landmarks_71,
        "edge_detected": edge_center,
        "edge_detected_3": [edge_left, edge_center, edge_right],
    }


def hitung_jarak(titik_a, titik_b):
    return math.hypot(titik_a[0] - titik_b[0], titik_a[1] - titik_b[1])


def hitung_sudut(titik_pusat, titik_target):
    return math.degrees(math.atan2(titik_target[1] - titik_pusat[1], titik_target[0] - titik_pusat[0]))


def hitung_sudut_3titik(a, b, c):
    v1 = (a[0] - b[0], a[1] - b[1])
    v2 = (c[0] - b[0], c[1] - b[1])
    n1 = math.hypot(v1[0], v1[1]) + 1e-6
    n2 = math.hypot(v2[0], v2[1]) + 1e-6
    cos_val = max(-1.0, min(1.0, (v1[0] * v2[0] + v1[1] * v2[1]) / (n1 * n2)))
    return math.degrees(math.acos(cos_val))


def ekstrak_26_fitur(landmarks_71):
    lm = landmarks_71
    p1 = lm[0]; p3 = lm[2]; p5 = lm[4]; p7 = lm[6]
    p9 = lm[8]
    p11 = lm[10]; p13 = lm[12]; p15 = lm[14]; p17 = lm[16]
    p18 = lm[17]
    p27 = lm[26]
    p34 = lm[33]
    p58 = lm[57]
    hl_kiri = lm[68]
    hl_tengah = lm[69]
    hl_kanan = lm[70]

    mid_alis = np.array([(lm[19][0] + lm[24][0]) / 2.0, (lm[19][1] + lm[24][1]) / 2.0], dtype=np.float64)
    v_up = mid_alis - np.array(p9, dtype=np.float64)
    u_y = v_up / (np.linalg.norm(v_up) + 1e-8)

    lebar_wajah = math.hypot(p1[0] - p17[0], p1[1] - p17[1]) + 1e-5
    tinggi_wajah = math.hypot(p9[0] - hl_tengah[0], p9[1] - hl_tengah[1])
    lebar_rahang = math.hypot(p5[0] - p13[0], p5[1] - p13[1]) + 1e-5
    dagu_ke_mulut = math.hypot(p9[0] - p58[0], p9[1] - p58[1])
    tinggi_dlib = math.hypot(p9[0] - mid_alis[0], p9[1] - mid_alis[1]) + 1e-5
    lebar_dahi = math.hypot(p18[0] - p27[0], p18[1] - p27[1])
    tinggi_bawah = math.hypot(p9[0] - p34[0], p9[1] - p34[1])
    lebar_pipi = math.hypot(p3[0] - p15[0], p3[1] - p15[1])
    lebar_rahang_bawah = math.hypot(p7[0] - p11[0], p7[1] - p11[1]) + 1e-5

    f1 = tinggi_wajah / lebar_wajah
    f2 = lebar_rahang / lebar_wajah
    f3 = dagu_ke_mulut / lebar_rahang
    f20 = tinggi_dlib / lebar_wajah
    f21 = lebar_dahi / lebar_rahang
    f22 = (hitung_sudut_3titik(p3, p5, p7) + hitung_sudut_3titik(p15, p13, p11)) / 2.0
    f23 = tinggi_bawah / lebar_wajah
    f24 = lebar_pipi / lebar_rahang_bawah

    h_kiri = float(np.dot(np.array(hl_kiri, dtype=np.float64) - mid_alis, u_y))
    h_tengah = float(np.dot(np.array(hl_tengah, dtype=np.float64) - mid_alis, u_y))
    h_kanan = float(np.dot(np.array(hl_kanan, dtype=np.float64) - mid_alis, u_y))

    f25 = (h_tengah - 0.5 * (h_kiri + h_kanan)) / tinggi_dlib
    f26 = (h_kiri + h_kanan - 2.0 * h_tengah) / (math.hypot(hl_kiri[0] - hl_kanan[0], hl_kiri[1] - hl_kanan[1]) + 1e-5)

    sudut_kiri = [hitung_sudut(p9, lm[i]) for i in range(0, 8)]
    sudut_kanan = [hitung_sudut(p9, lm[j]) for j in range(9, 17)]

    return [f1, f2, f3, *sudut_kiri, *sudut_kanan, f20, f21, f22, f23, f24, f25, f26]


def decode_image_from_payload(payload):
    data_url = payload.get("imageDataUrl") or ""
    image_path = payload.get("imagePath") or ""

    if data_url:
        if "," not in data_url:
            return None
        try:
            raw_bytes = base64.b64decode(data_url.split(",", 1)[1])
            return cv2.imdecode(np.frombuffer(raw_bytes, np.uint8), cv2.IMREAD_COLOR)
        except Exception:
            return None

    if image_path:
        resolved = (BASE_DIR / image_path.lstrip("/")).resolve()
        if not str(resolved).startswith(str(BASE_DIR.resolve())) or not resolved.is_file():
            return None
        return cv2.imread(str(resolved))

    return None


@app.route("/")
def serve_index():
    return send_from_directory(str(BASE_DIR), "index.html")


@app.route("/api/check-face", methods=["POST"])
def check_face():
    payload = request.get_json(silent=True) or {}
    img_bgr = decode_image_from_payload(payload)
    if img_bgr is None:
        return jsonify({"aligned": False, "hint": "Frame kamera gagal dibaca."})

    detected, bbox, landmarks, _, _ = detect_face_strict(img_bgr)
    if not detected:
        return jsonify({"aligned": False, "hint": "Wajah belum terdeteksi di bingkai"})

    h_img, w_img = img_bgr.shape[:2]
    x, y, w, h = bbox
    cx = (x + w * 0.5) / w_img
    cy = (y + h * 0.5) / h_img
    fw = w / w_img
    fh = h / h_img

    centered = 0.28 <= cx <= 0.72 and 0.22 <= cy <= 0.75
    sized = 0.18 <= fw <= 0.75 and 0.22 <= fh <= 0.88
    if not centered:
        return jsonify({"aligned": False, "hint": "Posisikan wajah di tengah lingkaran"})
    if not sized:
        return jsonify({"aligned": False, "hint": "Dekatkan wajah ke kamera" if fw < 0.18 else "Jauhkan sedikit dari kamera"})

    return jsonify({"aligned": True, "bbox": {"cx": cx, "cy": cy, "w": fw}})


@app.route("/api/analyze", methods=["POST"])
def analyze():
    payload = request.get_json(silent=True) or {}
    img_bgr = decode_image_from_payload(payload)
    if img_bgr is None:
        return jsonify({"ok": False, "error": "Gagal membaca berkas gambar."}), 400

    detected, _, landmarks, forehead_pt, reason = detect_face_strict(img_bgr)
    if not detected:
        msg = (
            "Titik dahi berada di luar batas gambar. Gunakan foto wajah yang lebih utuh."
            if reason == "Forehead Out-of-Bounds"
            else "Wajah tidak terdeteksi oleh Dlib. Gunakan foto wajah menghadap depan yang jelas."
        )
        return jsonify({"ok": False, "error": msg}), 422

    res = preprocess_and_detect_hairline(img_bgr, landmarks, forehead_pt)
    lm71 = res["landmarks_71"]
    hl_pts = res["hairline_pts"]
    edge_detected = res["edge_detected"]

    n_expected = getattr(scaler, "n_features_in_", 26)
    feats = np.array([ekstrak_26_fitur(lm71)[:n_expected]], dtype=np.float64)
    feats_scaled = scaler.transform(feats)

    pred_idx = int(svm_model.predict(feats_scaled)[0])
    pred_shape = str(label_encoder.inverse_transform([pred_idx])[0]).capitalize()

    dec_scores = np.asarray(svm_model.decision_function(feats_scaled)[0], dtype=np.float64)
    exp_vals = np.exp((dec_scores - np.max(dec_scores)) * 1.15)
    probs = exp_vals / np.sum(exp_vals)
    classes = [str(c).capitalize() for c in label_encoder.classes_]
    pct_map = {cls: round(float(p) * 100.0, 1) for cls, p in zip(classes, probs)}
    scores_list = sorted(
        [
            {
                "key": cls,
                "name": SHAPE_DISPLAY_NAMES.get(cls, cls),
                "pct": pct_map[cls],
                "active": cls == pred_shape,
            }
            for cls in classes
        ],
        key=lambda x: x["pct"],
        reverse=True,
    )
    confidence = max(55.0, min(98.5, pct_map[pred_shape]))

    h_img, w_img = img_bgr.shape[:2]

    def norm_pt(pt):
        return {"x": float(pt[0]) / w_img, "y": float(pt[1]) / h_img}

    forehead_w = hitung_jarak(lm71[17], lm71[26])
    cheek_w = hitung_jarak(lm71[0], lm71[16])
    jaw_w = hitung_jarak(lm71[4], lm71[12])
    face_len = hitung_jarak(lm71[69], lm71[8])
    max_w = max(forehead_w, cheek_w, jaw_w, 1.0)
    lw_ratio = face_len / max(cheek_w, 1.0)

    c_val = best_params.get("C", 500)
    g_val = best_params.get("gamma", 0.001)

    return jsonify({
        "ok": True,
        "shape": pred_shape,
        "confidence": confidence,
        "scores": scores_list,
        "ratios": {
            "lengthToWidth": f"{lw_ratio:.2f} : 1",
            "forehead": f"{round((forehead_w / max_w) * 100)}%",
            "cheekbone": f"{round((cheek_w / max_w) * 100)}%",
            "jawline": f"{round((jaw_w / max_w) * 100)}%",
        },
        "pcvkMetrics": {
            "modelName": f"SVM RBF (C={c_val}, γ={g_val}) · {n_expected} Fitur · Dlib",
            "hairlineMethod": "HSV + Canny (3 Titik)" if edge_detected else "Adaptive Fallback (3 Titik)",
        },
        "guides": {
            "top": norm_pt(hl_pts[1]),
            "foreheadPt": norm_pt(forehead_pt),
            "hairlinePts": [norm_pt(p) for p in hl_pts],
            "landmarks69": [norm_pt(p) for p in lm71[:68]] + [norm_pt(hl_pts[1])],
            "chin": norm_pt(lm71[8]),
            "forehead": {
                "x1": float(lm71[17][0]) / w_img,
                "y1": float(lm71[17][1]) / h_img,
                "x2": float(lm71[26][0]) / w_img,
                "y2": float(lm71[26][1]) / h_img,
            },
            "cheek": {
                "x1": float(lm71[0][0]) / w_img,
                "y1": float(lm71[0][1]) / h_img,
                "x2": float(lm71[16][0]) / w_img,
                "y2": float(lm71[16][1]) / h_img,
            },
            "jaw": {
                "x1": float(lm71[4][0]) / w_img,
                "y1": float(lm71[4][1]) / h_img,
                "x2": float(lm71[12][0]) / w_img,
                "y2": float(lm71[12][1]) / h_img,
            },
            "source": "dlib",
        },
    })


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
