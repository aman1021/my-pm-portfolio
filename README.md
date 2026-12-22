# Aman Chandel — Product Management Portfolio

A responsive React + TypeScript portfolio presenting Aman's transition from software engineering into product management. Built with Vite, Framer Motion, and Lucide icons.

## Run on Windows

1. Install Node.js 20 or newer from https://nodejs.org/.
2. Open this folder in File Explorer.
3. Double-click `SETUP-AND-RUN.bat`.
4. The script installs dependencies, validates the bundled project PDFs, and starts the local development server.

Or run these commands in PowerShell (use `npm.cmd` to avoid PowerShell execution-policy restrictions on `npm.ps1`):

```powershell
npm.cmd install
npm.cmd run download:projects
npm.cmd run dev
```

## Original project PDFs

All eight original project PDFs are included under `public/assets/projects/`. Their PDF bytes are copied unchanged from the files supplied for this portfolio. The portfolio links to these local copies, so project links work offline and on GitHub Pages. The resume is included separately at `public/assets/aman-chandel-resume.pdf`.

Included project PDFs:

- Graduation project / Calibrated Trust
- Blinkit UX analysis
- India's Voice-Tech Landscape (Milestone 1)
- FamPay product teardown
- ChatGPT voice feature analysis (Milestone 2)
- ChatGPT voice solution design and PRD (Milestone 3)
- Swish product teardown
- SQL dataset analysis

The ChatGPT voice project also links to the live Milestone 3 demo: https://voicefirstgpt.lovable.app/.

**Public-sharing note:** The FamPay teardown PDF includes a “CONFIDENTIAL · NOT FOR DISTRIBUTION” notice on its opening page. The PDF is included unchanged as requested; confirm you have permission to publish it publicly before pushing this repository or deploying the portfolio.

## Build and preview

```powershell
npm.cmd run build
npm.cmd run preview
```

## Publish with GitHub Pages

Repository: https://github.com/aman1021/my-pm-portfolio

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Open **Actions** and check the **Deploy portfolio to GitHub Pages** workflow.
4. The portfolio URL will be https://aman1021.github.io/my-pm-portfolio/.

The included workflow deploys automatically on every push to `main`.

## Profiles

- LinkedIn: https://www.linkedin.com/in/amanchandel/
- GitHub: https://github.com/aman1021

Professional experience, dates, skills, and outcomes are based on the resume supplied for this project. Review the public details and metrics before sharing with recruiters.

## PDF import helper

The bundled PDFs mean no manual download is required. If you replace the files on your PC, `IMPORT-PDFS-FROM-DOWNLOADS.ps1` can copy the named source PDFs from your Windows Downloads folder into `public/assets/projects/` without altering their contents.
