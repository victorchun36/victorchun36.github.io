# SCST1133 Data Engineering Ecosystem — E-Portfolio

Public academic e-portfolio for **SCST1133 Data Engineering Ecosystem** (Section 04, Semester 1, Session 2026/2027), Faculty of Computing, Universiti Teknologi Malaysia (UTM).

- **Author:** Chun Wai Xiang (`@victorchun`)
- **Programme:** Bachelor of Computer Science (Data Engineering), UTM
- **Lecturer:** Dr. Mohd Shahizan Othman
- **Live Site (after GitHub Pages deploy):** `https://victorchun.github.io/scst1133-eportfolio/`

## Repository Structure

```text
scst1133-eportfolio/
├── index.html          # Main e-portfolio page (Sections A–F + Submission Checklist)
├── style.css           # Responsive stylesheet
├── script.js           # Filtering, reflection accordions, scroll-spy & checklist state
├── README.md           # Project overview & deployment guide
├── images/             # Profile photo, official unmodified UTM FC logo, screenshots
└── artifacts/          # Coursework PDFs (Industry Talk, Visit Report, Slides, etc.)
```

## Quick Deployment to GitHub Pages

1. Create a **Public** repository named `scst1133-eportfolio` on GitHub.
2. Upload all files in this folder to the `main` branch (ensuring `index.html` is at the repository root).
3. Add your real media files into `images/` and `artifacts/` (use lowercase, no spaces, case-sensitive paths):
   - `images/utm-fc-logo.png` — Official UTM Faculty of Computing logo (**do not alter proportions or colors**), then uncomment the `<img>` tag in `index.html`.
   - `images/profile-photo.jpg` — Professional profile photo.
   - `artifacts/` — Your PDFs (`waze-lifecycle-slides.pdf`, `design-thinking.pdf`, `industry-talk.pdf`, `industry-visit-report.pdf`, `data-acquisition.pdf`).
4. In GitHub: go to **Settings → Pages → Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, and click **Save**.
5. Register your published URL on the **SCST1133 Student Information** page (**Update Profile**) and submit the final URL via **Website Class**.

## Privacy & Academic Integrity Reminder

- Never commit private phone numbers, home/hostel addresses, passwords, or API tokens.
- Update all `[bracketed placeholders]` with your verified artifacts, URLs, and personal reflections before final submission.
