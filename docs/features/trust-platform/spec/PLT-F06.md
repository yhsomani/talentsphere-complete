# PLT-F06 Files and media

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Purpose | Types | Largest file (config) | Notes |
| --- | --- | --- | --- |
| Picture or logo | JPEG, PNG, WebP | 5 MB | Cropped, resized to 4 sizes |
| Résumé | PDF, DOCX | 10 MB | Text extracted for PRO-F03 after consent to import |
| Message or ticket attachment | PDF, DOCX, XLSX, PPTX, TXT, JPEG, PNG, WebP | 25 MB | No archives, no programs |
| Project or post asset | As above, plus GIF, MP4, MP3, ZIP for projects only | 100 MB; video 500 MB | ZIP is scanned inside, to 3 levels and 1 GB unpacked |
| Course video | MP4, MOV, WebM | 5 GB, 3 hours | Resumable upload, adaptive renditions |
| Learning package | ZIP in a supported standard | 500 MB | Runs only on the isolated content domain |
| Captions | VTT, SRT | 2 MB | One track for each language |
| Import | CSV, XLSX | 50 MB, 100,000 rows | Removed after 30 days |
| Verification document (never a personal identity document, CRD-B15, CF-63) | PDF, JPEG, PNG | 10 MB | Class P4, own encryption key, never downloaded by staff, removed 30 days after the decision, or after its appeal (config) |

Storage limits (config): person 2 GB, instructor 100 GB, organization by plan, starting at 50 GB.

| Aspect | Specification |
| --- | --- |
| Objective | Let people share files that are safe, private by default and usable on any device |
| Users | All domains and their users |
| User story | PLT-F06.U1 As a member, I upload a file on a weak connection and continue after a break.<br>PLT-F06.U2 As a reader, I never receive a harmful file.<br>PLT-F06.U3 As a deaf learner, I read captions.<br>PLT-F06.U4 As an instructor, I correct automatic captions in the browser. |
| Preconditions | Permission from the owning domain for the purpose; room in the limit |
| Trigger | A file is chosen, dropped, pasted or recorded |
| Main flow | 1. The client asks for an upload with purpose, name, type, size and checksum.<br>2. PLT checks the rule and gives an address for the quarantine area.<br>3. The client sends in parts of 5 to 10 MB and can continue after a break.<br>4. PLT checks real type and checksum, scans, removes metadata and converts.<br>5. PLT-V01 tells the owner that the file is ready or rejected.<br>6. Readers get a signed link after the owner's permission check. |
| Alternative flows | a. **Rejected:** reason and allowed types are shown; the file is erased after 24 hours.<br>b. **Conversion fails:** the file passed inspection, so it is `ready` but only its owner can open the original, with "Try conversion again"; others see it as unavailable until a converted copy exists.<br>c. **Later finding:** a new scan signature or a case puts the file in quarantine everywhere.<br>d. **Synthetic media:** the uploader is asked whether AI made or changed realistic images, voice or video; the answer becomes a visible label. |
| Result (postconditions) | File ready with renditions, or rejected with a reason; owner told |
| Rules (IDs) | PLT-B20, PLT-B21, PLT-B22, PLT-B23, PLT-B24 |
| Input | File, purpose, alternative text, caption track, AI declaration |
| Output | File reference, renditions, signed link |
| Permissions | `platform.file.create`; read by the owner domain's decision; `platform.file.quarantine` for staff |
| Validation | Type by content, not by name; size and quota before upload; encrypted or macro files refused |
| Errors (user-visible outcome) | "This file is 31 MB. The limit is 25 MB." "This file type is not supported here. Use PDF, DOCX or an image." |
| Edge cases | Same file sent twice (one stored copy for one owner, never across owners); clock wrong on the device; owner erased while a course uses the video; reader keeps a link longer than 5 minutes (new link after a new check) |
| Depends on | IDN-F06 |
| Integrations (INT and event IDs) | Produces PLT-V01; consumes IDN-V04, TRS-V01 |
| Screens / Data / API (IDs) | PLT-S08, PLT-S09 / PLT-E07, PLT-E08 / PLT-P26, PLT-P27, PLT-P28, PLT-P29, PLT-P30, PLT-P31, PLT-P32 |

| ID | The system must |
| --- | --- |
| PLT-F06.R1 | Refuse every read of a file whose state is not `ready` |
| PLT-F06.R2 | Finish scan and image conversion within 30 seconds for files up to 25 MB, and the first playable rendition of a 10-minute video within 10 minutes (95th percentile targets) |
| PLT-F06.R3 | Continue an interrupted upload for 24 hours without sending finished parts again |
| PLT-F06.R4 | Issue read links for one file and one person's request, valid 5 minutes, from a domain without session cookies |
| PLT-F06.R5 | Remove location, device and author metadata and keep marks of AI origin |
| PLT-F06.R6 | Produce video in at least 240p, 480p and 720p with audio-only as a further choice, captions as separate tracks and a transcript |
| PLT-F06.R7 | Block publication of a video without the captions that PLT-B23 asks for, and say which video |
| PLT-F06.R8 | Erase original, renditions, extracted text and caches within 24 hours of deletion, and files without a reference after 30 days |
| PLT-F06.R9 | Show used and available storage and warn at 80% and 100% |
| PLT-F06.R10 | After an upheld privacy report, replace the file in every application snapshot that holds it by "Removed for privacy", refuse to open it, and leave the application's stage unchanged (pending counsel confirmation) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PLT-F06.A1 | Given a test virus file named `cv.pdf`, when it is uploaded, then it is rejected, nobody can open it and the uploader sees a plain reason | PLT-F06.T1 | security |
| PLT-F06.A2 | Given an upload broken at 60%, when the connection returns within 24 hours, then it continues from the finished parts | PLT-F06.T2 | integration |
| PLT-F06.A3 | Given a photo with a location, when another person downloads it, then it has no location data | PLT-F06.T3 | integration |
| PLT-F06.A4 | Given a signed link older than 5 minutes, when it is opened, then access is refused | PLT-F06.T4 | security |
| PLT-F06.A5 | Given a person without access to an application, when they ask for a link to its résumé, then the answer is "not found" | PLT-F06.T5 | security |
| PLT-F06.A6 | Given a paid course with one video without checked captions, when it is submitted, then the course page names the video and stops | PLT-F06.T6 | E2E |
| PLT-F06.A7 | Given a deleted file, when 24 hours have passed, then neither original nor rendition can be fetched | PLT-F06.T7 | integration |
| PLT-F06.A8 | Given a file in a snapshot that shows another person's data / When a privacy report is upheld / Then the hiring team sees "Removed for privacy", the file cannot be opened and the stage is the same | PLT-F06.T8 | security |
| PLT-F06.A9 | Given a file that passed inspection and failed conversion, when a person other than its owner asks for a link, then it is refused, and the owner gets one | PLT-F06.T9 | security |
