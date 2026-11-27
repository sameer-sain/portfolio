# Sameer Ali | IT Portfolio

A responsive personal portfolio website showcasing my education, skills, projects, training and certificates as an Information Technology student at the University of Sindh, Jamshoro.

Built as an additional learning activity for the **Cloud Computing** course (Department of Information Technology, University of Sindh), to practice a Git-based cloud deployment workflow.

## Live Website

- **Vercel / Netlify:** _add your production URL here after deploying_
- **GitHub Pages (earlier version):** https://sameer-sain.github.io/portfolio/

## Sections

Home, About Me, Career Objective, Education, Technical Skills, Projects (6), Project Case Study, Academic Experience & Training, Certificates, Achievements, Resume / CV, GitHub & LinkedIn profiles, Contact, and a footer with navigation and social links.

## Features

- Responsive layout for desktop, tablet and mobile, with a hamburger menu on small screens
- Smooth-scroll navigation with active-link highlighting
- Typing animation and scroll animations
- Downloadable CV (PDF)
- Contact form that opens the visitor's email app with the message prefilled
- Accessibility basics: alt text on images, skip link, keyboard focus styles, ARIA labels on icon links

## Tech Stack

- HTML5, CSS3, JavaScript (no build step)
- Google Fonts (Poppins, Sora)
- Font Awesome icons
- AOS (scroll animations) and Typed.js (typing effect), loaded from CDNs

## Project Structure

```
portfolio/
├── index.html
├── css/style.css
├── js/app.js
├── assets/Sameer_Ali_CV.pdf
└── images/            profile photos, project screenshots, certificates
```

## Run Locally

No installation is needed. Download or clone the repository and open `index.html` in a browser.

```bash
git clone https://github.com/sameer-sain/portfolio.git
cd portfolio
# open index.html in your browser
```

## Deployment (Vercel or Netlify)

The site is plain static HTML, so no build command is required.

**Vercel:** Add New Project, then Import Git Repository, select this repo. Framework preset: Other. Leave Build Command empty and Output Directory as the root, then Deploy.

**Netlify:** Add new site, then Import an existing project, choose GitHub and select this repo. Leave Build command empty and set Publish directory to `.` (the root), then Deploy.

Every push to the `main` branch redeploys the site automatically.

## Credits

- Layout and code were developed with AI assistance (ChatGPT and Claude) and customised with my own content, projects and certificates.
- Icons: [Font Awesome](https://fontawesome.com). Animations: [AOS](https://michalsnik.github.io/aos/) and [Typed.js](https://github.com/mattboldt/typed.js). Fonts: Google Fonts.
- All personal information, projects, screenshots and certificates are my own.

## Contact

- Email: thedigitalcreator825@gmail.com
- LinkedIn: https://www.linkedin.com/in/sameer-ali-6b1880371
- GitHub: https://github.com/sameer-sain
