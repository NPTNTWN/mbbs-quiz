# Examination image register

Baseline: 12.0.0-rc.7. The external **Exam Sources** folder is read-only. Page numbers below are 1-based PDF pages and match the printed page numbers for every listed figure. All repository paths are relative to the project root.

## Audit totals

| Subject | Source figure placements | Panels within placements | Correctly linked placements | Existing but unlinked placements | Missing website assets |
| --- | ---: | ---: | ---: | ---: | ---: |
| Internal Medicine II | 5 | 5 | 5 | 0 | 0 |
| Surgery II | 3 | 5 | 2 | 1 | 0 |
| Gynecology and Obstetrics | 0 | 0 | 0 | 0 | 0 |
| Forensic Medicine | 3 | 5 | 3 | 0 | 0 |
| **Total** | **11** | **15** | **10** | **1** | **0** |

A placement is a figure block on a source page. A composite counts as one placement and multiple panels. All 13 bank image references resolve to ten linked files. Twelve image files exist in the repository, including two unlinked files recorded below. No broken paths or wrong attachments were found among the 13 references. The audit scanned all 114 PDF pages for image objects and explicit figure references, then visually compared the relevant pages and repository images in memory. It excludes routine descriptions of imaging findings and does not validate medical answers.

## Available papers

### Internal Medicine II

Source for all entries: `INTERNAL MED II COMBINED.pdf`.

| Year and original question | PDF page | Figure | Existing path | Verification and manual action |
| --- | ---: | --- | --- | --- |
| 2017 MCQ 11 | 9 | Chest radiograph, unnumbered | `images/intmedii2017_q11.png` | Visually matched and linked. None. |
| 2017 MCQ 20 | 11 | Tachycardia ECG, unnumbered | `images/intmedii2017_q20.png` | Visually matched and linked. None. |
| 2017 MCQs 28–30 | 13 | Shared ECG, unnumbered | `images/intmedii2017_case28-30.png` | Visually matched and linked to all three. None. |
| 2018 MCQ 16 | 18 | Gastroscopy image, called “Fig.” without a number | `images/intmedii2018_q16.png` | Visually matched and linked. None. |
| 2018 MCQ 20 | 19 | ECG, called “Fig” without a number | `images/intmedii2018_q20.png` | Visually matched and linked. None. |

2016 Written Case 1 (p. 7) describes a gastroscope finding. No figure is supplied or directly requested there. It is not counted as a missing figure. The unlinked `images/intmediiref_01_ecg.png` is a labeled ECG teaching slide. No corresponding source figure or original paper question was identified. Keep it unassigned pending provenance confirmation.

### Surgery II

Source for all entries: `SURGERY II FINAL COMBINED.pdf`.

| Year and original question | PDF page | Figure | Existing or recommended path | Verification and manual action |
| --- | ---: | --- | --- | --- |
| 2016 MCQs 33–34 | 12 | Shared sagittal lumbar MRI, unnumbered | Existing `images/surgmcq2016_case33-34.png` | Visually matched and linked to both questions. None. |
| 2018 Written Section IV, Case 2, parts 1–3 | 32 | Paired axial and sagittal lumbar MRI, unnumbered | Existing `images/surgii2018_case2.png` | Both panels visually matched and linked. None. |

### Gynecology and Obstetrics

`GYNECOLOGY FINAL COMBINDED.pdf`, pp. 1–20 (2016–2018). The PDF scan found no embedded figures or explicit figure references to associate with a question. The website banks have no image references for this subject.

### Forensic Medicine

| Paper and case | Source page | Figure | Existing path | Verification |
| --- | --- | --- | --- | --- |
| Forensic Medicine 2017 Written Case 2, part 2.1 | `FORENSIC FINAL COMBINED.pdf`, p. 13 | Figure 1, gross pathology specimen, left panel | `images/frsc2017_case2_fig1.png` | Visually matched and linked in source order. |
| Forensic Medicine 2017 Written Case 2, part 2.2 | `FORENSIC FINAL COMBINED.pdf`, p. 13 | Figure 2, pink histology, right panel | `images/frsc2017_case2_fig2.png` | Visually matched and linked in source order. |
| Forensic Medicine 2021 Written Case 2, parts 1–3 | `FORENSIC FINAL COMBINED.pdf`, p. 18 | Composite labeled Fig. 1 heart section, Fig. 2 microscopic view, Fig. 3 coronary stenosis schematic | `images/frsc2021_case2.png` | Visually matched and linked in source order. |

