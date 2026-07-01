# Monika Mittal — Portfolio (React + Vite)

## 🚀 Setup & Run

```bash
# 1. Unzip and enter folder
cd monika-portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
# → Opens at http://localhost:5173

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

## 📁 Project Structure
```
src/
  components/
    Navbar.jsx / .css
    Hero.jsx / .css       ← Particle animation + typing effect
    About.jsx / .css      ← Journey timeline
    Skills.jsx / .css     ← Animated skill bars
    Certificates.jsx/.css ← PDF viewer modal
    Projects.jsx / .css
    Experience.jsx / .css
    Contact.jsx / .css    ← Working contact form
    Footer.jsx / .css
  data/
    portfolioData.js      ← All your data in one place
  App.jsx
  main.jsx
  index.css

public/
  certs/                  ← All 5 Internshala certificate PDFs
  resume.pdf              ← Your resume
  favicon.svg
```

## 🎨 Color Theme
- Background: #0a0a0f (deep dark)
- Accent: #e63946 (red/crimson)
- Font: Rajdhani (headings) + Fira Code (mono) + Inter (body)

## 🌐 Deploy to Netlify
1. Run `npm run build`
2. Drag the `dist/` folder to https://app.netlify.com/drop