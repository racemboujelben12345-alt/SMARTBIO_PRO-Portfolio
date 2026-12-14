# Dataset Attribution and Reuse Notes

This page identifies external dataset sources referenced by the SMARTBIO_PRO research portfolio and records the reuse conditions visible in their source records. It is documentation, not a grant of access or legal advice.

**Source-record review date:** 14 December 2026  
**Public portfolio boundary:** raw dataset files, patient-level records, restricted manifests, and private research artifacts are not published in this repository.

## 1. NeoJaundice — bilirubin research track

**Dataset:** [NeoJaundice: Neonatal Jaundice Evaluation in Demographic Images](https://springernature.figshare.com/articles/dataset/NeoJaundice_Neonatal_Jaundice_Evaluation_in_Demographic_Images/22302559)  
**Dataset DOI:** [10.6084/m9.figshare.22302559](https://doi.org/10.6084/m9.figshare.22302559)  
**Source record date:** 18 August 2023  
**Authors credited on the dataset record:** Dequan Wang, Xiaosong Wang, Lilong Wang, Mengzhang Li, Qian Da, Xiaoqiang Liu, Xiangyu Gao, Jun Shen, Junjun He, Tian Shen, Qi Duan, Jie Zhao, Kang Li, Yu Qiao, and Shaoting Zhang.  
**Dataset-record licence:** CC0, as displayed on the Springer Nature Figshare item page.

The source record describes 2,235 images from 745 infants collected at Xuzhou Central Hospital. The project-side structural audit also records 2,235 image rows across 745 patient identifiers, with three images per patient.

**SMARTBIO_PRO interpretation boundary:** the source description explains how the original binary labels were derived, but the project-side audit found that the local structured records do not provide the reference-measurement identifiers and acquisition/method metadata needed for a complete row-level reference trail. A patient-disjoint development partition is not evidence of quantitative or clinical validity. This track remains development-only.

## 2. Yakimov 2024 — hemoglobin research track

**Dataset:** [Dataset of human skin and fingernails images for non-invasive haemoglobin level assessment](https://figshare.com/articles/dataset/Dataset_of_human_skin_and_fingernails_images_for_non-invasive_haemoglobin_level_assessment/25867432)  
**Dataset DOI:** [10.6084/m9.figshare.25867432](https://doi.org/10.6084/m9.figshare.25867432)  
**Collection DOI:** [10.6084/m9.figshare.c.6760179](https://doi.org/10.6084/m9.figshare.c.6760179)  
**Related article:** [10.1038/s41597-024-03895-9](https://doi.org/10.1038/s41597-024-03895-9), *Scientific Data* (2024).  
**Dataset-record authors:** Boris Yakimov, Kirill Buiankin, Georgy Denisenko, Ilia Bardadin, Yulia Shitova, and Evgeny Shirshin.  
**Dataset-record licence:** CC0, as displayed on the Figshare item page.

The source record describes anonymized RGB finger images from 250 people, associated hemoglobin measurements, and nail/skin bounding boxes. The SMARTBIO_PRO intake audit records 250 images associated with 250 identifiers and 1,500 ROI boxes that passed the documented geometric checks.

**SMARTBIO_PRO interpretation boundary:** the local intake audit does not establish the complete reference-measurement traceability and acquisition context required for quantitative evaluation. The dataset is therefore documented as development-only in this project; ROI geometry checks are not model-performance or clinical-validation results.

## 3. SEWA Rural — hemoglobin research track

**Public dataset listing reviewed:** [SEWA Rural — Anemia Detection: Multi-Modal Clinical Dataset](https://huggingface.co/datasets/sewa-rural-care/anemia-survey-data)  
**Dataset repository:** `sewa-rural-care/anemia-survey-data`  
**Listing version shown:** 1.0 — April 2026  
**Licence shown on the listing:** CC BY-NC 4.0.

The current public dataset card also presents an access agreement. It states non-commercial research/educational use, prohibits re-identification and redistribution of raw files without written permission, requires attribution to SEWA Rural, and describes data-security and incident-reporting obligations.

**Required verification before use or redistribution:**

- Confirm that the exact dataset repository, version, and files used by the project match this listing.
- Complete and retain the required access agreement for the specific release.
- Follow the dataset card, licence, and any separate data-use agreement; do not assume that a licence label overrides access restrictions or privacy obligations.
- Do not publish or re-host raw images, video frames, participant records, or restricted manifests.

**SMARTBIO_PRO status:** software integration elements have been documented, but provenance and acquisition requirements remain outstanding for quantitative validation. This portfolio does not claim that dataset access approval, full data-contract compliance, or quantitative validation has been completed.

## 4. Attribution and reuse principles

1. Cite the original dataset record and associated research article where relevant.
2. Check the licence and access conditions for the exact version actually obtained; conditions may differ between a dataset item, a paper, and a later release.
3. A dataset licence does not remove privacy, consent, institutional, or data-access obligations.
4. Do not infer that a public download link authorizes re-identification, unrestricted redistribution, or clinical use.
5. The public SMARTBIO_PRO portfolio does not redistribute any of the datasets listed above.

## 5. Research scope

Dataset counts, metadata audits, ROI checks, and patient-disjoint partitions describe data preparation and software controls. They do not establish quantitative accuracy, diagnostic performance, clinical utility, or clinical validation. SMARTBIO_PRO remains a research prototype and is not a diagnostic medical device.

---

*This page records source metadata visible on the linked records at the review date. Re-check the original source pages and the terms attached to the exact downloaded version before any new use, publication, or redistribution.*