## Coming Soon and unregistered papers

| Subject, year and original question | Availability | Source and PDF page | Figure | Existing or recommended path | Verification and manual action |
| --- | --- | --- | --- | --- | --- |
| Internal Medicine II 2020 and 2021 | 2020 Coming Soon; 2021 unregistered | `INTERNAL MED II COMBINED.pdf`, 2020 pp. 24–31, 2021 pp. 32–38 | No question figure identified | — | Text/image-object scan only. No attachment proposed. |
| Surgery II 2015 MCQs 38–40 | Unregistered | `SURGERY II FINAL COMBINED.pdf`, p. 4 | Fig. 1, shared two-panel lumbar radiograph | Existing `images/surgmcq2015_case38-40.png` | Visually matched. [ ] Keep available for a future approved 2015 import; link to all three questions then. |
| Surgery II 2020 | Unregistered | `SURGERY II FINAL COMBINED.pdf`, pp. 33–38 | No question figure identified | — | Text/image-object scan only. No attachment proposed. |

Forensic 2015 and 2016 are available for provisional combined practice. Written-only 2017, 2018 and 2021 are available in RC.6. The 2015, 2016 and 2018 Forensic papers have no question figure identified by the text/image-object scan. No explicit figure-dependent question with a confirmed absent source figure was found. A separate source for the unlinked ECG reference file remains unverified.

## Forensic examination inventory

Source: `FORENSIC FINAL COMBINED.pdf` (18 pages).

| Year | PDF pages | MCQs | Definitions | Short answers | Essays | Case analysis | Readiness / ambiguities |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| 2015 | 1–5 | 30 | 5 | 10 under “III Questions” | No separate section | 1 open case-analysis prompt; no supplied stem | Q1–30 present, four option texts per question. Q22 option C lacks normal punctuation; Q27 prints C twice and omits the D label. No verified key supplied. Provisional practice only. |
| 2016 | 6–11 | 30 | 5 | 10 under “III Questions” | No separate section | 1 case with a combined, unnumbered prompt | Q1–30 and A–D option texts present. No verified key supplied. Provisional practice only. |
| 2017 | 12–14 | 0 | 7 | 6 | 5 | 2 cases, 3 + 5 numbered parts | Written-only and available. Case 2 includes both verified figures. The current `frscmcq2017.js` is an empty placeholder. |
| 2018 | 15–16 | 0 | 7 | 6 | 5 | 2 cases, 1 combined prompt + 4 numbered parts | Written-only and available. |
| 2021 | 17–18 | 0 | 7 | 6 | 5 | 2 cases, 1 combined prompt + 6 numbered parts | Written-only and available. Case 2 includes the verified three-panel composite. |

The MCQ sections are numbered continuously, including options that continue on the next page. No separate or reliably marked key was found for either MCQ year. The 2015 and 2016 general Written questions are counted under short answers for inventory purposes; retain their original section title and do not invent an essay classification. The 2015 case section is an open assignment, not a missing printed stem.

The 2015 and 2016 MCQ banks require verified keys and owner review before enabling best scores. The MCQ practice engine requires an answer index for scoring. Written-only papers omit the MCQ path. Written Practice and search use the case-level image array and show all relevant figures before case subquestions.

## Bank preparation status

Batch G.2 prepared the five Forensic Written banks and the 2015 and 2016 MCQ banks under `year-5/`. The figure-dependent 2017 and 2021 case entries reference this register in bank comments. Batch G.3 visually verified and linked the four owner-supplied PNGs and enabled the three Written-only years. Batch G.4 added provisional MCQ keys without enabling best scores. Academic verification and all Written answers remain pending.

## Manual preparation checklist

1. [x] Verify and attach both Surgery 2018 MRI panels from p. 32.
2. [x] Verify and attach Forensic 2017 Figures 1 and 2 from p. 13 in source order.
3. [x] Verify and attach the complete Forensic 2021 composite from p. 18.
4. [ ] Review case figures and independent previews on mobile, including opening the full-size PNGs.
5. [ ] Verify the Forensic MCQ keys before enabling best scores for 2015 or 2016.
