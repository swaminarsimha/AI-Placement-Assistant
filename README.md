# 🎓 AI Placement Assistant

A premium, interactive AI-powered career platform and placement preparation workspace designed for software engineers, students, and job seekers.

![AI Placement Assistant Banner](https://img.shields.io/badge/Status-Complete-emerald) ![React](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-6-purple) ![TailwindCSS](https://img.shields.io/badge/Tailwind-v4-cyan)

---

## 🌟 Key Features

1. **📊 Executive Overview & Placement Readiness Dashboard**
   - Live Placement Readiness Gauge & dynamic readiness scoring (0–100%)
   - ATS resume score summary, active applications counter, and upcoming interview schedules
   - Actionable AI placement recommendations tailored to your profile

2. **🤖 AI Placement Copilot (Widget & Dynamic Q&A)**
   - Context-aware chatbot assistant assisting with interview prep, resume rewrites, and company queries
   - Quick prompts for resume optimization, salary negotiations, and technical prep

3. **🏢 AI Company Matcher & Cultural Fit**
   - Match algorithm calculating percentage compatibility across Tech Stack, Culture, and Growth
   - Detailed breakdown of tier-1 tech companies (Google, Microsoft, Amazon, Uber, Atlassian, Stripe)
   - Deep-dive Modal with interview rounds, compensation insights, and recent interview questions

4. **📄 Resume Analyzer & ATS Score Optimizer**
   - Dynamic ATS file parser supporting PDF/DOCX uploads with instant score computation
   - Detailed analysis of Keyword Coverage, Formatting & Structure, and Impact Metrics
   - Live Resume Rewriter with target-role tailoring (SDE-1, SDE-2, Fullstack, AI Engineer)

5. **🎯 Interactive Aptitude & Technical Practice Tests**
   - Practice modules covering Quantitative Aptitude, Logical Reasoning, Verbal Ability, and Technical CS (Data Structures, System Design)
   - Live timed quiz modal with real-time scoring, instant explanations, and performance badges

6. **🗺️ Skill Gap & Learning Roadmap**
   - Interactive skill mastery trees & visual progress metrics across Core CS, System Design, and Modern Web Tech
   - Recommended learning paths with estimated hours and direct links to practice modules

7. **💼 Kanban Job Hunt Tracker**
   - Full drag-and-drop / stage-based application pipeline (Wishlist, Applied, Assessment, Interviewing, Offered, Rejected)
   - Dynamic "Add New Application" modal with salary, role, and location tracking
   - State persisted seamlessly in browser `localStorage`

8. **🎤 AI Mock Interview Practice Hub**
   - Dynamic interview simulator with audio/visual feedback, technical coding prompts, and behavioral STAR framework questions
   - Real-time scoring on technical accuracy, clarity, and confidence

9. **⚙️ Complete Profile & Admin Settings**
   - Profile management (Skills, Experience, Target Salary, Target Companies)
   - Administrator control center for viewing candidate status, batch statistics, and bulk resume exports

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm or yarn

### Installation & Running Locally

1. **Clone or Extract Project Files:**
   ```bash
   cd ai-placement-assistant
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start Development Server:**
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173` to experience the app live!

4. **Build for Production:**
   ```bash
   npm run build
   ```
   The production-ready static bundle will be created in the `dist/` directory.

---

## 🛠️ Technology Stack

- **Frontend Framework:** React 18 (Vite 6)
- **Styling & Design:** Tailwind CSS v4, Glassmorphism, CSS Custom Gradients
- **UI Components & Icons:** Lucide React icons, Custom Modals, Animated Gauge
- **Visual Analytics:** Recharts
- **Animations:** Framer Motion
- **Persistence:** LocalStorage sync with standard fallback data

---

## 📂 Project Architecture

```
ai-placement-assistant/
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite build configuration
├── src/
│   ├── main.jsx                # React app mounting point
│   ├── App.jsx                 # Main state, tab router, modal manager & persistence
│   ├── index.css               # Global glassmorphism styles & custom scrollbars
│   ├── components/             # Reusable UI components
│   │   ├── Header.jsx          # App header with readiness score & actions
│   │   ├── Sidebar.jsx         # Navigation sidebar with active state highlights
│   │   ├── AIAssistantWidget.jsx # Floating AI chatbot drawer
│   │   ├── QuizModal.jsx       # Interactive test quiz modal
│   │   ├── ResumeUploadModal.jsx # Resume drag & drop analyzer modal
│   │   ├── CompanyLogo.jsx     # Tech company logos
│   │   └── TreeBackground.jsx  # Glowing canvas node network background
│   ├── views/                  # View screens (Tabs)
│   │   ├── Overview.jsx        # Main dashboard & analytics
│   │   ├── CompanyMatcher.jsx  # AI Company suitability matcher
│   │   ├── ResumeAnalyzer.jsx  # ATS resume optimization
│   │   ├── SkillGapRoadmap.jsx # Visual skill tree roadmap
│   │   ├── AptitudeTests.jsx   # Practice tests & quiz triggers
│   │   ├── JobHunt.jsx         # Kanban application tracker
│   │   ├── InterviewPrep.jsx   # AI Mock interview prep center
│   │   ├── ProfileSettings.jsx # User profile management
│   │   └── Administration.jsx  # Batch & admin analytics
│   └── data/
│       └── mockData.js         # Standard datasets & mock data
```

---

## 📄 License

This project is open-source and free to use for education, job placement practice, and personal portfolio showcases.
