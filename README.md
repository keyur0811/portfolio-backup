# Keyur Ambekar — Portfolio

Personal portfolio website built with **React 18 + Vite 5**, deployed on **Vercel**, DNS via **Cloudflare**.

---

## Quick Start

```bash
npm install
npm run dev        # → http://localhost:5173
npm run build      # production build → /dist
npm run preview    # preview production build locally
```

---

## Project Structure

```
keyur-portfolio/
├── public/
│   └── resume.pdf            ← DROP YOUR RESUME PDF HERE
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / .css
│   │   ├── Hero.jsx / .css
│   │   ├── About.jsx / .css
│   │   ├── Skills.jsx / .css
│   │   ├── Projects.jsx / .css
│   │   ├── LabNotes.jsx / .css   ← new: writeup cards
│   │   ├── Experience.jsx / .css ← includes cert roadmap + soft skills
│   │   ├── Contact.jsx / .css
│   │   └── Footer.jsx / .css
│   ├── data/
│   │   └── index.js          ← ★ EDIT THIS FILE TO UPDATE ALL CONTENT
│   ├── hooks/
│   │   └── useInView.js      ← scroll-triggered animation hook
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx               ← section order controlled here
│   └── main.jsx
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

---

## ★ How to Update Content

**Everything lives in one file: `src/data/index.js`**

| What you want to change | Where in data/index.js |
|---|---|
| Name, email, LinkedIn, GitHub | `profile` object |
| About bio paragraphs | `aboutParagraphs` array |
| About stat cards | `aboutStats` array |
| Skills categories & items | `skills` object |
| Projects | `projects` array |
| Lab writeup cards | `labNotes` array |
| Cert roadmap timeline | `certRoadmap` array |
| Soft/transferable skills | `softSkills` array |
| Work experience | `experience` array |
| Education | `education` array |
| Certifications (detail) | `certifications` array |
| Nav items & order | `navLinks` array |
| Hide "Open to work" badge | `profile.openToWork = false` |

### Adding a new project

```js
// src/data/index.js → projects array
{
  title: "osTicket Help Desk Simulation",
  date: "05/2026",
  category: "Help Desk",
  featured: false,
  description: "Set up osTicket on Windows Server VM...",
  highlights: [
    "Created SLA policies and ticket queues",
    "Simulated 10+ real help desk tickets end-to-end",
  ],
  tags: ["osTicket", "Windows Server", "ITIL"],
  github: "https://github.com/keyur0811/...",
  liveUrl: "",
},
```

### Adding a lab writeup

```js
// src/data/index.js → labNotes array
{
  title: "Setting Up osTicket on Windows Server",
  summary: "Step-by-step guide to installing and configuring osTicket...",
  tags: ["Help Desk", "Windows Server", "osTicket"],
  url: "https://github.com/keyur0811/technical-support-lab-notes",
  date: "May 2026",
},
```

### Updating a cert status

```js
// src/data/index.js → certRoadmap array
// Change status from "in-progress" to "completed" once you pass:
{ name: "CompTIA A+", status: "completed", date: "Apr 2026", ... }
```

### Adding a new section

1. Create `src/components/MySection.jsx` and `MySection.css`
2. Import and add it to `src/App.jsx`
3. Add `{ label: "My Section", id: "my-section" }` to `navLinks` in `data/index.js`

---

## Deployment: GitHub → Vercel → Cloudflare

### Step 1 — Add your resume

Place your PDF at `public/resume.pdf`. The Résumé button links to it automatically.

### Step 2 — Push to GitHub

```bash
git init
git add .
git commit -m "feat: initial portfolio"
git branch -M main
git remote add origin https://github.com/keyur0811/portfolio.git
git push -u origin main
```

### Step 3 — Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your GitHub repo
3. Framework auto-detected as **Vite** → click **Deploy**
4. Every push to `main` auto-deploys ✓

### Step 4 — Custom domain via Cloudflare

1. **Vercel**: Project → Settings → Domains → add your domain
2. **Cloudflare**: DNS → Add Record:
   - Type: `CNAME` | Name: `@` | Target: `cname.vercel-dns.com` | Proxy: **ON** ☁️
3. SSL/TLS → Set to **Full** mode

```
User → Cloudflare (CDN + DDoS + SSL) → Vercel → Your React App
```

---

## Bugs Fixed (v2)

| Bug | Fix |
|-----|-----|
| `z-index: 9999` on noise overlay blocked ALL clicks | Changed to `z-index: -1` |
| Mobile menu couldn't animate (used `display` toggle) | Now uses `max-height` + `opacity` transition |
| `fade-in` fired for off-screen elements on load | Replaced with `IntersectionObserver` via `useInView` hook |
| Tab panels used `display:none` CSS class (inaccessible) | Proper ARIA `role="tab/tabpanel"` + `hidden` attribute |
| Nav numbers hardcoded, went out of sync | Derived from array index |
| Stats/nav hardcoded in components, not in data file | Moved to `data/index.js` |
| Footer year hardcoded | `new Date().getFullYear()` |
| "Coming soon" card hardcoded JSX | Auto-shown when `projects.length < 3` |
| Missing `aria-*` attributes throughout | Added across all components |

---

## Tech Stack

- React 18 + Vite 5
- React Router v6 (ready if you add pages)
- CSS Modules (scoped per component)
- IntersectionObserver for scroll animations
- Vercel (CI/CD from GitHub)
- Cloudflare (DNS, CDN, DDoS, SSL)
