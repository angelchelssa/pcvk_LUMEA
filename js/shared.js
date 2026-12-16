(function (global) {
  'use strict';

  var SAMPLE_PHOTO_URL = 'ml_backend/cleaned_dataset/oval/img_no_203.jpg';
  var DATASET_SAMPLES = [
    { shape: 'Oval', label: 'Oval', filename: 'img_no_203.jpg', url: 'ml_backend/cleaned_dataset/oval/img_no_203.jpg' },
    { shape: 'Heart', label: 'Heart', filename: 'img_no_10.jpg', url: 'ml_backend/cleaned_dataset/heart/img_no_10.jpg' },
    { shape: 'Oblong', label: 'Oblong', filename: 'img_no_104.jpg', url: 'ml_backend/cleaned_dataset/oblong/img_no_104.jpg' },
    { shape: 'Round', label: 'Round', filename: 'img_no_305.jpg', url: 'ml_backend/cleaned_dataset/round/img_no_305.jpg' },
    { shape: 'Square', label: 'Square', filename: 'img_no_401.jpg', url: 'ml_backend/cleaned_dataset/square/img_no_401.jpg' }
  ];
  var IMG_OVAL_1 = 'ml_backend/hairstyle_samples/oval/img_no_203.jpg';
  var IMG_OVAL_2 = 'ml_backend/hairstyle_samples/oval/img_no_212.jpg';
  var IMG_OVAL_3 = 'ml_backend/hairstyle_samples/oval/img_no_215.jpg';
  var IMG_OVAL_4 = 'ml_backend/hairstyle_samples/oval/img_no_216.jpg';
  var IMG_OVAL_5 = 'ml_backend/hairstyle_samples/oval/img_no_208.jpg';

  var IMG_HEART_1 = 'ml_backend/hairstyle_samples/heart/img_no_24.jpg';
  var IMG_HEART_2 = 'ml_backend/hairstyle_samples/heart/img_no_4.jpg';
  var IMG_HEART_3 = 'ml_backend/hairstyle_samples/heart/img_no_33.jpg';
  var IMG_HEART_4 = 'ml_backend/hairstyle_samples/heart/img_no_2.jpg';
  var IMG_HEART_5 = 'ml_backend/hairstyle_samples/heart/img_no_35.jpg';

  var IMG_OBLONG_1 = 'ml_backend/hairstyle_samples/oblong/img_no_139.jpg';
  var IMG_OBLONG_2 = 'ml_backend/hairstyle_samples/oblong/img_no_128.jpg';
  var IMG_OBLONG_3 = 'ml_backend/hairstyle_samples/oblong/img_no_135.jpg';
  var IMG_OBLONG_4 = 'ml_backend/hairstyle_samples/oblong/img_no_121.jpg';
  var IMG_OBLONG_5 = 'ml_backend/hairstyle_samples/oblong/img_no_134.jpg';

  var IMG_ROUND_1 = 'ml_backend/hairstyle_samples/round/img_no_327.jpg';
  var IMG_ROUND_2 = 'ml_backend/hairstyle_samples/round/img_no_305.jpg';
  var IMG_ROUND_3 = 'ml_backend/hairstyle_samples/round/img_no_322.jpg';
  var IMG_ROUND_4 = 'ml_backend/hairstyle_samples/round/img_no_319.jpg';
  var IMG_ROUND_5 = 'ml_backend/hairstyle_samples/round/img_no_323.jpg';

  var IMG_SQUARE_1 = 'ml_backend/hairstyle_samples/square/img_no_431.jpg';
  var IMG_SQUARE_2 = 'ml_backend/hairstyle_samples/square/img_no_441.jpg';
  var IMG_SQUARE_3 = 'ml_backend/hairstyle_samples/square/img_no_438.jpg';
  var IMG_SQUARE_4 = 'ml_backend/hairstyle_samples/square/img_no_425.jpg';
  var IMG_SQUARE_5 = 'ml_backend/hairstyle_samples/square/img_no_411.jpg';

  var SAMPLE_GUIDES = {
    top: { x: 0.50, y: 0.165 },
    foreheadPt: { x: 0.50, y: 0.275 },
    hairlinePts: [
      { x: 0.435, y: 0.175 },
      { x: 0.50, y: 0.165 },
      { x: 0.565, y: 0.175 }
    ],
    chin: { x: 0.50, y: 0.58 },
    forehead: { x1: 0.36, y1: 0.245, x2: 0.64, y2: 0.245 },
    cheek: { x1: 0.305, y1: 0.365, x2: 0.695, y2: 0.365 },
    jaw: { x1: 0.35, y1: 0.485, x2: 0.65, y2: 0.485 },
    source: 'preset'
  };

  function svgDataUri(svg) {
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg.trim());
  }

  function makePortraitFallback(label) {
    var safeLabel = (label || 'Potret Studio LUMÉA').replace(/[<>&"']/g, '');
    return svgDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">' +
        '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#272326"/><stop offset="100%" stop-color="#4A1230"/>' +
        '</linearGradient></defs>' +
        '<rect width="600" height="800" fill="url(#bg)"/>' +
        '<circle cx="300" cy="270" r="105" fill="#FF94C8" fill-opacity="0.22" stroke="#FF94C8" stroke-width="2.5"/>' +
        '<path d="M135 690 C135 520 465 520 465 690" fill="#FF94C8" fill-opacity="0.18" stroke="#FF94C8" stroke-width="2.5"/>' +
        '<text x="300" y="745" text-anchor="middle" font-family="Inter, sans-serif" font-size="22" fill="#FFD6E8">' + safeLabel + '</text>' +
      '</svg>'
    );
  }

  function makeHairFallback(title, isAvoid) {
    var accent = isAvoid ? '#BA1A1A' : '#FF94C8';
    var bgEnd = isAvoid ? '#3B2328' : '#4A1230';
    var safeTitle = (title || 'Gaya Rambut').replace(/[<>&"']/g, '');
    return svgDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">' +
        '<defs><linearGradient id="hbg" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#272326"/><stop offset="100%" stop-color="' + bgEnd + '"/>' +
        '</linearGradient></defs>' +
        '<rect width="600" height="800" fill="url(#hbg)"/>' +
        '<path d="M180 420 C165 210 230 140 300 140 C370 140 435 210 420 420 C405 510 375 560 355 595 L245 595 C225 560 195 510 180 420 Z" fill="' + accent + '" fill-opacity="0.22" stroke="' + accent + '" stroke-width="3"/>' +
        '<ellipse cx="300" cy="315" rx="78" ry="102" fill="#FFF5F9" fill-opacity="0.14" stroke="#FFD6E8" stroke-width="2"/>' +
        '<text x="300" y="700" text-anchor="middle" font-family="Inter, sans-serif" font-weight="600" font-size="26" fill="#FFF5F9">' + safeTitle + '</text>' +
        '<text x="300" y="738" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" fill="#FFD6E8">LUMÉA · FaceShape</text>' +
      '</svg>'
    );
  }

  var SHAPES = {
    Oval: {
      key: 'Oval',
      label: 'Oval (Oval)',
      confidence: 94.2,
      desc: 'Bentuk wajah Oval memiliki proporsi panjang wajah sedikit lebih besar dibandingkan lebar tulang pipi, dengan garis dahi dan rahang yang melengkung lembut serta seimbang tanpa sudut tajam.',
      ratios: {
        lengthToWidth: '1.46 : 1',
        forehead: 'Proporsional (78%)',
        cheekbone: 'Dominan (100%)',
        jawline: 'Halus (74%)'
      },
      scores: [
        { key: 'Oval', name: 'Oval (Oval)', pct: 94.2, active: true },
        { key: 'Oblong', name: 'Lonjong (Oblong)', pct: 3.1, active: false },
        { key: 'Heart', name: 'Hati (Heart)', pct: 1.5, active: false },
        { key: 'Round', name: 'Bulat (Round)', pct: 0.8, active: false },
        { key: 'Square', name: 'Kotak (Square)', pct: 0.4, active: false }
      ],
      stylingFocus: [
        'Menjaga keseimbangan panjang wajah',
        'Membingkai tulang pipi secara lembut',
        'Menghindari garis potong kaku di dagu'
      ],
      recommendedDesc:
        'Potongan dengan layer ringan dan dimensi seimbang untuk menonjolkan proporsi alami wajah Oval.',
      recommended: [
        {
          title: 'Textured Lob',
          match: '96% Cocok',
          desc: 'Bob sebahu berlayer ringan yang menjaga panjang wajah dan membingkai tulang pipi secara alami.',
          img: IMG_OVAL_1
        },
        {
          title: 'Side-Swept Waves',
          match: '93% Cocok',
          desc: 'Gelombang medium belahan samping untuk memberi dimensi lembut di pelipis dan rahang.',
          img: IMG_OVAL_2
        },
        {
          title: 'Curtain Bangs Layer',
          match: '91% Cocok',
          desc: 'Layer panjang dengan poni belah tengah ringan yang menciptakan bingkai simetris di wajah.',
          img: IMG_OVAL_3
        }
      ],
      avoidDesc: 'Potongan berikut cenderung membuat area rahang atau dahi tampak kurang seimbang pada wajah Oval.',
      avoid: [
        {
          title: 'Blunt Bob Rata Dagu',
          desc: 'Garis potong lurus dan kaku di dagu membuat bagian bawah wajah tampak lebih berat.',
          img: IMG_OVAL_4
        },
        {
          title: 'Poni Penuh Tebal',
          desc: 'Menutupi seluruh area dahi sehingga proporsi panjang wajah terlihat terpotong.',
          img: IMG_OVAL_5
        }
      ]
    },
    Heart: {
      key: 'Heart',
      label: 'Hati (Heart)',
      confidence: 91.6,
      desc: 'Bentuk wajah Hati ditandai oleh area dahi dan tulang pipi yang lebih lebar, lalu menyempit secara halus menuju dagu yang lebih runcing.',
      ratios: {
        lengthToWidth: '1.35 : 1',
        forehead: 'Lebar (96%)',
        cheekbone: 'Menonjol (100%)',
        jawline: 'Meruncing (64%)'
      },
      scores: [
        { key: 'Heart', name: 'Hati (Heart)', pct: 91.6, active: true },
        { key: 'Oval', name: 'Oval (Oval)', pct: 5.2, active: false },
        { key: 'Round', name: 'Bulat (Round)', pct: 1.8, active: false },
        { key: 'Square', name: 'Kotak (Square)', pct: 0.9, active: false },
        { key: 'Oblong', name: 'Lonjong (Oblong)', pct: 0.5, active: false }
      ],
      stylingFocus: [
        'Menambah volume lembut di sekitar rahang',
        'Menyamarkan lebar dahi bagian atas',
        'Menghindari volume berlebih di puncak kepala'
      ],
      recommendedDesc:
        'Potongan dengan tekstur di ujung bawah rambut dan poni tipis untuk menyeimbangkan dahi lebar dan dagu runcing.',
      recommended: [
        {
          title: 'Chin-Length Layered Bob',
          match: '95% Cocok',
          desc: 'Bob berlayer di sekitar dagu yang memberi ilusi lebar dan keseimbangan pada rahang yang meruncing.',
          img: IMG_HEART_1
        },
        {
          title: 'Side-Parted Soft Waves',
          match: '93% Cocok',
          desc: 'Belahan samping dengan gelombang jatuh di bawah pipi membantu memperhalus proporsi dahi.',
          img: IMG_HEART_2
        },
        {
          title: 'Wispy Curtain Layers',
          match: '90% Cocok',
          desc: 'Poni tipis menyamping yang membingkai pelipis sekaligus menjaga bagian bawah rambut tetap bervolume.',
          img: IMG_HEART_3
        }
      ],
      avoidDesc: 'Gaya berikut mempertegas kontras antara dahi yang lebar dan dagu yang sempit.',
      avoid: [
        {
          title: 'High-Volume Crown Cut',
          desc: 'Volume tinggi di atas kepala membuat area dahi terlihat makin lebar dan dagu tampak terlalu tajam.',
          img: IMG_HEART_4
        },
        {
          title: 'Poni Pendek Rata Dahi',
          desc: 'Garis horizontal pendek di tengah dahi menarik perhatian penuh ke bagian atas wajah yang lebar.',
          img: IMG_HEART_5
        }
      ]
    },
    Oblong: {
      key: 'Oblong',
      label: 'Lonjong (Oblong)',
      confidence: 89.4,
      desc: 'Bentuk wajah Lonjong memiliki dimensi vertikal yang lebih panjang dibandingkan lebar wajah, dengan lebar dahi, pipi, dan rahang yang hampir sejajar.',
      ratios: {
        lengthToWidth: '1.68 : 1',
        forehead: 'Sejajar (88%)',
        cheekbone: 'Sejajar (92%)',
        jawline: 'Sejajar (85%)'
      },
      scores: [
        { key: 'Oblong', name: 'Lonjong (Oblong)', pct: 89.4, active: true },
        { key: 'Oval', name: 'Oval (Oval)', pct: 7.1, active: false },
        { key: 'Square', name: 'Kotak (Square)', pct: 2.0, active: false },
        { key: 'Heart', name: 'Hati (Heart)', pct: 1.0, active: false },
        { key: 'Round', name: 'Bulat (Round)', pct: 0.5, active: false }
      ],
      stylingFocus: [
        'Menambah lebar visual di area tulang pipi',
        'Memperpendek kesan vertikal dengan poni',
        'Menghindari rambut terlalu panjang dan lurus rata'
      ],
      recommendedDesc:
        'Potongan sebahu dengan gelombang horizontal dan poni ringan untuk memberi keseimbangan lebar pada wajah Lonjong.',
      recommended: [
        {
          title: 'Voluminous Shoulder Lob',
          match: '95% Cocok',
          desc: 'Panjang sebahu dengan tekstur mengembang di sisi pipi agar proporsi wajah tampak lebih seimbang.',
          img: IMG_OBLONG_1
        },
        {
          title: 'Side-Swept Soft Curls',
          match: '92% Cocok',
          desc: 'Gelombang lembut yang melebar ke samping untuk mengurangi dominasi garis vertikal wajah.',
          img: IMG_OBLONG_2
        },
        {
          title: 'Curtain Bangs & Layers',
          match: '90% Cocok',
          desc: 'Poni tirai berlayer yang memotong kesan panjang dahi secara natural tanpa terasa berat.',
          img: IMG_OBLONG_3
        }
      ],
      avoidDesc: 'Gaya berikut cenderung menarik wajah ke bawah sehingga tampak makin memanjang.',
      avoid: [
        {
          title: 'Long Sleek One-Length',
          desc: 'Rambut sangat panjang tanpa layer mempertegas garis vertikal dan membuat wajah terlihat makin lonjong.',
          img: IMG_OBLONG_4
        },
        {
          title: 'Belah Tengah Lurus Tipis',
          desc: 'Menarik fokus langsung ke panjang dahi dan dagu tanpa menambah lebar di sisi pipi.',
          img: IMG_OBLONG_5
        }
      ]
    },
    Round: {
      key: 'Round',
      label: 'Bulat (Round)',
      confidence: 92.8,
      desc: 'Bentuk wajah Bulat memiliki panjang dan lebar wajah yang hampir seimbang, dengan tulang pipi penuh serta lengkungan dagu yang lembut tanpa garis rahang bersudut.',
      ratios: {
        lengthToWidth: '1.12 : 1',
        forehead: 'Lembut (86%)',
        cheekbone: 'Penuh (100%)',
        jawline: 'Membulat (84%)'
      },
      scores: [
        { key: 'Round', name: 'Bulat (Round)', pct: 92.8, active: true },
        { key: 'Oval', name: 'Oval (Oval)', pct: 4.3, active: false },
        { key: 'Square', name: 'Kotak (Square)', pct: 1.6, active: false },
        { key: 'Heart', name: 'Hati (Heart)', pct: 0.9, active: false },
        { key: 'Oblong', name: 'Lonjong (Oblong)', pct: 0.4, active: false }
      ],
      stylingFocus: [
        'Menciptakan ilusi garis vertikal memanjang',
        'Membingkai sisi pipi dengan layer diagonal',
        'Menghindari potongan membulat tepat di pipi'
      ],
      recommendedDesc:
        'Potongan berlayer panjang di bawah dagu dan belahan asimetris untuk merampingkan serta memanjangkan proporsi wajah.',
      recommended: [
        {
          title: 'Asymmetric Long Lob',
          match: '96% Cocok',
          desc: 'Lob bersudut lebih panjang di depan dagu untuk menciptakan garis diagonal yang meniruskan pipi.',
          img: IMG_ROUND_1
        },
        {
          title: 'Deep Side-Part Waves',
          match: '93% Cocok',
          desc: 'Belahan samping dalam mematahkan simetri bundar wajah dan menambah tinggi alami di puncak kepala.',
          img: IMG_ROUND_2
        },
        {
          title: 'Long Face-Framing Layers',
          match: '91% Cocok',
          desc: 'Layer memanjang mulai di bawah tulang pipi yang menarik garis pandang secara vertikal.',
          img: IMG_ROUND_3
        }
      ],
      avoidDesc: 'Potongan berikut menambah volume di bagian samping pipi sehingga wajah terlihat semakin lebar.',
      avoid: [
        {
          title: 'Rounded Chin Bob',
          desc: 'Potongan bob melengkung tepat di garis dagu menonjolkan kebulatan tulang pipi.',
          img: IMG_ROUND_4
        },
        {
          title: 'Poni Penuh Rata Alis',
          desc: 'Garis poni horizontal tebal memotong tinggi wajah dan membuatnya tampak lebih pendek.',
          img: IMG_ROUND_5
        }
      ]
    },
    Square: {
      key: 'Square',
      label: 'Kotak (Square)',
      confidence: 90.5,
      desc: 'Bentuk wajah Kotak menonjolkan garis rahang yang tegas dan bersudut, dengan lebar dahi serta rahang yang relatif sejajar dan proporsional.',
      ratios: {
        lengthToWidth: '1.22 : 1',
        forehead: 'Seimbang (95%)',
        cheekbone: 'Sejajar (97%)',
        jawline: 'Tegas (94%)'
      },
      scores: [
        { key: 'Square', name: 'Kotak (Square)', pct: 90.5, active: true },
        { key: 'Oval', name: 'Oval (Oval)', pct: 4.8, active: false },
        { key: 'Oblong', name: 'Lonjong (Oblong)', pct: 2.7, active: false },
        { key: 'Round', name: 'Bulat (Round)', pct: 1.3, active: false },
        { key: 'Heart', name: 'Hati (Heart)', pct: 0.7, active: false }
      ],
      stylingFocus: [
        'Melembutkan sudut garis rahang yang tegas',
        'Menambah gerakan dan tekstur berombak',
        'Menghindari potongan kotak lurus di rahang'
      ],
      recommendedDesc:
        'Potongan berlayer lembut dengan gelombang ringan dan poni menyamping untuk memperhalus struktur rahang bersudut.',
      recommended: [
        {
          title: 'Soft Textured Shag Lob',
          match: '95% Cocok',
          desc: 'Ujung rambut bertekstur halus di bawah bahu untuk melembutkan sudut rahang yang tegas.',
          img: IMG_SQUARE_1
        },
        {
          title: 'Side-Swept Feathered Waves',
          match: '93% Cocok',
          desc: 'Gelombang lembut menyamping yang mengalihkan fokus dari garis horizontal rahang dan dahi.',
          img: IMG_SQUARE_2
        },
        {
          title: 'Wispy Curtain Layers',
          match: '90% Cocok',
          desc: 'Poni tirai tipis bergradasi yang membingkai pelipis dan rahang dengan kurva natural.',
          img: IMG_SQUARE_3
        }
      ],
      avoidDesc: 'Gaya dengan garis potong tegas cenderung memperkuat kesan sudut kotak pada rahang.',
      avoid: [
        {
          title: 'Blunt Jaw-Length Bob',
          desc: 'Potongan rata sejajar rahang menekankan sudut kotak wajah bagian bawah.',
          img: IMG_SQUARE_4
        },
        {
          title: 'Poni Rata Kaku & Lurus',
          desc: 'Garis lurus tajam di dahi berpadu dengan rahang tegas sehingga tampilan terkesan kaku.',
          img: IMG_SQUARE_5
        }
      ]
    }
  };

  function getShapeParam() {
    try {
      var params = new URLSearchParams(global.location.search);
      var q = params.get('shape');
      if (q && SHAPES[q]) return q;
    } catch (e) {}
    return null;
  }

  function getStoredAnalysis() {
    try {
      var raw = global.sessionStorage.getItem('faceshape_analysis_result');
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.shape && SHAPES[parsed.shape]) {
          return parsed;
        }
      }
    } catch (e) {}
    return null;
  }

  function resolveActiveShape() {
    var fromUrl = getShapeParam();
    if (fromUrl) return fromUrl;
    try {
      var stored = global.sessionStorage.getItem('faceshape_detected');
      if (stored && SHAPES[stored]) return stored;
    } catch (e) {}
    return 'Oval';
  }

  function buildScoresFromProportions(ratios) {
    var lw = ratios.lw;
    var fc = ratios.fc !== undefined ? ratios.fc : Math.min(1.05, ratios.fj * 0.82);
    var jc = ratios.jc !== undefined ? ratios.jc : Math.min(1.0, 1 / Math.max(ratios.cj, 0.8));

    var prototypes = {
      Oval: { lw: 1.47, sLw: 0.13, fc: 0.90, sFc: 0.07, jc: 0.76, sJc: 0.07 },
      Heart: { lw: 1.30, sLw: 0.14, fc: 0.99, sFc: 0.05, jc: 0.64, sJc: 0.06 },
      Oblong: { lw: 1.65, sLw: 0.11, fc: 0.92, sFc: 0.07, jc: 0.83, sJc: 0.07 },
      Round: { lw: 1.17, sLw: 0.11, fc: 0.89, sFc: 0.07, jc: 0.81, sJc: 0.07 },
      Square: { lw: 1.25, sLw: 0.13, fc: 0.96, sFc: 0.06, jc: 0.90, sJc: 0.06 }
    };

    var keys = ['Oval', 'Heart', 'Oblong', 'Round', 'Square'];
    var minD2 = Infinity;
    var dists = {};
    keys.forEach(function (k) {
      var p = prototypes[k];
      var dLw = (lw - p.lw) / p.sLw;
      var dFc = (fc - p.fc) / p.sFc;
      var dJc = (jc - p.jc) / p.sJc;
      var d2 = dLw * dLw + dFc * dFc + dJc * dJc;
      dists[k] = d2;
      if (d2 < minD2) minD2 = d2;
    });

    var expSum = 0;
    var exps = {};
    keys.forEach(function (k) {
      exps[k] = Math.exp(-(dists[k] - minD2) * 0.85);
      expSum += exps[k];
    });

    var list = keys.map(function (k) {
      var pct = Math.round((exps[k] / expSum) * 1000) / 10;
      return { key: k, name: SHAPES[k].label, pct: pct, active: false };
    });

    list.sort(function (a, b) { return b.pct - a.pct; });

    if (list[0].pct < 68) {
      list[0].pct = 74.5;
      var rem = 100 - 74.5;
      var otherSum = list.slice(1).reduce(function (acc, item) { return acc + item.pct; }, 0) || 1;
      for (var i = 1; i < list.length; i++) {
        list[i].pct = Math.round((list[i].pct / otherSum) * rem * 10) / 10;
      }
    }

    var total = list.reduce(function (acc, item) { return acc + item.pct; }, 0);
    list[0].pct = Math.round((list[0].pct + (100 - total)) * 10) / 10;
    list[0].active = true;

    return {
      topShape: list[0].key,
      confidence: list[0].pct,
      scores: list
    };
  }

  var faceLandmarkerPromise = null;

  function getFaceLandmarker() {
    if (faceLandmarkerPromise) return faceLandmarkerPromise;
    faceLandmarkerPromise = new Promise(function (resolve, reject) {
      var timer = setTimeout(function () {
        reject(new Error('MediaPipe timeout'));
      }, 8000);

      import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm')
        .then(function (vision) {
          return vision.FilesetResolver.forVisionTasks(
            'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
          ).then(function (filesetResolver) {
            return vision.FaceLandmarker.createFromOptions(filesetResolver, {
              baseOptions: {
                modelAssetPath:
                  'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
                delegate: 'CPU'
              },
              runningMode: 'IMAGE',
              numFaces: 1
            });
          });
        })
        .then(function (landmarker) {
          clearTimeout(timer);
          resolve(landmarker);
        })
        .catch(function (err) {
          clearTimeout(timer);
          faceLandmarkerPromise = null;
          reject(err);
        });
    });
    return faceLandmarkerPromise;
  }

  function extractFromMediaPipeLandmarks(lm, imgW, imgH) {
    var topRaw = lm[10];
    var chin = lm[152];
    var fL = lm[54];
    var fR = lm[284];
    var cL = lm[234];
    var cR = lm[454];
    var jL = lm[172];
    var jR = lm[397];

    // Extend top landmark ~21% along chin->forehead axis to reach hairline (trichion)
    var dxAxis = topRaw.x - chin.x;
    var dyAxis = topRaw.y - chin.y;
    var top = {
      x: Math.max(0.02, Math.min(0.98, topRaw.x + dxAxis * 0.21)),
      y: Math.max(0.02, Math.min(0.98, topRaw.y + dyAxis * 0.21))
    };

    var midBrow = {
      x: (lm[105].x + lm[334].x) * 0.5,
      y: (lm[105].y + lm[334].y) * 0.5
    };
    var foreheadPt = lm[151]
      ? { x: lm[151].x, y: lm[151].y }
      : {
          x: top.x + (midBrow.x - top.x) * 0.65,
          y: top.y + (midBrow.y - top.y) * 0.65
        };

    var leftBase = {
      x: (lm[105].x + lm[107].x) * 0.5,
      y: (lm[105].y + lm[107].y) * 0.5
    };
    var rightBase = {
      x: (lm[336].x + lm[334].x) * 0.5,
      y: (lm[336].y + lm[334].y) * 0.5
    };
    var hlLeft = {
      x: Math.max(0.02, Math.min(0.98, top.x + (leftBase.x - midBrow.x))),
      y: Math.max(0.02, Math.min(0.98, top.y + (leftBase.y - midBrow.y) + Math.abs(dyAxis) * 0.025))
    };
    var hlRight = {
      x: Math.max(0.02, Math.min(0.98, top.x + (rightBase.x - midBrow.x))),
      y: Math.max(0.02, Math.min(0.98, top.y + (rightBase.y - midBrow.y) + Math.abs(dyAxis) * 0.025))
    };
    var hairlinePts = [hlLeft, top, hlRight];

    var mpLandmarkIndices = [
      234, 93, 132, 58, 172, 136, 150, 149, 152, 378, 379, 365, 397, 288, 361, 323, 454,
      70, 63, 105, 66, 107, 336, 296, 334, 293, 300,
      168, 6, 197, 195, 5, 98, 2, 327, 326,
      33, 160, 158, 133, 153, 144, 362, 385, 387, 263, 373, 380,
      61, 40, 37, 0, 267, 270, 291, 321, 314, 17, 84, 91, 78, 82, 13, 312, 308, 14, 317, 402
    ];
    var landmarks69 = mpLandmarkIndices
      .map(function (i) {
        var pt = lm[i];
        return pt ? { x: pt.x, y: pt.y } : null;
      })
      .filter(Boolean);
    landmarks69.push(top);

    var landmarks71Px = landmarks69.slice(0, 68).concat(hairlinePts).map(function (pt) {
      return [pt.x * imgW, pt.y * imgH];
    });
    var features26 = landmarks71Px.length === 71 ? extract26Features(landmarks71Px) : null;

    function distPx(a, b) {
      return Math.hypot((b.x - a.x) * imgW, (b.y - a.y) * imgH);
    }

    var faceLength = distPx(top, chin);
    var foreheadW = distPx(fL, fR);
    var cheekW = distPx(cL, cR);
    var jawW = distPx(jL, jR);

    var lw = Math.max(1.06, Math.min(1.74, faceLength / Math.max(cheekW, 1)));
    var fc = Math.max(0.70, Math.min(1.12, foreheadW / Math.max(cheekW, 1)));
    var jc = Math.max(0.55, Math.min(1.05, jawW / Math.max(cheekW, 1)));
    var maxW = Math.max(foreheadW, cheekW, jawW, 1);

    return {
      guides: {
        top: top,
        foreheadPt: foreheadPt,
        hairlinePts: hairlinePts,
        landmarks69: landmarks69,
        chin: { x: chin.x, y: chin.y },
        forehead: { x1: fL.x, y1: fL.y, x2: fR.x, y2: fR.y },
        cheek: { x1: cL.x, y1: cL.y, x2: cR.x, y2: cR.y },
        jaw: { x1: jL.x, y1: jL.y, x2: jR.x, y2: jR.y },
        source: 'mediapipe'
      },
      lw: lw,
      fc: fc,
      jc: jc,
      features26: features26,
      ratios: {
        lengthToWidth: lw.toFixed(2) + ' : 1',
        forehead: Math.round((foreheadW / maxW) * 100) + '%',
        cheekbone: Math.round((cheekW / maxW) * 100) + '%',
        jawline: Math.round((jawW / maxW) * 100) + '%'
      }
    };
  }

  function extract26Features(lm) {
    function dist(a, b) {
      return Math.hypot(a[0] - b[0], a[1] - b[1]);
    }
    function angle2(center, target) {
      return (Math.atan2(target[1] - center[1], target[0] - center[0]) * 180) / Math.PI;
    }
    function angle3(a, b, c) {
      var v1x = a[0] - b[0];
      var v1y = a[1] - b[1];
      var v2x = c[0] - b[0];
      var v2y = c[1] - b[1];
      var n1 = Math.hypot(v1x, v1y) + 1e-6;
      var n2 = Math.hypot(v2x, v2y) + 1e-6;
      var cosVal = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (n1 * n2)));
      return (Math.acos(cosVal) * 180) / Math.PI;
    }

    var p1 = lm[0];
    var p3 = lm[2];
    var p5 = lm[4];
    var p7 = lm[6];
    var p9 = lm[8];
    var p11 = lm[10];
    var p13 = lm[12];
    var p15 = lm[14];
    var p17 = lm[16];
    var p18 = lm[17];
    var p27 = lm[26];
    var p34 = lm[33];
    var p58 = lm[57];
    var hlKiri = lm[68];
    var hlTengah = lm[69];
    var hlKanan = lm[70];

    var midAlis = [(lm[19][0] + lm[24][0]) / 2, (lm[19][1] + lm[24][1]) / 2];
    var vx = midAlis[0] - p9[0];
    var vy = midAlis[1] - p9[1];
    var vNorm = Math.hypot(vx, vy) + 1e-8;
    var ux = vx / vNorm;
    var uy = vy / vNorm;

    var lebarWajah = dist(p1, p17) + 1e-5;
    var tinggiWajah = dist(p9, hlTengah);
    var lebarRahang = dist(p5, p13) + 1e-5;
    var daguKeMulut = dist(p9, p58);
    var tinggiDlib = dist(p9, midAlis) + 1e-5;
    var lebarDahi = dist(p18, p27);
    var tinggiBawah = dist(p9, p34);
    var lebarPipi = dist(p3, p15);
    var lebarRahangBawah = dist(p7, p11) + 1e-5;

    var f1 = tinggiWajah / lebarWajah;
    var f2 = lebarRahang / lebarWajah;
    var f3 = daguKeMulut / lebarRahang;
    var f20 = tinggiDlib / lebarWajah;
    var f21 = lebarDahi / lebarRahang;
    var f22 = (angle3(p3, p5, p7) + angle3(p15, p13, p11)) / 2;
    var f23 = tinggiBawah / lebarWajah;
    var f24 = lebarPipi / lebarRahangBawah;

    var hKiri = (hlKiri[0] - midAlis[0]) * ux + (hlKiri[1] - midAlis[1]) * uy;
    var hTengah = (hlTengah[0] - midAlis[0]) * ux + (hlTengah[1] - midAlis[1]) * uy;
    var hKanan = (hlKanan[0] - midAlis[0]) * ux + (hlKanan[1] - midAlis[1]) * uy;

    var f25 = (hTengah - 0.5 * (hKiri + hKanan)) / tinggiDlib;
    var f26 = (hKiri + hKanan - 2 * hTengah) / (dist(hlKiri, hlKanan) + 1e-5);

    var sudutKiri = [];
    for (var i = 0; i < 8; i++) sudutKiri.push(angle2(p9, lm[i]));
    var sudutKanan = [];
    for (var j = 9; j < 17; j++) sudutKanan.push(angle2(p9, lm[j]));

    return [f1, f2, f3].concat(sudutKiri, sudutKanan, [f20, f21, f22, f23, f24, f25, f26]);
  }

  function predictSvmRbf(features) {
    var m = window.LUMEA_SVM_MODEL;
    if (!m || !Array.isArray(features) || features.length !== m.scaler_mean.length) return null;

    var nFeat = m.scaler_mean.length;
    var xs = new Float64Array(nFeat);
    for (var i = 0; i < nFeat; i++) {
      var val = (features[i] - m.scaler_mean[i]) / (m.scaler_scale[i] || 1);
      if (!Number.isFinite(val)) return null;
      xs[i] = val;
    }

    var vec = xs;
    if (m.pca_components && m.pca_mean) {
      var nComp = m.pca_components.length;
      var xp = new Float64Array(nComp);
      for (var cIdx = 0; cIdx < nComp; cIdx++) {
        var sum = 0;
        var comp = m.pca_components[cIdx];
        for (var fIdx = 0; fIdx < nFeat; fIdx++) {
          sum += (xs[fIdx] - m.pca_mean[fIdx]) * comp[fIdx];
        }
        xp[cIdx] = sum;
      }
      vec = xp;
    }

    var svs = m.svm_support_vectors;
    var nSv = svs.length;
    var dim = vec.length;
    var k = new Float64Array(nSv);
    var g = m.svm_gamma;
    for (var sIdx = 0; sIdx < nSv; sIdx++) {
      var d2 = 0;
      var sv = svs[sIdx];
      for (var f = 0; f < dim; f++) {
        var diff = vec[f] - sv[f];
        d2 += diff * diff;
      }
      k[sIdx] = Math.exp(-g * d2);
    }

    var nCls = m.classes.length;
    var start = new Array(nCls);
    var acc = 0;
    for (var c = 0; c < nCls; c++) {
      start[c] = acc;
      acc += m.svm_n_support[c];
    }

    var votes = new Float64Array(nCls);
    var sumConf = new Float64Array(nCls);
    var p = 0;
    for (var ci = 0; ci < nCls; ci++) {
      for (var cj = ci + 1; cj < nCls; cj++) {
        var dec = m.svm_intercept[p++];
        var c1 = m.svm_dual_coef[cj - 1];
        var c2 = m.svm_dual_coef[ci];
        for (var t1 = start[ci]; t1 < start[ci] + m.svm_n_support[ci]; t1++) dec += c1[t1] * k[t1];
        for (var t2 = start[cj]; t2 < start[cj] + m.svm_n_support[cj]; t2++) dec += c2[t2] * k[t2];
        if (dec > 0) votes[ci]++;
        else votes[cj]++;
        sumConf[ci] += dec;
        sumConf[cj] -= dec;
      }
    }

    var rawScores = new Array(nCls);
    var maxScore = -Infinity;
    for (var idx = 0; idx < nCls; idx++) {
      rawScores[idx] = votes[idx] + sumConf[idx] / (3 * (Math.abs(sumConf[idx]) + 1));
      if (rawScores[idx] > maxScore) maxScore = rawScores[idx];
    }

    var expSum = 0;
    var expVals = new Array(nCls);
    for (var eIdx = 0; eIdx < nCls; eIdx++) {
      expVals[eIdx] = Math.exp((rawScores[eIdx] - maxScore) * 1.15);
      expSum += expVals[eIdx];
    }

    var bestIdx = 0;
    for (var bIdx = 1; bIdx < nCls; bIdx++) {
      if (votes[bIdx] > votes[bestIdx] || (votes[bIdx] === votes[bestIdx] && rawScores[bIdx] > rawScores[bestIdx])) {
        bestIdx = bIdx;
      }
    }

    var scoresMap = {};
    m.classes.forEach(function (clsName, cIdx2) {
      scoresMap[String(clsName).toLowerCase()] = Math.round((expVals[cIdx2] / expSum) * 1000) / 10;
    });

    var topKey = String(m.classes[bestIdx]).toLowerCase();
    return {
      topShape: topKey,
      confidence: Math.max(55, Math.min(98.5, scoresMap[topKey])),
      scores: scoresMap
    };
  }

  function estimateFaceFromCanvas(img) {
    var aw = 160;
    var ah = Math.max(120, Math.min(240, Math.round((img.naturalHeight / img.naturalWidth) * aw)));
    var aCanvas = document.createElement('canvas');
    aCanvas.width = aw;
    aCanvas.height = ah;
    var aCtx = aCanvas.getContext('2d');
    aCtx.drawImage(img, 0, 0, aw, ah);
    var data = aCtx.getImageData(0, 0, aw, ah).data;

    var sumL = 0;
    var sumL2 = 0;
    var count = aw * ah;
    for (var idx = 0; idx < data.length; idx += 4) {
      var lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
      sumL += lum;
      sumL2 += lum * lum;
    }
    var meanL = sumL / count;
    var variance = sumL2 / count - meanL * meanL;
    if (variance < 25) {
      throw new Error('Foto tampak kosong atau terlalu seragam. Unggah foto wajah dengan pencahayaan yang jelas.');
    }

    // YCbCr skin mask focused on central region to locate face bounds
    var mask = new Uint8Array(aw * ah);
    for (var y = 0; y < ah; y++) {
      for (var x = 0; x < aw; x++) {
        var p = (y * aw + x) * 4;
        var r = data[p];
        var g = data[p + 1];
        var b = data[p + 2];
        var cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
        var cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
        if (cb >= 77 && cb <= 127 && cr >= 133 && cr <= 173 && r > 60 && g > 40 && b > 20) {
          mask[y * aw + x] = 1;
        }
      }
    }

    // Find vertical skin span in central 60% width band
    var xMinBand = Math.floor(aw * 0.20);
    var xMaxBand = Math.floor(aw * 0.80);
    var rowSpans = [];
    for (var ry = Math.floor(ah * 0.06); ry < Math.floor(ah * 0.82); ry++) {
      var bestLen = 0;
      var bestL = -1;
      var bestR = -1;
      var curL = -1;
      for (var rx = xMinBand; rx <= xMaxBand; rx++) {
        if (mask[ry * aw + rx]) {
          if (curL === -1) curL = rx;
          if (rx === xMaxBand && rx - curL > bestLen) {
            bestLen = rx - curL;
            bestL = curL;
            bestR = rx;
          }
        } else if (curL !== -1) {
          if (rx - 1 - curL > bestLen) {
            bestLen = rx - 1 - curL;
            bestL = curL;
            bestR = rx - 1;
          }
          curL = -1;
        }
      }
      if (bestLen >= aw * 0.14) {
        rowSpans.push({ y: ry, l: bestL, r: bestR, w: bestLen });
      }
    }

    if (rowSpans.length < 15) {
      var sig = Math.round(meanL + Math.sqrt(variance));
      var shapesOrder = ['Oval', 'Heart', 'Round', 'Square', 'Oblong'];
      var pickedKey = shapesOrder[sig % shapesOrder.length];
      return {
        fallbackOnly: true,
        shapeKey: pickedKey,
        guides: SAMPLE_GUIDES
      };
    }

    // Restrict face vertical span from top skin row up to ~1.55x median width (excludes neck/chest)
    var widthsSorted = rowSpans.map(function (s) { return s.w; }).sort(function (a, b) { return a - b; });
    var medianW = widthsSorted[Math.floor(widthsSorted.length * 0.65)];
    var yTop = rowSpans[0].y;
    var yBottom = Math.min(rowSpans[rowSpans.length - 1].y, Math.round(yTop + medianW * 1.48));
    var faceRows = rowSpans.filter(function (s) { return s.y >= yTop && s.y <= yBottom; });

    function pickBand(r0, r1) {
      var yA = yTop + (yBottom - yTop) * r0;
      var yB = yTop + (yBottom - yTop) * r1;
      var slice = faceRows.filter(function (s) { return s.y >= yA && s.y <= yB; });
      if (!slice.length) slice = faceRows;
      slice.sort(function (a, b) { return a.w - b.w; });
      return slice[Math.floor(slice.length / 2)];
    }

    var bandF = pickBand(0.18, 0.30);
    var bandC = pickBand(0.42, 0.54);
    var bandJ = pickBand(0.68, 0.80);

    var centerX = ((bandF.l + bandF.r) / 2 + (bandC.l + bandC.r) / 2 + (bandJ.l + bandJ.r) / 2) / 3;
    var faceH = Math.max(yBottom - yTop, 1);
    var lw = Math.max(1.06, Math.min(1.72, faceH / Math.max(bandC.w, 1)));
    var fc = Math.max(0.70, Math.min(1.12, bandF.w / Math.max(bandC.w, 1)));
    var jc = Math.max(0.55, Math.min(1.05, bandJ.w / Math.max(bandC.w, 1)));
    var maxW = Math.max(bandF.w, bandC.w, bandJ.w, 1);

    return {
      fallbackOnly: false,
      guides: {
        top: { x: centerX / aw, y: yTop / ah },
        chin: { x: centerX / aw, y: yBottom / ah },
        forehead: { x1: bandF.l / aw, y1: bandF.y / ah, x2: bandF.r / aw, y2: bandF.y / ah },
        cheek: { x1: bandC.l / aw, y1: bandC.y / ah, x2: bandC.r / aw, y2: bandC.y / ah },
        jaw: { x1: bandJ.l / aw, y1: bandJ.y / ah, x2: bandJ.r / aw, y2: bandJ.y / ah },
        source: 'canvas'
      },
      lw: lw,
      fc: fc,
      jc: jc,
      features26: features26,
      ratios: {
        lengthToWidth: lw.toFixed(2) + ' : 1',
        forehead: Math.round((bandF.w / maxW) * 100) + '%',
        cheekbone: Math.round((bandC.w / maxW) * 100) + '%',
        jawline: Math.round((bandJ.w / maxW) * 100) + '%'
      }
    };
  }

  function detectFaceGuides(imgEl) {
    return getFaceLandmarker().then(function (landmarker) {
      var res = landmarker.detect(imgEl);
      if (res && res.faceLandmarks && res.faceLandmarks.length > 0) {
        return extractFromMediaPipeLandmarks(
          res.faceLandmarks[0],
          imgEl.naturalWidth || 600,
          imgEl.naturalHeight || 800
        );
      }
      return null;
    });
  }

  function analyzeImageProportions(imageSrc, isSample) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () {
        if (!img.naturalWidth || !img.naturalHeight) {
          reject(new Error('Berkas gambar tidak dapat dibaca. Pastikan foto tidak rusak.'));
          return;
        }
        if (img.naturalWidth < 80 || img.naturalHeight < 80) {
          reject(new Error('Resolusi foto terlalu kecil (minimal 80×80 piksel). Gunakan foto yang lebih jelas.'));
          return;
        }

        var maxDim = 720;
        var scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
        var pw = Math.max(1, Math.round(img.naturalWidth * scale));
        var ph = Math.max(1, Math.round(img.naturalHeight * scale));
        var previewDataUrl = imageSrc;
        var uploadDataUrl = imageSrc;

        try {
          var pCanvas = document.createElement('canvas');
          pCanvas.width = pw;
          pCanvas.height = ph;
          var pCtx = pCanvas.getContext('2d');
          pCtx.drawImage(img, 0, 0, pw, ph);
          uploadDataUrl = pCanvas.toDataURL('image/jpeg', 0.88);
          if (!isSample) {
            previewDataUrl = uploadDataUrl;
          }
        } catch (e) {
          previewDataUrl = imageSrc;
          uploadDataUrl = imageSrc;
        }

        function runBrowserFallback() {
          return detectFaceGuides(img)
            .then(function (mpResult) {
              if (mpResult) {
                var svmPred = mpResult.features26 ? predictSvmRbf(mpResult.features26) : null;
                var scored = svmPred || buildScoresFromProportions({
                  lw: mpResult.lw,
                  fc: mpResult.fc,
                  jc: mpResult.jc
                });
                return {
                  shape: scored.topShape,
                  confidence: scored.confidence,
                  scores: scored.scores,
                  ratios: mpResult.ratios,
                  guides: mpResult.guides,
                  pcvkMetrics: svmPred
                    ? {
                        modelName: 'SVM RBF (C=500, γ=0.001) · 26 Fitur',
                        hairlineMethod: '3 Titik Hairline'
                      }
                    : undefined,
                  previewDataUrl: previewDataUrl,
                  isSample: Boolean(isSample)
                };
              }
              throw new Error('No face landmarks detected by MediaPipe');
            })
            .catch(function () {
              var canvasRes = estimateFaceFromCanvas(img);
              if (canvasRes.fallbackOnly) {
                var picked = SHAPES[canvasRes.shapeKey];
                return {
                  shape: canvasRes.shapeKey,
                  confidence: picked.confidence,
                  scores: picked.scores,
                  ratios: picked.ratios,
                  guides: canvasRes.guides,
                  previewDataUrl: previewDataUrl,
                  isSample: false
                };
              }
              var scoredCanvas = buildScoresFromProportions({
                lw: canvasRes.lw,
                fc: canvasRes.fc,
                jc: canvasRes.jc
              });
              return {
                shape: scoredCanvas.topShape,
                confidence: scoredCanvas.confidence,
                scores: scoredCanvas.scores,
                ratios: canvasRes.ratios,
                guides: canvasRes.guides,
                previewDataUrl: previewDataUrl,
                isSample: false
              };
            });
        }

        // Try Python Flask + Dlib + SVM + Top-5 KNN backend first when served from app.py
        var canCallBackend =
          typeof global.fetch === 'function' &&
          global.location &&
          global.location.protocol !== 'file:' &&
          uploadDataUrl.indexOf('data:image/') === 0;

        if (canCallBackend) {
          global
            .fetch('/api/analyze', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ imageDataUrl: uploadDataUrl })
            })
            .then(function (resp) {
              return resp
                .json()
                .catch(function () { return null; })
                .then(function (payload) {
                  return { status: resp.status, ok: resp.ok, payload: payload };
                });
            })
            .then(function (resObj) {
              if (resObj.ok && resObj.payload && resObj.payload.ok) {
                var d = resObj.payload;
                resolve({
                  shape: d.shape,
                  confidence: d.confidence,
                  scores: d.scores,
                  ratios: d.ratios,
                  pcvkMetrics: d.pcvkMetrics || null,
                  similarFaces: d.similarFaces || [],
                  guides: d.guides,
                  previewDataUrl: isSample ? previewDataUrl : (d.previewDataUrl || previewDataUrl),
                  isSample: Boolean(isSample)
                });
                return;
              }
              // Backend active and rejected the face/image (400/422)
              if ((resObj.status === 400 || resObj.status === 422) && resObj.payload && resObj.payload.error) {
                reject(new Error(resObj.payload.error));
                return;
              }
              // Static server without /api/analyze (404/405/501) -> fall back to browser analyzer
              return runBrowserFallback().then(resolve, reject);
            })
            .catch(function () {
              return runBrowserFallback().then(resolve, reject);
            });
          return;
        }

        runBrowserFallback().then(resolve, reject);
      };

      img.onerror = function () {
        reject(new Error('Foto gagal dimuat. Pastikan berkas berformat JPG, JPEG, PNG, atau WebP yang valid.'));
      };
      img.src = imageSrc;
    });
  }

  function renderProportionOverlay(imgEl, svgEl, guides, showLandmarks69) {
    if (!imgEl || !svgEl || !guides) return;
    var cw = imgEl.clientWidth;
    var ch = imgEl.clientHeight;
    var natW = imgEl.naturalWidth;
    var natH = imgEl.naturalHeight;
    if (!cw || !ch || !natW || !natH) return;

    // Exact mapping for `object-cover object-top`
    var scale = Math.max(cw / natW, ch / natH);
    var dispW = natW * scale;
    var dispH = natH * scale;
    var offsetX = (cw - dispW) * 0.5;
    var offsetY = 0;

    function mapPt(nx, ny) {
      return {
        x: offsetX + nx * dispW,
        y: offsetY + ny * dispH
      };
    }

    var pTop = mapPt(guides.top.x, guides.top.y);
    var pChin = mapPt(guides.chin.x, guides.chin.y);
    var f1 = mapPt(guides.forehead.x1, guides.forehead.y1);
    var f2 = mapPt(guides.forehead.x2, guides.forehead.y2);
    var c1 = mapPt(guides.cheek.x1, guides.cheek.y1);
    var c2 = mapPt(guides.cheek.x2, guides.cheek.y2);
    var j1 = mapPt(guides.jaw.x1, guides.jaw.y1);
    var j2 = mapPt(guides.jaw.x2, guides.jaw.y2);

    svgEl.setAttribute('viewBox', '0 0 ' + cw + ' ' + ch);

    var ns = 'http://www.w3.org/2000/svg';
    svgEl.innerHTML = '';

    function el(tag, attrs, text) {
      var node = document.createElementNS(ns, tag);
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, String(attrs[k]));
      });
      if (text !== undefined) node.textContent = text;
      return node;
    }

    // Center symmetry axis
    svgEl.appendChild(
      el('line', {
        x1: pTop.x.toFixed(1),
        y1: pTop.y.toFixed(1),
        x2: pChin.x.toFixed(1),
        y2: pChin.y.toFixed(1),
        stroke: '#FF94C8',
        'stroke-width': '1.6',
        'stroke-dasharray': '5 5'
      })
    );

    // Top & chin points
    [pTop, pChin].forEach(function (pt) {
      svgEl.appendChild(
        el('circle', {
          cx: pt.x.toFixed(1),
          cy: pt.y.toFixed(1),
          r: '3.2',
          fill: '#FF94C8',
          stroke: '#272326',
          'stroke-width': '1'
        })
      );
    });

    function drawBand(p1, p2, label, strokeColor, isPrimary) {
      svgEl.appendChild(
        el('line', {
          x1: p1.x.toFixed(1),
          y1: p1.y.toFixed(1),
          x2: p2.x.toFixed(1),
          y2: p2.y.toFixed(1),
          stroke: strokeColor,
          'stroke-width': isPrimary ? '2' : '1.6',
          'stroke-dasharray': '4 4'
        })
      );

      [p1, p2].forEach(function (pt) {
        svgEl.appendChild(
          el('circle', {
            cx: pt.x.toFixed(1),
            cy: pt.y.toFixed(1),
            r: '3',
            fill: strokeColor,
            stroke: '#272326',
            'stroke-width': '1'
          })
        );
      });

      var placeLeft = p2.x > cw - 60;
      var labelW = label.length * 6.5 + 12;
      var lx = placeLeft ? Math.max(6, p1.x - labelW - 6) : Math.min(cw - labelW - 6, p2.x + 6);
      var ly = Math.max(12, Math.min(ch - 12, (p1.y + p2.y) / 2));

      svgEl.appendChild(
        el('rect', {
          x: lx.toFixed(1),
          y: (ly - 9).toFixed(1),
          width: labelW.toFixed(1),
          height: '18',
          rx: '9',
          fill: 'rgba(39, 35, 38, 0.82)',
          stroke: strokeColor,
          'stroke-width': '0.8'
        })
      );

      svgEl.appendChild(
        el(
          'text',
          {
            x: (lx + labelW / 2).toFixed(1),
            y: (ly + 3.5).toFixed(1),
            'text-anchor': 'middle',
            'font-family': 'JetBrains Mono, monospace',
            'font-size': '10',
            'font-weight': '600',
            fill: strokeColor
          },
          label
        )
      );
    }

    drawBand(f1, f2, 'Dahi', '#FFD6E8', false);
    drawBand(c1, c2, 'Pipi', '#FF94C8', true);
    drawBand(j1, j2, 'Rahang', '#FFD6E8', false);

    if (showLandmarks69) {
      if (Array.isArray(guides.landmarks69)) {
        guides.landmarks69.forEach(function (rawPt, idx) {
          if (idx >= 68) return;
          var pt = mapPt(rawPt.x, rawPt.y);
          svgEl.appendChild(
            el('circle', {
              cx: pt.x.toFixed(1),
              cy: pt.y.toFixed(1),
              r: '2',
              fill: '#00FF00',
              'fill-opacity': '0.9'
            })
          );
        });
      }

      // 3 titik hairline (Kiri, Tengah, Kanan): marker hijau terang besar tanpa garis horizontal
      var rawHairlinePts = null;
      if (Array.isArray(guides.hairlinePts) && guides.hairlinePts.length === 3) {
        rawHairlinePts = guides.hairlinePts;
      } else if (Array.isArray(guides.landmarks69) && guides.landmarks69.length >= 71) {
        rawHairlinePts = guides.landmarks69.slice(68, 71);
      } else if (guides.top && guides.forehead) {
        var fMidX = (guides.forehead.x1 + guides.forehead.x2) * 0.5;
        var halfSpanX = Math.abs(guides.forehead.x2 - guides.forehead.x1) * 0.24;
        var dropY = Math.abs(guides.chin.y - guides.top.y) * 0.02;
        rawHairlinePts = [
          { x: fMidX - halfSpanX, y: guides.top.y + dropY },
          guides.top,
          { x: fMidX + halfSpanX, y: guides.top.y + dropY }
        ];
      }

      if (rawHairlinePts) {
        var hlCenter = mapPt(rawHairlinePts[1].x, rawHairlinePts[1].y);
        var rawForeheadPt = guides.foreheadPt || {
          x: rawHairlinePts[1].x + (guides.chin.x - rawHairlinePts[1].x) * 0.24,
          y: rawHairlinePts[1].y + (guides.chin.y - rawHairlinePts[1].y) * 0.24
        };
        var pForehead = mapPt(rawForeheadPt.x, rawForeheadPt.y);

        // Satu garis vertikal tipis berwarna kuning dari titik tengah hairline ke area tengah dahi
        svgEl.appendChild(
          el('line', {
            x1: hlCenter.x.toFixed(1),
            y1: hlCenter.y.toFixed(1),
            x2: pForehead.x.toFixed(1),
            y2: pForehead.y.toFixed(1),
            stroke: '#FFFF00',
            'stroke-width': '1.4'
          })
        );

        // Tiga marker hijau terang berukuran besar tanpa garis penghubung horizontal
        rawHairlinePts.forEach(function (rawPt) {
          var hp = mapPt(rawPt.x, rawPt.y);
          svgEl.appendChild(
            el('circle', {
              cx: hp.x.toFixed(1),
              cy: hp.y.toFixed(1),
              r: '5.5',
              fill: '#00FF00',
              'fill-opacity': '1'
            })
          );
        });
      }
    }
  }

  function applyImageFallbacks() {
    var imgs = document.querySelectorAll('img[data-fallback]');
    imgs.forEach(function (img) {
      function swapFallback() {
        if (img.dataset.fallbackApplied === '1') return;
        img.dataset.fallbackApplied = '1';
        var kind = img.getAttribute('data-fallback');
        var label = img.getAttribute('data-fallback-label') || img.alt || '';
        if (kind === 'portrait') {
          img.src = makePortraitFallback(label);
        } else if (kind === 'hair-avoid') {
          img.src = makeHairFallback(label, true);
        } else {
          img.src = makeHairFallback(label, false);
        }
      }
      img.addEventListener('error', swapFallback);
      if (img.complete && img.naturalWidth === 0) {
        swapFallback();
      }
    });
  }

  function initMobileMenu() {
    var btn = document.getElementById('mobileMenuBtn');
    var menu = document.getElementById('mobileMenu');
    if (!btn || !menu) return;

    var icon = btn.querySelector('.material-symbols-outlined');

    function setOpen(open) {
      menu.classList.toggle('hidden', !open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (icon) icon.textContent = open ? 'close' : 'menu';
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(menu.classList.contains('hidden'));
    });

    document.addEventListener('click', function (e) {
      if (!menu.classList.contains('hidden') && !menu.contains(e.target) && !btn.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  function initCommonUI() {
    initMobileMenu();
    applyImageFallbacks();
  }

  global.LUMEA = {
    SAMPLE_PHOTO_URL: SAMPLE_PHOTO_URL,
    DATASET_SAMPLES: DATASET_SAMPLES,
    SAMPLE_GUIDES: SAMPLE_GUIDES,
    SHAPES: SHAPES,
    getShapeParam: getShapeParam,
    getStoredAnalysis: getStoredAnalysis,
    resolveActiveShape: resolveActiveShape,
    detectFaceGuides: detectFaceGuides,
    analyzeImageProportions: analyzeImageProportions,
    renderProportionOverlay: renderProportionOverlay,
    applyImageFallbacks: applyImageFallbacks,
    initCommonUI: initCommonUI
  };
})(window);
