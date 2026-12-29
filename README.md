# Khalid Hussaini — Career Portfolio (v1)

An editable, responsive, dark/futuristic React + Vite portfolio. Includes a landing page, About, searchable Projects, detailed project case studies, Experience, Certifications/Courses, and Contact.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open the address printed by Vite (usually http://localhost:5173).

## Build and deploy

```bash
npm run build
```

Upload `dist/` to a static host, or import the GitHub repo into Vercel/Netlify. Build command: `npm run build`. Output folder: `dist`. The site uses hash-based routes (`#/projects`), so static hosting works without server-side rewrite rules.

## Update the content

Edit `src/data.js`:

- `profile`: name, title, links, public email, photo, resume
- `projects`: each object creates a clickable project card and detail page
- `certificates`: add as many as you like; fill in `file` and `credential` for working view/verification links
- `courses`: add only *completed* courses
- `skills`, `experiences`, and `achievements`: update anytime

Add a professional photo as `public/profile.jpg`, then set `profile.photo` to `'/profile.jpg'`.
Add your resume as `public/resume.pdf`, then set `profile.resume` to `'/resume.pdf'`.
For certificate PDFs, put each PDF in `public/certificates/` and point `file` to e.g. `'/certificates/sql-101.pdf'`.

**Important:** This version does not include a secure admin login or a database. Content is editable via `src/data.js`. A Django admin + PostgreSQL CMS can be developed as a second phase. Do not put secrets or sensitive personal information into frontend data.

**Content caveats:** The project records were drafted from prior project descriptions, not independently verified. Some URLs are blank, some dates are approximate, and illustrative graphics are generated with CSS/icons rather than actual app screenshots. Review and correct content before deploying publicly.
