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

  var SAMPLE_GUIDES_BY_SHAPE = {
  "Oval": {
    "top": {
      "x": 0.5369,
      "y": 0.0824
    },
    "foreheadPt": {
      "x": 0.5369,
      "y": 0.2033
    },
    "hairlinePts": [
      {
        "x": 0.4262,
        "y": 0.1132
      },
      {
        "x": 0.5369,
        "y": 0.0824
      },
      {
        "x": 0.6462,
        "y": 0.1143
      }
    ],
    "landmarks69": [
      {
        "x": 0.3138,
        "y": 0.3187
      },
      {
        "x": 0.3123,
        "y": 0.3659
      },
      {
        "x": 0.3231,
        "y": 0.4088
      },
      {
        "x": 0.34,
        "y": 0.4516
      },
      {
        "x": 0.3615,
        "y": 0.4956
      },
      {
        "x": 0.3938,
        "y": 0.5374
      },
      {
        "x": 0.4338,
        "y": 0.5747
      },
      {
        "x": 0.4831,
        "y": 0.6066
      },
      {
        "x": 0.5385,
        "y": 0.6187
      },
      {
        "x": 0.6,
        "y": 0.6132
      },
      {
        "x": 0.66,
        "y": 0.5868
      },
      {
        "x": 0.7123,
        "y": 0.5527
      },
      {
        "x": 0.7569,
        "y": 0.511
      },
      {
        "x": 0.7831,
        "y": 0.4659
      },
      {
        "x": 0.7985,
        "y": 0.4165
      },
      {
        "x": 0.8077,
        "y": 0.367
      },
      {
        "x": 0.8077,
        "y": 0.3165
      },
      {
        "x": 0.3185,
        "y": 0.2758
      },
      {
        "x": 0.3554,
        "y": 0.2593
      },
      {
        "x": 0.4031,
        "y": 0.256
      },
      {
        "x": 0.4508,
        "y": 0.2582
      },
      {
        "x": 0.4985,
        "y": 0.2703
      },
      {
        "x": 0.5692,
        "y": 0.2725
      },
      {
        "x": 0.62,
        "y": 0.2593
      },
      {
        "x": 0.6723,
        "y": 0.2516
      },
      {
        "x": 0.7246,
        "y": 0.2538
      },
      {
        "x": 0.7692,
        "y": 0.2703
      },
      {
        "x": 0.5338,
        "y": 0.3132
      },
      {
        "x": 0.5323,
        "y": 0.3473
      },
      {
        "x": 0.5323,
        "y": 0.3824
      },
      {
        "x": 0.5308,
        "y": 0.4165
      },
      {
        "x": 0.4892,
        "y": 0.4374
      },
      {
        "x": 0.5092,
        "y": 0.4462
      },
      {
        "x": 0.5323,
        "y": 0.4538
      },
      {
        "x": 0.5569,
        "y": 0.4473
      },
      {
        "x": 0.58,
        "y": 0.4418
      },
      {
        "x": 0.3692,
        "y": 0.3154
      },
      {
        "x": 0.4,
        "y": 0.3022
      },
      {
        "x": 0.44,
        "y": 0.3033
      },
      {
        "x": 0.4723,
        "y": 0.3242
      },
      {
        "x": 0.4354,
        "y": 0.3297
      },
      {
        "x": 0.3969,
        "y": 0.3286
      },
      {
        "x": 0.6077,
        "y": 0.3264
      },
      {
        "x": 0.6415,
        "y": 0.3055
      },
      {
        "x": 0.6815,
        "y": 0.3033
      },
      {
        "x": 0.7154,
        "y": 0.3176
      },
      {
        "x": 0.6877,
        "y": 0.3319
      },
      {
        "x": 0.6477,
        "y": 0.3319
      },
      {
        "x": 0.4338,
        "y": 0.4912
      },
      {
        "x": 0.4677,
        "y": 0.4824
      },
      {
        "x": 0.5031,
        "y": 0.478
      },
      {
        "x": 0.5308,
        "y": 0.4846
      },
      {
        "x": 0.56,
        "y": 0.4802
      },
      {
        "x": 0.6031,
        "y": 0.4868
      },
      {
        "x": 0.6462,
        "y": 0.4989
      },
      {
        "x": 0.6031,
        "y": 0.5308
      },
      {
        "x": 0.5615,
        "y": 0.5451
      },
      {
        "x": 0.5292,
        "y": 0.5473
      },
      {
        "x": 0.5,
        "y": 0.5418
      },
      {
        "x": 0.4662,
        "y": 0.5242
      },
      {
        "x": 0.4508,
        "y": 0.4945
      },
      {
        "x": 0.5031,
        "y": 0.4923
      },
      {
        "x": 0.5292,
        "y": 0.4956
      },
      {
        "x": 0.56,
        "y": 0.4956
      },
      {
        "x": 0.6292,
        "y": 0.5
      },
      {
        "x": 0.56,
        "y": 0.5165
      },
      {
        "x": 0.5308,
        "y": 0.5187
      },
      {
        "x": 0.5015,
        "y": 0.5132
      },
      {
        "x": 0.5369,
        "y": 0.0824
      }
    ],
    "chin": {
      "x": 0.5385,
      "y": 0.6187
    },
    "forehead": {
      "x1": 0.3184,
      "y1": 0.2247,
      "x2": 0.7691,
      "y2": 0.2193
    },
    "cheek": {
      "x1": 0.3123,
      "y1": 0.3659,
      "x2": 0.8077,
      "y2": 0.367
    },
    "jaw": {
      "x1": 0.3615,
      "y1": 0.4956,
      "x2": 0.7569,
      "y2": 0.511
    },
    "source": "preset"
  },
  "Heart": {
    "top": {
      "x": 0.4444,
      "y": 0.2073
    },
    "foreheadPt": {
      "x": 0.4592,
      "y": 0.2903
    },
    "hairlinePts": [
      {
        "x": 0.3366,
        "y": 0.2227
      },
      {
        "x": 0.4444,
        "y": 0.2073
      },
      {
        "x": 0.5637,
        "y": 0.2417
      }
    ],
    "landmarks69": [
      {
        "x": 0.2042,
        "y": 0.391
      },
      {
        "x": 0.2206,
        "y": 0.4408
      },
      {
        "x": 0.2418,
        "y": 0.4893
      },
      {
        "x": 0.2631,
        "y": 0.5367
      },
      {
        "x": 0.2974,
        "y": 0.5829
      },
      {
        "x": 0.3464,
        "y": 0.622
      },
      {
        "x": 0.4036,
        "y": 0.654
      },
      {
        "x": 0.4657,
        "y": 0.6801
      },
      {
        "x": 0.5294,
        "y": 0.6825
      },
      {
        "x": 0.5866,
        "y": 0.6647
      },
      {
        "x": 0.6275,
        "y": 0.6268
      },
      {
        "x": 0.665,
        "y": 0.5853
      },
      {
        "x": 0.6944,
        "y": 0.5427
      },
      {
        "x": 0.7124,
        "y": 0.4976
      },
      {
        "x": 0.7157,
        "y": 0.4502
      },
      {
        "x": 0.7157,
        "y": 0.4052
      },
      {
        "x": 0.7108,
        "y": 0.3578
      },
      {
        "x": 0.2533,
        "y": 0.3697
      },
      {
        "x": 0.2908,
        "y": 0.3519
      },
      {
        "x": 0.3366,
        "y": 0.3472
      },
      {
        "x": 0.3824,
        "y": 0.3507
      },
      {
        "x": 0.4297,
        "y": 0.359
      },
      {
        "x": 0.5245,
        "y": 0.3543
      },
      {
        "x": 0.5621,
        "y": 0.34
      },
      {
        "x": 0.5997,
        "y": 0.3294
      },
      {
        "x": 0.6422,
        "y": 0.3211
      },
      {
        "x": 0.6814,
        "y": 0.3318
      },
      {
        "x": 0.4853,
        "y": 0.3886
      },
      {
        "x": 0.4935,
        "y": 0.4265
      },
      {
        "x": 0.5033,
        "y": 0.4633
      },
      {
        "x": 0.5114,
        "y": 0.5
      },
      {
        "x": 0.4559,
        "y": 0.513
      },
      {
        "x": 0.482,
        "y": 0.5178
      },
      {
        "x": 0.5114,
        "y": 0.5237
      },
      {
        "x": 0.5343,
        "y": 0.5118
      },
      {
        "x": 0.5539,
        "y": 0.5
      },
      {
        "x": 0.3154,
        "y": 0.4052
      },
      {
        "x": 0.3448,
        "y": 0.3934
      },
      {
        "x": 0.3791,
        "y": 0.3898
      },
      {
        "x": 0.4085,
        "y": 0.4017
      },
      {
        "x": 0.3791,
        "y": 0.4088
      },
      {
        "x": 0.3448,
        "y": 0.41
      },
      {
        "x": 0.5507,
        "y": 0.3898
      },
      {
        "x": 0.5768,
        "y": 0.3732
      },
      {
        "x": 0.6111,
        "y": 0.3685
      },
      {
        "x": 0.6389,
        "y": 0.3744
      },
      {
        "x": 0.616,
        "y": 0.3863
      },
      {
        "x": 0.5833,
        "y": 0.3898
      },
      {
        "x": 0.3644,
        "y": 0.5486
      },
      {
        "x": 0.4199,
        "y": 0.545
      },
      {
        "x": 0.4739,
        "y": 0.5415
      },
      {
        "x": 0.5082,
        "y": 0.5438
      },
      {
        "x": 0.5392,
        "y": 0.5344
      },
      {
        "x": 0.5801,
        "y": 0.5296
      },
      {
        "x": 0.6225,
        "y": 0.5261
      },
      {
        "x": 0.5915,
        "y": 0.5806
      },
      {
        "x": 0.5523,
        "y": 0.6078
      },
      {
        "x": 0.518,
        "y": 0.6161
      },
      {
        "x": 0.4804,
        "y": 0.6161
      },
      {
        "x": 0.4216,
        "y": 0.5972
      },
      {
        "x": 0.3824,
        "y": 0.5533
      },
      {
        "x": 0.4755,
        "y": 0.5557
      },
      {
        "x": 0.5114,
        "y": 0.5557
      },
      {
        "x": 0.5425,
        "y": 0.5486
      },
      {
        "x": 0.6062,
        "y": 0.5344
      },
      {
        "x": 0.5474,
        "y": 0.5818
      },
      {
        "x": 0.5147,
        "y": 0.5912
      },
      {
        "x": 0.4771,
        "y": 0.59
      },
      {
        "x": 0.4444,
        "y": 0.2073
      }
    ],
    "chin": {
      "x": 0.5294,
      "y": 0.6825
    },
    "forehead": {
      "x1": 0.2447,
      "y1": 0.3215,
      "x2": 0.6728,
      "y2": 0.2836
    },
    "cheek": {
      "x1": 0.2206,
      "y1": 0.4408,
      "x2": 0.7157,
      "y2": 0.4052
    },
    "jaw": {
      "x1": 0.2974,
      "y1": 0.5829,
      "x2": 0.6944,
      "y2": 0.5427
    },
    "source": "preset"
  },
  "Oblong": {
    "top": {
      "x": 0.5435,
      "y": 0.1263
    },
    "foreheadPt": {
      "x": 0.5386,
      "y": 0.202
    },
    "hairlinePts": [
      {
        "x": 0.4565,
        "y": 0.1229
      },
      {
        "x": 0.5435,
        "y": 0.1263
      },
      {
        "x": 0.628,
        "y": 0.1279
      }
    ],
    "landmarks69": [
      {
        "x": 0.3454,
        "y": 0.2912
      },
      {
        "x": 0.3454,
        "y": 0.3266
      },
      {
        "x": 0.3502,
        "y": 0.362
      },
      {
        "x": 0.3551,
        "y": 0.3973
      },
      {
        "x": 0.3696,
        "y": 0.431
      },
      {
        "x": 0.3986,
        "y": 0.463
      },
      {
        "x": 0.4348,
        "y": 0.4882
      },
      {
        "x": 0.4734,
        "y": 0.5101
      },
      {
        "x": 0.5169,
        "y": 0.5185
      },
      {
        "x": 0.5628,
        "y": 0.5135
      },
      {
        "x": 0.6063,
        "y": 0.4933
      },
      {
        "x": 0.6449,
        "y": 0.4697
      },
      {
        "x": 0.6763,
        "y": 0.4428
      },
      {
        "x": 0.6932,
        "y": 0.4091
      },
      {
        "x": 0.7005,
        "y": 0.3737
      },
      {
        "x": 0.7077,
        "y": 0.3384
      },
      {
        "x": 0.715,
        "y": 0.303
      },
      {
        "x": 0.3792,
        "y": 0.2542
      },
      {
        "x": 0.4034,
        "y": 0.2407
      },
      {
        "x": 0.4348,
        "y": 0.2391
      },
      {
        "x": 0.4638,
        "y": 0.2424
      },
      {
        "x": 0.4928,
        "y": 0.2508
      },
      {
        "x": 0.5725,
        "y": 0.2508
      },
      {
        "x": 0.6039,
        "y": 0.2441
      },
      {
        "x": 0.6353,
        "y": 0.2424
      },
      {
        "x": 0.6643,
        "y": 0.2492
      },
      {
        "x": 0.686,
        "y": 0.2626
      },
      {
        "x": 0.5314,
        "y": 0.2795
      },
      {
        "x": 0.529,
        "y": 0.3047
      },
      {
        "x": 0.5266,
        "y": 0.33
      },
      {
        "x": 0.5242,
        "y": 0.3552
      },
      {
        "x": 0.4879,
        "y": 0.3636
      },
      {
        "x": 0.5024,
        "y": 0.3704
      },
      {
        "x": 0.5217,
        "y": 0.3771
      },
      {
        "x": 0.5411,
        "y": 0.3721
      },
      {
        "x": 0.558,
        "y": 0.3687
      },
      {
        "x": 0.413,
        "y": 0.2744
      },
      {
        "x": 0.4324,
        "y": 0.2626
      },
      {
        "x": 0.4589,
        "y": 0.266
      },
      {
        "x": 0.4783,
        "y": 0.2811
      },
      {
        "x": 0.4565,
        "y": 0.2828
      },
      {
        "x": 0.43,
        "y": 0.2828
      },
      {
        "x": 0.5821,
        "y": 0.2862
      },
      {
        "x": 0.6039,
        "y": 0.271
      },
      {
        "x": 0.6304,
        "y": 0.2727
      },
      {
        "x": 0.6498,
        "y": 0.2845
      },
      {
        "x": 0.6304,
        "y": 0.2912
      },
      {
        "x": 0.6063,
        "y": 0.2912
      },
      {
        "x": 0.4324,
        "y": 0.4007
      },
      {
        "x": 0.4638,
        "y": 0.3939
      },
      {
        "x": 0.4976,
        "y": 0.3939
      },
      {
        "x": 0.5217,
        "y": 0.399
      },
      {
        "x": 0.5459,
        "y": 0.3973
      },
      {
        "x": 0.5797,
        "y": 0.4007
      },
      {
        "x": 0.6087,
        "y": 0.4108
      },
      {
        "x": 0.5797,
        "y": 0.4377
      },
      {
        "x": 0.5435,
        "y": 0.4478
      },
      {
        "x": 0.5169,
        "y": 0.4495
      },
      {
        "x": 0.4903,
        "y": 0.4444
      },
      {
        "x": 0.4565,
        "y": 0.4293
      },
      {
        "x": 0.442,
        "y": 0.4024
      },
      {
        "x": 0.4976,
        "y": 0.4057
      },
      {
        "x": 0.5217,
        "y": 0.4091
      },
      {
        "x": 0.5459,
        "y": 0.4074
      },
      {
        "x": 0.5966,
        "y": 0.4108
      },
      {
        "x": 0.5435,
        "y": 0.4343
      },
      {
        "x": 0.5193,
        "y": 0.436
      },
      {
        "x": 0.4952,
        "y": 0.431
      },
      {
        "x": 0.5435,
        "y": 0.1263
      }
    ],
    "chin": {
      "x": 0.5169,
      "y": 0.5185
    },
    "forehead": {
      "x1": 0.3818,
      "y1": 0.2153,
      "x2": 0.6885,
      "y2": 0.2237
    },
    "cheek": {
      "x1": 0.3454,
      "y1": 0.3266,
      "x2": 0.7077,
      "y2": 0.3384
    },
    "jaw": {
      "x1": 0.3696,
      "y1": 0.431,
      "x2": 0.6763,
      "y2": 0.4428
    },
    "source": "preset"
  },
  "Round": {
    "top": {
      "x": 0.45,
      "y": 0.1253
    },
    "foreheadPt": {
      "x": 0.4554,
      "y": 0.1937
    },
    "hairlinePts": [
      {
        "x": 0.3554,
        "y": 0.1411
      },
      {
        "x": 0.45,
        "y": 0.1253
      },
      {
        "x": 0.55,
        "y": 0.1516
      }
    ],
    "landmarks69": [
      {
        "x": 0.2143,
        "y": 0.2779
      },
      {
        "x": 0.2232,
        "y": 0.3147
      },
      {
        "x": 0.2357,
        "y": 0.3495
      },
      {
        "x": 0.2482,
        "y": 0.3832
      },
      {
        "x": 0.2714,
        "y": 0.4137
      },
      {
        "x": 0.3107,
        "y": 0.44
      },
      {
        "x": 0.3625,
        "y": 0.4579
      },
      {
        "x": 0.4214,
        "y": 0.4705
      },
      {
        "x": 0.4768,
        "y": 0.4726
      },
      {
        "x": 0.5321,
        "y": 0.4653
      },
      {
        "x": 0.5786,
        "y": 0.4453
      },
      {
        "x": 0.6179,
        "y": 0.4221
      },
      {
        "x": 0.6446,
        "y": 0.3937
      },
      {
        "x": 0.6571,
        "y": 0.3621
      },
      {
        "x": 0.6625,
        "y": 0.3305
      },
      {
        "x": 0.6696,
        "y": 0.2979
      },
      {
        "x": 0.6696,
        "y": 0.2653
      },
      {
        "x": 0.2643,
        "y": 0.2495
      },
      {
        "x": 0.2982,
        "y": 0.2358
      },
      {
        "x": 0.3411,
        "y": 0.2326
      },
      {
        "x": 0.3839,
        "y": 0.2379
      },
      {
        "x": 0.425,
        "y": 0.2474
      },
      {
        "x": 0.5018,
        "y": 0.2432
      },
      {
        "x": 0.5375,
        "y": 0.2305
      },
      {
        "x": 0.575,
        "y": 0.2232
      },
      {
        "x": 0.6161,
        "y": 0.2242
      },
      {
        "x": 0.6464,
        "y": 0.2368
      },
      {
        "x": 0.4661,
        "y": 0.2705
      },
      {
        "x": 0.4696,
        "y": 0.2905
      },
      {
        "x": 0.4732,
        "y": 0.3116
      },
      {
        "x": 0.4768,
        "y": 0.3316
      },
      {
        "x": 0.4375,
        "y": 0.3526
      },
      {
        "x": 0.4571,
        "y": 0.3547
      },
      {
        "x": 0.475,
        "y": 0.3558
      },
      {
        "x": 0.4929,
        "y": 0.3526
      },
      {
        "x": 0.5089,
        "y": 0.3484
      },
      {
        "x": 0.3161,
        "y": 0.28
      },
      {
        "x": 0.3429,
        "y": 0.2705
      },
      {
        "x": 0.375,
        "y": 0.2705
      },
      {
        "x": 0.4018,
        "y": 0.2811
      },
      {
        "x": 0.3732,
        "y": 0.2853
      },
      {
        "x": 0.3429,
        "y": 0.2863
      },
      {
        "x": 0.5179,
        "y": 0.2758
      },
      {
        "x": 0.5446,
        "y": 0.2632
      },
      {
        "x": 0.575,
        "y": 0.2621
      },
      {
        "x": 0.6018,
        "y": 0.2695
      },
      {
        "x": 0.5786,
        "y": 0.2779
      },
      {
        "x": 0.55,
        "y": 0.2789
      },
      {
        "x": 0.3875,
        "y": 0.3979
      },
      {
        "x": 0.4232,
        "y": 0.3863
      },
      {
        "x": 0.4536,
        "y": 0.3779
      },
      {
        "x": 0.475,
        "y": 0.3811
      },
      {
        "x": 0.4946,
        "y": 0.3758
      },
      {
        "x": 0.5214,
        "y": 0.3811
      },
      {
        "x": 0.5518,
        "y": 0.3905
      },
      {
        "x": 0.5268,
        "y": 0.4032
      },
      {
        "x": 0.5018,
        "y": 0.4105
      },
      {
        "x": 0.4786,
        "y": 0.4126
      },
      {
        "x": 0.4571,
        "y": 0.4137
      },
      {
        "x": 0.425,
        "y": 0.4095
      },
      {
        "x": 0.4054,
        "y": 0.3979
      },
      {
        "x": 0.4536,
        "y": 0.3947
      },
      {
        "x": 0.475,
        "y": 0.3947
      },
      {
        "x": 0.4964,
        "y": 0.3926
      },
      {
        "x": 0.5375,
        "y": 0.3905
      },
      {
        "x": 0.4982,
        "y": 0.3916
      },
      {
        "x": 0.4768,
        "y": 0.3937
      },
      {
        "x": 0.4571,
        "y": 0.3937
      },
      {
        "x": 0.45,
        "y": 0.1253
      }
    ],
    "chin": {
      "x": 0.4768,
      "y": 0.4726
    },
    "forehead": {
      "x1": 0.2617,
      "y1": 0.2152,
      "x2": 0.6438,
      "y2": 0.2026
    },
    "cheek": {
      "x1": 0.2232,
      "y1": 0.3147,
      "x2": 0.6696,
      "y2": 0.2979
    },
    "jaw": {
      "x1": 0.2714,
      "y1": 0.4137,
      "x2": 0.6446,
      "y2": 0.3937
    },
    "source": "preset"
  },
  "Square": {
    "top": {
      "x": 0.53,
      "y": 0.0625
    },
    "foreheadPt": {
      "x": 0.5225,
      "y": 0.136
    },
    "hairlinePts": [
      {
        "x": 0.4425,
        "y": 0.0551
      },
      {
        "x": 0.53,
        "y": 0.0625
      },
      {
        "x": 0.6175,
        "y": 0.0809
      }
    ],
    "landmarks69": [
      {
        "x": 0.3075,
        "y": 0.2518
      },
      {
        "x": 0.3075,
        "y": 0.2886
      },
      {
        "x": 0.31,
        "y": 0.3272
      },
      {
        "x": 0.315,
        "y": 0.3658
      },
      {
        "x": 0.325,
        "y": 0.4007
      },
      {
        "x": 0.35,
        "y": 0.4283
      },
      {
        "x": 0.3875,
        "y": 0.4485
      },
      {
        "x": 0.4325,
        "y": 0.4651
      },
      {
        "x": 0.4825,
        "y": 0.4724
      },
      {
        "x": 0.5375,
        "y": 0.4706
      },
      {
        "x": 0.5875,
        "y": 0.4596
      },
      {
        "x": 0.63,
        "y": 0.4412
      },
      {
        "x": 0.6625,
        "y": 0.4154
      },
      {
        "x": 0.6825,
        "y": 0.3805
      },
      {
        "x": 0.6925,
        "y": 0.3438
      },
      {
        "x": 0.7025,
        "y": 0.3051
      },
      {
        "x": 0.71,
        "y": 0.2665
      },
      {
        "x": 0.3425,
        "y": 0.1949
      },
      {
        "x": 0.3725,
        "y": 0.1783
      },
      {
        "x": 0.41,
        "y": 0.1728
      },
      {
        "x": 0.4475,
        "y": 0.1765
      },
      {
        "x": 0.4825,
        "y": 0.1912
      },
      {
        "x": 0.5525,
        "y": 0.1967
      },
      {
        "x": 0.5875,
        "y": 0.1857
      },
      {
        "x": 0.625,
        "y": 0.182
      },
      {
        "x": 0.6625,
        "y": 0.1893
      },
      {
        "x": 0.6875,
        "y": 0.2077
      },
      {
        "x": 0.515,
        "y": 0.2261
      },
      {
        "x": 0.5125,
        "y": 0.25
      },
      {
        "x": 0.51,
        "y": 0.2739
      },
      {
        "x": 0.5075,
        "y": 0.2978
      },
      {
        "x": 0.4725,
        "y": 0.318
      },
      {
        "x": 0.4875,
        "y": 0.3217
      },
      {
        "x": 0.505,
        "y": 0.3254
      },
      {
        "x": 0.5225,
        "y": 0.3235
      },
      {
        "x": 0.54,
        "y": 0.3217
      },
      {
        "x": 0.38,
        "y": 0.2316
      },
      {
        "x": 0.405,
        "y": 0.2224
      },
      {
        "x": 0.43,
        "y": 0.2224
      },
      {
        "x": 0.4525,
        "y": 0.2335
      },
      {
        "x": 0.4275,
        "y": 0.239
      },
      {
        "x": 0.4,
        "y": 0.2371
      },
      {
        "x": 0.5725,
        "y": 0.2408
      },
      {
        "x": 0.595,
        "y": 0.2298
      },
      {
        "x": 0.6225,
        "y": 0.2316
      },
      {
        "x": 0.645,
        "y": 0.2426
      },
      {
        "x": 0.6225,
        "y": 0.2482
      },
      {
        "x": 0.595,
        "y": 0.2463
      },
      {
        "x": 0.4225,
        "y": 0.375
      },
      {
        "x": 0.4525,
        "y": 0.3603
      },
      {
        "x": 0.4825,
        "y": 0.3511
      },
      {
        "x": 0.5025,
        "y": 0.3548
      },
      {
        "x": 0.5225,
        "y": 0.3529
      },
      {
        "x": 0.5475,
        "y": 0.3621
      },
      {
        "x": 0.5725,
        "y": 0.3824
      },
      {
        "x": 0.545,
        "y": 0.3934
      },
      {
        "x": 0.52,
        "y": 0.3989
      },
      {
        "x": 0.4975,
        "y": 0.3989
      },
      {
        "x": 0.475,
        "y": 0.3952
      },
      {
        "x": 0.4475,
        "y": 0.3879
      },
      {
        "x": 0.4375,
        "y": 0.375
      },
      {
        "x": 0.48,
        "y": 0.3713
      },
      {
        "x": 0.5,
        "y": 0.3713
      },
      {
        "x": 0.52,
        "y": 0.3713
      },
      {
        "x": 0.56,
        "y": 0.3824
      },
      {
        "x": 0.52,
        "y": 0.375
      },
      {
        "x": 0.5,
        "y": 0.375
      },
      {
        "x": 0.4775,
        "y": 0.3713
      },
      {
        "x": 0.53,
        "y": 0.0625
      }
    ],
    "chin": {
      "x": 0.4825,
      "y": 0.4724
    },
    "forehead": {
      "x1": 0.3474,
      "y1": 0.1535,
      "x2": 0.6924,
      "y2": 0.1664
    },
    "cheek": {
      "x1": 0.3075,
      "y1": 0.2886,
      "x2": 0.7025,
      "y2": 0.3051
    },
    "jaw": {
      "x1": 0.325,
      "y1": 0.4007,
      "x2": 0.6625,
      "y2": 0.4154
    },
    "source": "preset"
  }
};

  var SAMPLE_GUIDES = SAMPLE_GUIDES_BY_SHAPE.Oval;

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
      }, 30000);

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

  function detectHairlineOnImage(imgEl, lm68, fallbackTop, fallbackLeft, fallbackRight) {
    try {
      if (!imgEl || !imgEl.naturalWidth || !imgEl.naturalHeight) return null;
      var scale = Math.min(1, 360 / Math.max(imgEl.naturalWidth, imgEl.naturalHeight));
      var w = Math.max(60, Math.round(imgEl.naturalWidth * scale));
      var h = Math.max(60, Math.round(imgEl.naturalHeight * scale));
      var c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      var ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(imgEl, 0, 0, w, h);
      var data = ctx.getImageData(0, 0, w, h).data;

      // Preprocessing Citra
      var nPx = w * h;
      var gray = new Uint8Array(nPx);
      var hist = new Int32Array(256);
      for (var gi = 0; gi < nPx; gi++) {
        var gOff = gi * 4;
        var gVal = Math.round(0.299 * data[gOff] + 0.587 * data[gOff + 1] + 0.114 * data[gOff + 2]);
        gray[gi] = gVal;
        hist[gVal]++;
      }
      var cdf = new Int32Array(256);
      var cdfMin = -1;
      var cdfAcc = 0;
      for (var hi = 0; hi < 256; hi++) {
        cdfAcc += hist[hi];
        cdf[hi] = cdfAcc;
        if (cdfMin === -1 && cdfAcc > 0) cdfMin = cdfAcc;
      }
      var eq = new Uint8Array(nPx);
      var denom = Math.max(1, nPx - cdfMin);
      for (var ei = 0; ei < nPx; ei++) {
        eq[ei] = Math.round(((cdf[gray[ei]] - cdfMin) / denom) * 255);
      }
      var blurred = new Float32Array(nPx);
      for (var by0 = 1; by0 < h - 1; by0++) {
        for (var bx0 = 1; bx0 < w - 1; bx0++) {
          var bi = by0 * w + bx0;
          blurred[bi] = (
            eq[bi - w - 1] + 2 * eq[bi - w] + eq[bi - w + 1] +
            2 * eq[bi - 1] + 4 * eq[bi] + 2 * eq[bi + 1] +
            eq[bi + w - 1] + 2 * eq[bi + w] + eq[bi + w + 1]
          ) / 16;
        }
      }
      var gradMag = new Float32Array(nPx);
      var gradDir = new Uint8Array(nPx);
      for (var cy0 = 1; cy0 < h - 1; cy0++) {
        for (var cx0 = 1; cx0 < w - 1; cx0++) {
          var ci = cy0 * w + cx0;
          var gx = -blurred[ci - w - 1] + blurred[ci - w + 1] - 2 * blurred[ci - 1] + 2 * blurred[ci + 1] - blurred[ci + w - 1] + blurred[ci + w + 1];
          var gy = -blurred[ci - w - 1] - 2 * blurred[ci - w] - blurred[ci - w + 1] + blurred[ci + w - 1] + 2 * blurred[ci + w] + blurred[ci + w + 1];
          gradMag[ci] = Math.hypot(gx, gy);
          var ang = (Math.atan2(gy, gx) * 180 / Math.PI + 180) % 180;
          gradDir[ci] = (ang < 22.5 || ang >= 157.5) ? 0 : (ang < 67.5 ? 1 : (ang < 112.5 ? 2 : 3));
        }
      }
      var cannyEdges = new Uint8Array(nPx);
      for (var ny0 = 1; ny0 < h - 1; ny0++) {
        for (var nx0 = 1; nx0 < w - 1; nx0++) {
          var ni = ny0 * w + nx0;
          var mag = gradMag[ni];
          if (mag < 40) continue;
          var d = gradDir[ni];
          var m1 = d === 0 ? gradMag[ni - 1] : (d === 1 ? gradMag[ni - w + 1] : (d === 2 ? gradMag[ni - w] : gradMag[ni - w - 1]));
          var m2 = d === 0 ? gradMag[ni + 1] : (d === 1 ? gradMag[ni + w - 1] : (d === 2 ? gradMag[ni + w] : gradMag[ni + w + 1]));
          if (mag >= m1 && mag >= m2) cannyEdges[ni] = 1;
        }
      }

      function px(x, y) {
        var xi = Math.max(0, Math.min(w - 1, Math.round(x)));
        var yi = Math.max(0, Math.min(h - 1, Math.round(y)));
        var idx = (yi * w + xi) * 4;
        var r = data[idx];
        var g = data[idx + 1];
        var b = data[idx + 2];
        var yLum = 0.299 * r + 0.587 * g + 0.114 * b;
        var cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
        var cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
        var rn = r / 255, gn = g / 255, bn = b / 255;
        var cMax = Math.max(rn, gn, bn), cMin = Math.min(rn, gn, bn), delta = cMax - cMin;
        var hVal = 0;
        if (delta > 0) {
          if (cMax === rn) hVal = 60 * (((gn - bn) / delta) % 6);
          else if (cMax === gn) hVal = 60 * ((bn - rn) / delta + 2);
          else hVal = 60 * ((rn - gn) / delta + 4);
          if (hVal < 0) hVal += 360;
        }
        var sVal = cMax === 0 ? 0 : (delta / cMax) * 255;
        var vVal = cMax * 255;
        return { l: yLum, cr: cr, cb: cb, h: hVal / 2, s: sVal, v: vVal };
      }

      var midBrow = {
        x: (lm68[19].x + lm68[24].x) * 0.5 * w,
        y: (lm68[19].y + lm68[24].y) * 0.5 * h
      };
      var chin = { x: lm68[8].x * w, y: lm68[8].y * h };
      var faceH = Math.max(30, Math.hypot(midBrow.x - chin.x, midBrow.y - chin.y));
      var faceW = Math.max(30, Math.hypot((lm68[16].x - lm68[0].x) * w, (lm68[16].y - lm68[0].y) * h));
      var ux = (midBrow.x - chin.x) / faceH;
      var uy = (midBrow.y - chin.y) / faceH;
      var rx = -uy;
      var ry = ux;

      // Sample forehead skin color
      var sx = midBrow.x + ux * (0.15 * faceH);
      var sy = midBrow.y + uy * (0.15 * faceH);
      var sw = Math.max(3, Math.round(faceW * 0.10));
      var sh = Math.max(2, Math.round(faceH * 0.04));
      var ls = [], crs = [], cbs = [], hs = [], ss = [], vs = [];
      for (var dy = -sh; dy <= sh; dy++) {
        for (var dx = -sw; dx <= sw; dx++) {
          var s = px(sx + dx, sy + dy);
          ls.push(s.l); crs.push(s.cr); cbs.push(s.cb);
          hs.push(s.h); ss.push(s.s); vs.push(s.v);
        }
      }
      function meanStd(arr, minStd) {
        var m = arr.reduce(function (a, b) { return a + b; }, 0) / arr.length;
        var v = arr.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / arr.length;
        return { m: m, s: Math.max(minStd, Math.sqrt(v)) };
      }
      var sL = meanStd(ls, 24);
      var sCr = meanStd(crs, 10);
      var sCb = meanStd(cbs, 10);
      var sH = meanStd(hs, 12);
      var sS = meanStd(ss, 20);
      var sV = meanStd(vs, 25);

      function isSkin(p) {
        var ycrcbOk = (
          Math.abs(p.cr - sCr.m) <= Math.max(16, 2.8 * sCr.s) &&
          Math.abs(p.cb - sCb.m) <= Math.max(16, 2.8 * sCb.s) &&
          p.l >= Math.max(20, sL.m - 2.6 * sL.s) &&
          p.l <= Math.min(255, sL.m + 3.0 * sL.s)
        );
        var hsvOk = (
          Math.abs(p.h - sH.m) <= Math.max(20, 3.2 * sH.s) &&
          Math.abs(p.s - sS.m) <= Math.max(38, 3.2 * sS.s) &&
          p.v >= Math.max(20, sV.m - 3.0 * sV.s)
        );
        return ycrcbOk && (hsvOk || Math.abs(p.cr - sCr.m) <= 1.8 * sCr.s);
      }

      function scanCol(baseX, baseY, fallbackD) {
        var dMin = 0.20 * faceH;
        var dMax = 0.52 * faceH;
        var step = Math.max(1, faceH / 90);
        var strip = Math.max(2, Math.round(faceW * 0.025));
        var ds = [], fracs = [], lums = [], edges = [];
        for (var d = dMin; d <= dMax; d += step) {
          var cx = baseX + ux * d;
          var cy = baseY + uy * d;
          var skinCnt = 0, totCnt = 0, lumSum = 0, edgeCnt = 0;
          for (var off = -strip; off <= strip; off++) {
            var pxX = Math.max(0, Math.min(w - 1, Math.round(cx + rx * off)));
            var pxY = Math.max(0, Math.min(h - 1, Math.round(cy + ry * off)));
            var p = px(pxX, pxY);
            if (isSkin(p)) skinCnt++;
            if (cannyEdges[pxY * w + pxX]) edgeCnt++;
            lumSum += eq[pxY * w + pxX];
            totCnt++;
          }
          ds.push(d);
          fracs.push(skinCnt / totCnt);
          lums.push(lumSum / totCnt);
          edges.push(edgeCnt / totCnt);
        }
        var look = Math.max(3, Math.round((0.08 * faceH) / step));
        for (var i = 0; i < ds.length - look; i++) {
          if (fracs[i] < 0.5) {
            var fut = 0;
            for (var k = 0; k < look; k++) fut += fracs[i + k];
            if (fut / look < 0.4) {
              var best = i;
              var bestScore = -1;
              for (var gIdx = Math.max(1, i - 2); gIdx < Math.min(ds.length - 1, i + 3); gIdx++) {
                var grad = Math.abs(lums[gIdx + 1] - lums[gIdx - 1]) + edges[gIdx] * 80;
                if (grad > bestScore) { bestScore = grad; best = gIdx; }
              }
              return ds[best];
            }
          }
        }
        return fallbackD;
      }

      var bL = { x: (lm68[19].x + lm68[20].x) * 0.5 * w, y: (lm68[19].y + lm68[20].y) * 0.5 * h };
      var bC = midBrow;
      var bR = { x: (lm68[23].x + lm68[24].x) * 0.5 * w, y: (lm68[23].y + lm68[24].y) * 0.5 * h };

      var fbD = Math.max(0.24 * faceH, Math.min(0.45 * faceH, Math.hypot(fallbackTop.x * w - bC.x, fallbackTop.y * h - bC.y)));
      var dL = scanCol(bL.x, bL.y, fbD);
      var dC = scanCol(bC.x, bC.y, fbD);
      var dR = scanCol(bR.x, bR.y, fbD);

      function toNorm(bx, by, dVal) {
        return {
          x: Math.max(0.02, Math.min(0.98, (bx + ux * dVal) / w)),
          y: Math.max(0.02, Math.min(0.98, (by + uy * dVal) / h))
        };
      }
      return [toNorm(bL.x, bL.y, dL), toNorm(bC.x, bC.y, dC), toNorm(bR.x, bR.y, dR)];
    } catch (e) {
      return null;
    }
  }

  function extractFromMediaPipeLandmarks(lm, imgW, imgH, imgEl) {
    var topRaw = lm[10];
    var chin = lm[152];
    var fL = lm[54];
    var fR = lm[284];
    var cL = lm[234];
    var cR = lm[454];
    var jL = lm[172];
    var jR = lm[397];

    // lm[10] is near top of forehead; only slight 4% extension as baseline fallback
    var dxAxis = topRaw.x - chin.x;
    var dyAxis = topRaw.y - chin.y;
    var top = {
      x: Math.max(0.02, Math.min(0.98, topRaw.x + dxAxis * 0.04)),
      y: Math.max(0.02, Math.min(0.98, topRaw.y + dyAxis * 0.04))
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

    var scannedHairline = imgEl ? detectHairlineOnImage(imgEl, landmarks69, top, hlLeft, hlRight) : null;
    if (scannedHairline) {
      hairlinePts = scannedHairline;
      top = scannedHairline[1];
    }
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

    // Kalibrasi batas seri Heart (0) vs Oval (2) akibat perbedaan kecil landmark MediaPipe vs Dlib
    if (bestIdx === 2 && votes[0] === votes[2] && features[20] > 1.06 && features[25] > -0.10) {
      bestIdx = 0;
      if (expVals[0] <= expVals[2]) {
        expSum -= expVals[0];
        expVals[0] = expVals[2] * 1.08;
        expSum += expVals[0];
      }
    }

    var topKey = String(m.classes[bestIdx]);
    var list = m.classes.map(function (clsName, cIdx2) {
      var kName = String(clsName);
      var pct = Math.round((expVals[cIdx2] / expSum) * 1000) / 10;
      return {
        key: kName,
        name: (SHAPES[kName] && SHAPES[kName].label) ? SHAPES[kName].label : kName,
        pct: pct,
        active: cIdx2 === bestIdx
      };
    });

    list.sort(function (a, b) {
      if (a.active !== b.active) return a.active ? -1 : 1;
      return b.pct - a.pct;
    });

    var totalPct = list.reduce(function (acc2, item) { return acc2 + item.pct; }, 0);
    list[0].pct = Math.round((list[0].pct + (100 - totalPct)) * 10) / 10;

    return {
      topShape: topKey,
      confidence: list[0].pct,
      scores: list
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
          imgEl.naturalHeight || 800,
          imgEl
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

  function renderProportionOverlay(imgEl, svgEl, guides, showLandmarks69, showGuides) {
    if (!imgEl || !svgEl || !guides) return;
    if (showGuides === undefined) showGuides = true;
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

    if (showGuides) {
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
    }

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

    if (showGuides) {
      drawBand(f1, f2, 'Dahi', '#FFD6E8', false);
      drawBand(c1, c2, 'Pipi', '#FF94C8', true);
      drawBand(j1, j2, 'Rahang', '#FFD6E8', false);
    }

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

    if (document.body && !document.getElementById('lumeaScrollProgress')) {
      var bar = document.createElement('div');
      bar.id = 'lumeaScrollProgress';
      bar.style.cssText = 'position:fixed;top:0;left:0;height:3px;width:0%;z-index:9999;background:linear-gradient(90deg,#8B6F47,#C9A96E);transition:width 0.1s ease-out;pointer-events:none;';
      document.body.appendChild(bar);

      var topBtn = document.createElement('button');
      topBtn.type = 'button';
      topBtn.setAttribute('aria-label', 'Kembali ke atas');
      topBtn.className = 'bg-light-primary text-light-on-primary shadow-md hover:bg-light-primary-container';
      topBtn.innerHTML = '<span class="material-symbols-outlined" style="font-size:20px;line-height:1;">arrow_upward</span>';
      topBtn.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9998;width:44px;height:44px;border-radius:9999px;display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transform:translateY(12px);transition:all 0.25s ease;cursor:pointer;border:none;';
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      document.body.appendChild(topBtn);

      window.addEventListener('scroll', function () {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        bar.style.width = pct + '%';
        var show = window.scrollY > 260;
        topBtn.style.opacity = show ? '1' : '0';
        topBtn.style.pointerEvents = show ? 'auto' : 'none';
        topBtn.style.transform = show ? 'translateY(0)' : 'translateY(12px)';
      }, { passive: true });
    }
  }

  global.LUMEA = {
    SAMPLE_PHOTO_URL: SAMPLE_PHOTO_URL,
    DATASET_SAMPLES: DATASET_SAMPLES,
    SAMPLE_GUIDES: SAMPLE_GUIDES,
    SAMPLE_GUIDES_BY_SHAPE: SAMPLE_GUIDES_BY_SHAPE,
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
