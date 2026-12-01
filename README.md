<div align="center">

# Athul Titus — Developer Portfolio

**Interactive 3D developer portfolio showcasing AI systems, full-stack platforms, data science, and quantum computing projects.**

[![Live Site](https://img.shields.io/badge/Live_Site-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://portfolio-pi-snowy-54.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-3D-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[Live Demo](https://portfolio-pi-snowy-54.vercel.app/) · [GitHub](https://github.com/Athul-Titus) · [LinkedIn](https://www.linkedin.com/in/athultitus/) · [Email](mailto:athultitus2027@gmail.com)

</div>

---

## ✨ Highlights & Features

- **Interactive 3D & Scroll-Driven Visuals:** Volumetric 3D avatar and 240-frame sequence (`public/3d_frames`) paired with Three.js / React Three Fiber elements.
- **3D Tilt Browser Mockups & Screenshot Galleries:** Featured projects render inside interactive `Tilt3D` browser frames with multi-screenshot carousels, hover controls, and dot navigation.
- **Smooth Motion & Navigation:** Powered by **Lenis** smooth scrolling, **GSAP**, and **Framer Motion** reveal transitions.
- **Direct Contact Integration:** Built-in contact section powered by **EmailJS** plus downloadable resume (`public/resume_Athul_09.pdf`).
- **Responsive Design:** Tailored dark/light section contrast across desktop, tablet, and mobile viewports.

---

## 🚀 Featured Projects

| Project | Overview | Stack | Links |
| :--- | :--- | :--- | :--- |
| **Talent Search (Cymonic)** | AI-powered talent discovery platform with intelligent candidate matching, credibility flags, and a recruiter analytics dashboard. | `React` `Node.js` `AI` `Vercel` | [Live](https://talent-search-eight.vercel.app) · [Code](https://github.com/Athul-Titus/Talent-Search) |
| **PlacePilot** | Personal placement & job application OS for On-Campus and Off-Campus drives with quick add, duplicate detection, and calendar tracking. | `React` `TypeScript` `Tailwind` `Supabase` | [Live](https://placepilot-ashen.vercel.app) · [Code](https://github.com/Athul-Titus/PlacePilot) |
| **RoomMate OS** | Shared-rental and flatmate matching platform featuring lifestyle compatibility scoring, double opt-in WebSocket chat, and verified listings. | `Python` `WebSockets` `Full Stack` | [Code](https://github.com/Athul-Titus/RoomMate-OS) |
| **OnboardOS** | Autonomous multi-agent employee onboarding orchestrator with PII redaction, GitHub-verified skill mapping, hybrid RAG guides, and HITL approvals. | `Python` `Multi-Agent AI` `Hybrid RAG` | [Live](https://onboard-two-khaki.vercel.app) · [Code](https://github.com/Athul-Titus/Onboard) |
| **WorldCup Predictor** | ML-powered FIFA World Cup 2026 match simulator using historical match data, ELO ratings, and team statistics in a Streamlit dashboard. | `Python` `scikit-learn` `Streamlit` | [Live](https://worldcup-predictor-athul.streamlit.app/) · [Code](https://github.com/Athul-Titus/WorldCup_Predictor) |

### Preview Gallery

<p align="center">
  <img src="public/projects/cymonic.jpg" alt="Cymonic Recruiter Dashboard" width="48%" />
  <img src="public/projects/placepilot-dashboard.png" alt="PlacePilot Dashboard" width="48%" />
</p>
<p align="center">
  <img src="public/projects/roommate-dashboard.png" alt="RoomMate OS Dashboard" width="48%" />
  <img src="public/projects/onboard-1.png" alt="OnboardOS Pipeline" width="48%" />
</p>

### More Projects
- **[LLM-EduAttackGraph](https://github.com/Athul-Titus/EduAttackGraph)** — Research-grounded security vulnerability analysis platform for educational web apps (`Python`, `FastAPI`, `React`, `LLM`).
- **[QSafe (BB84 QKD)](https://github.com/Athul-Titus/bb84_new)** — End-to-end BB84 Quantum Key Distribution simulator with Cascade error reconciliation (`Qiskit`, `Flask`, `React`, `TypeScript`).
- **[Green-Coin](https://github.com/Athul-Titus/Green-Coin)** — Blockchain-based eco-rewards application (`TypeScript`, `Web3`, `Next.js`).
- **[Fixmate Web](https://github.com/Athul-Titus/Fixmate-Web)** & **[Fixmate App](https://github.com/Athul-Titus/Fixmate-App)** — Full-stack home repair booking platform (`React`, `Node.js`, `Flutter`).
- **[Microplastic Detection](https://github.com/Athul-Titus/microplastic_project)** · **[DBMS Project](https://github.com/Athul-Titus/DBMS_project)** · **[Vajra 2.0](https://github.com/Athul-Titus/Vajra2.0)**

---

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite 8, React Router, Tailwind CSS
- **3D & Animation:** Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP, Framer Motion, Lenis
- **Services & Deployment:** EmailJS, Vercel

---

## 📁 Project Structure

```text
portfolio_Athul/
├── public/
│   ├── 3d_frames/          # 240-frame scroll-driven avatar sequence
│   ├── projects/           # Project screenshots for browser mockups
│   └── resume_Athul_09.pdf # Downloadable resume
├── src/
│   ├── components/         # Hero, About, Skills, Projects, Contact, 3D canvases
│   ├── constants/index.js  # Projects, skills, education, and social links
│   ├── hooks/              # Custom animation hooks
│   └── styles/index.css    # Global & component styling
├── index.html
├── package.json
└── vercel.json
```

---

## 💻 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/Athul-Titus/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |

---

<div align="center">
  Built by <a href="https://github.com/Athul-Titus">Athul Titus</a> · B.Tech CSE (Data Science), KTU (2023–2027)
</div>
