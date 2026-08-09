# Samprit Mandal — Portfolio Website

> **Aspiring Software Engineer · Frontend Developer · AI Enthusiast**

A fully responsive personal portfolio website built with vanilla HTML, CSS, and JavaScript. Features a working contact form backed by Google Sheets via Apps Script, an admin dashboard to view responses, and a light/dark theme toggle.

---

## 🔗 Live Demo

**GitHub Pages:** `https://sam-hypee.github.io/portfolio-website`

---

## 📸 Preview

| Dark Mode | Light Mode |
|-----------|------------|
| Hero, Skills, Projects sections with glassmorphism cards | Full light theme with purple accent palette |

---

## ✨ Features

- **Responsive Design** — works on mobile, tablet, and desktop
- **Animated Hero Section** — rotating orbital rings, floating tech badges, typing effect
- **Floating Particles + Cursor Glow** — subtle ambient visual effects
- **Skills Section** — 12 skill cards covering all major tech categories
- **Projects Section** — 4 project cards with tech stack tags and GitHub links
- **Education Timeline** — animated vertical timeline with dot indicators
- **Experience Section** — internship card with accent border
- **Achievements Section** — MCM International Ideathon and academic highlights
- **Contact Form** — validated form that sends data to Google Sheets via Apps Script
- **Admin Panel** — password-protected login (`admin` / `1234`) that fetches and displays all form submissions with timestamps using JSONP
- **Dark / Light Theme Toggle** — persisted in `localStorage`
- **Scroll Reveal Animations** — `IntersectionObserver` fade-in on scroll
- **Navbar scroll shadow** — dynamic shadow on scroll

---

## 🗂️ Project Structure

```
portfolio-website/
│
├── index.html          # Main HTML — all sections in one page
├── style.css           # All styles — CSS variables, dark/light, responsive
├── script.js           # All JavaScript — form, admin, animations, JSONP
├── appsscript.gs       # Google Apps Script — paste into Apps Script editor
│
├── assets/
│   ├── images/
│   │   └── profile.png     # Profile photo
│   └── resume.pdf           # Downloadable resume
│
├── .gitignore
└── README.md
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic) |
| Styling | CSS3 — custom properties, flexbox, grid, animations |
| Logic | Vanilla JavaScript (ES6+) |
| Backend | Google Apps Script (Web App) |
| Database | Google Sheets |
| Icons | Font Awesome 6 |
| Fonts | Google Fonts — Poppins |
| Hosting | GitHub Pages |

---

## ⚙️ Google Sheets Integration

The contact form sends data to a **Google Apps Script Web App** which stores it in a Google Sheet. The admin panel retrieves responses using **JSONP** (to bypass CORS).

### Setup Instructions

1. **Open Google Sheets** → create a new spreadsheet
2. Go to **Extensions → Apps Script**
3. Delete all existing code and paste the contents of `appsscript.gs`
4. Click **Save**
5. Click **Deploy → New deployment**
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy** → copy the Web App URL
7. In `script.js`, replace the `API_URL` value on line 4 with your URL

### How it works

```
User submits form
      ↓
fetch POST (URLSearchParams, no-cors mode)
      ↓
Apps Script doPost() → appends row to Sheet
      ↓
Admin logs in → <script> tag injected (JSONP)
      ↓
Apps Script doGet(?callback=fn) → returns fn([...data...])
      ↓
Response cards rendered with timestamps
```

---

## 🔐 Admin Panel

| Field | Value |
|-------|-------|
| Username | `admin` |
| Password | `1234` |

Navigate to the **Admin** section at the bottom of the page to log in and view all contact form submissions.

---

## 🚀 Local Development

No build tools or dependencies required. Just open `index.html` directly in your browser:

```bash
# Clone the repo
git clone https://github.com/sam-hypee/portfolio-website.git

# Open in browser
cd portfolio-website
# Double-click index.html  OR use Live Server in VS Code
```

> **Note:** The contact form and admin panel require the Google Apps Script URL to be configured. See the setup instructions above.

---

## 📦 Deployment — GitHub Pages

```bash
# If deploying for the first time
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/sam-hypee/portfolio-website.git
git branch -M main
git push -u origin main
```

Then in your GitHub repo:
- Go to **Settings → Pages**
- Source: **Deploy from a branch**
- Branch: **main** → **/ (root)**
- Click **Save**

Site will be live at: `https://sam-hypee.github.io/portfolio-website`

---

## 👤 About the Developer

**Samprit Mandal**
B.Tech Computer Science & Engineering
SRM Institute of Science and Technology (2024 – 2028)
CGPA: **8.6 / 10**

| | |
|---|---|
| 📧 Email | sampritmandal771@gmail.com |
| 📞 Phone | +91 72289 00197 |
| 🐙 GitHub | [github.com/sam-hypee](https://github.com/sam-hypee) |
| 📍 Location | India |

### Skills
**Programming:** Java · JavaScript · SQL · HTML · CSS

**CS Fundamentals:** Data Structures & Algorithms · OOP · DBMS

**Web Development:** Frontend Development · Responsive Design · React · UI Development

**AI:** Generative AI Fundamentals · Prompt Engineering

**Tools:** Git · GitHub · VS Code · MySQL

### Languages
English · Hindi · Bengali

---

## 🏆 Achievements

- **MCM International Ideathon** — Cleared the college selection round and represented the institution. Collaborated with peers to build innovative solutions for real-world challenges.
- **Academic Excellence** — Maintaining 8.6 CGPA at SRM IST while building real-world projects.

---

## 📚 Relevant Coursework

- Data Structures & Algorithms
- Object-Oriented Programming
- Database Management Systems
- Software Engineering Fundamentals

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

*Built with HTML, CSS & JavaScript — no frameworks, no build tools, just clean vanilla code.*
