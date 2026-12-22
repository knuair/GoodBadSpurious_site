# The Good, the Bad, and the Spurious

**Interpreting and Editing Sparse Features in Vision-Language Models for Video Anomaly Detection**

Juheon Park, Hankyul Jo, Haedong Jeong, and Jaehyup Lee.
Kyungpook National University and Sogang University.

- Project page: https://knuair.github.io/GoodBadSpurious_site/
- Paper: https://arxiv.org/abs/2612.05272
- PDF: https://arxiv.org/pdf/2612.05272

## Website

This repository contains the paper project website. It includes the original paper figures, a sparse-feature atlas, an interactive view of the reported intervention results, and a copyable BibTeX citation.

The page is a buildless static site. GitHub Pages serves `main` from `/ (root)`. Keep `.nojekyll` at the repository root. No framework, dependencies, API key, or build command is required.

To preview locally:

```sh
python -m http.server 8000
```

Then open http://localhost:8000/.

## Files

- `index.html`: paper, authors, abstract, methods, figures, and citation.
- `styles.css`: responsive layout and print styles.
- `app.js`: figure tabs, figure enlargement, results selector, and BibTeX copy.
- `results-data.js`: class-wise values from Table 1 of the paper.
- `assets/`: paper figures, local fonts, and favicon.

All asset paths are relative so the page works at the GitHub Pages project URL.

## Sources and attribution

Paper figures and reported results come from arXiv:2612.05272v1. The results panel shows changes in frame-level AUC in percentage points, with the baseline reported separately.

The page was implemented for this paper, with the academic layout informed by the KNU AIR project pages. It does not include a research-code implementation. Lato is distributed with its license in `assets/Lato-LICENSE.txt`.
