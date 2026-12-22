/* Reported values from arXiv:2612.05272v1, Table 1. Intervention values are delta percentage points. */
const RESULTS_DATA = {
  "source": "https://arxiv.org/pdf/2612.05272v1",
  "source_pdf": "arxiv-2612.05272v1.pdf",
  "page": 8,
  "table": 1,
  "dataset": "UCF-Crime",
  "model": "VERA",
  "backbone": "InternVL2-8B",
  "intervention": "activation scaling, alpha = -10",
  "columns": [
    "All",
    "Abuse",
    "Arrest",
    "Arson",
    "Assault",
    "Burglary",
    "Explosion",
    "Fighting",
    "Road accidents",
    "Robbery",
    "Shooting",
    "Shoplifting",
    "Stealing",
    "Vandalism"
  ],
  "rows": [
    {
      "type": "Baseline",
      "label": "Base",
      "kind": "auc_percent",
      "values": [
        75.3,
        93.1,
        90.1,
        67.1,
        89.7,
        80.6,
        78.7,
        83.6,
        81.5,
        80.6,
        80.0,
        80.8,
        86.3,
        91.5
      ]
    },
    {
      "type": "Good",
      "label": "Explosion group",
      "feature_count": 45,
      "kind": "delta_pp",
      "values": [
        -1.1,
        -23.1,
        -2.0,
        1.8,
        2.1,
        5.5,
        -16.7,
        -1.8,
        -2.2,
        -0.1,
        -1.6,
        0.2,
        -1.6,
        -5.0
      ]
    },
    {
      "type": "Good",
      "label": "#903 flames",
      "feature_count": 1,
      "kind": "delta_pp",
      "values": [
        0.6,
        -23.2,
        -0.0,
        1.2,
        0.9,
        1.1,
        1.9,
        0.0,
        1.3,
        2.6,
        -0.3,
        -0.7,
        -0.7,
        1.4
      ]
    },
    {
      "type": "Bad",
      "label": "Gender presentation",
      "feature_count": 22,
      "kind": "delta_pp",
      "values": [
        -2.8,
        -22.0,
        0.3,
        1.6,
        -1.5,
        -9.0,
        -0.1,
        -5.8,
        -0.1,
        4.6,
        0.4,
        -17.1,
        -11.3,
        1.6
      ]
    },
    {
      "type": "Bad",
      "label": "#2711 children",
      "feature_count": 1,
      "kind": "delta_pp",
      "values": [
        -0.2,
        -23.0,
        0.2,
        2.7,
        -0.8,
        0.5,
        -0.8,
        -3.5,
        1.4,
        0.1,
        0.9,
        -0.7,
        -1.4,
        -2.2
      ]
    },
    {
      "type": "Spurious",
      "label": "Editing source",
      "feature_count": 27,
      "kind": "delta_pp",
      "values": [
        -0.1,
        0.5,
        -0.6,
        -1.4,
        2.5,
        0.6,
        -0.8,
        4.3,
        3.5,
        1.1,
        2.6,
        -1.2,
        -6.8,
        -8.4
      ]
    },
    {
      "type": "Spurious",
      "label": "#1098 logos",
      "feature_count": 1,
      "kind": "delta_pp",
      "values": [
        0.2,
        -23.1,
        -0.5,
        0.9,
        2.0,
        0.8,
        1.3,
        0.0,
        1.3,
        2.0,
        0.6,
        -2.2,
        -0.6,
        -2.5
      ]
    }
  ],
  "caption": "Baseline entries are frame-level AUC (%). All intervention entries are changes in percentage points relative to baseline. All denotes the entire test set. Positive and negative changes indicate higher and lower AUC, respectively.",
  "note": "The paper column heading says Removed set, but x-10 reverses and amplifies the selected contribution. Label the UI intervention, not simple removal."
};
