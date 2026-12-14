# SMARTBIO_PRO — Public Research Portfolio

Public-facing portfolio for SMARTBIO_PRO, a biomedical engineering research and software-development prototype.

## Project scope

SMARTBIO_PRO explores smartphone-based optical analysis in two separate research tracks related to hemoglobin (Hb) and bilirubin. The portfolio focuses on the engineering controls required for responsible research: image quality, region-of-interest (ROI) checks, reference-measurement provenance, acquisition metadata and patient-level data separation.

## Research workflow

1. Review image acquisition information.
2. Apply image-quality checks.
3. Define and review regions of interest.
4. Verify reference-measurement provenance and patient linkage.
5. Prepare patient-disjoint partitions where identifiers allow it.

Critical missing information is reported rather than silently assumed or imputed.

## Documented dataset audits

### NeoJaundice — bilirubin research track

- 2,235 image records across 745 identified patients.
- Three images per patient.
- A patient-disjoint split was prepared for development work.
- Reference-measurement identifiers and several acquisition/method metadata fields remain insufficient.
- Quantitative validation has not been established.

### Yakimov 2024 — hemoglobin research track

- 250 images associated with 250 identifiers.
- 1,500 ROI boxes underwent geometric checks.
- Reference-measurement traceability and acquisition metadata required for quantitative evaluation remain insufficient.

### SEWA

Software integration elements are present, but provenance and acquisition requirements remain to be satisfied before quantitative validation can be claimed.

Dataset-specific citations, licence notes, and reuse conditions are maintained in [Dataset Attribution and Reuse Notes](docs/DATASET_ATTRIBUTION.md).

## Software architecture

The public overview describes the intended roles of an Expo / React Native interface, a Node.js application API and Python research tools. Supabase is associated with the project configuration; this portfolio does not claim operational patient-data storage or file transfer.

## Scientific boundary

This is a research prototype. Structural audits and software checks do not establish quantitative or clinical validity. No diagnostic performance, clinical validation or replacement of medical reference measurements is claimed.

## Privacy and repository separation

This repository is a standalone public portfolio. It does not contain private source code, dataset images, patient-level records, credentials or API keys. The original SMARTBIO_PRO source repository is maintained separately with private visibility.

## Local preview

Open the index.html file in a modern browser. No package installation or build step is required.

## Website

https://racemboujelben12345-alt.github.io/SMARTBIO_PRO-Portfolio/
