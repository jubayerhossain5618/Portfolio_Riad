# Riad Rahman — Personal Portfolio

A modern, interactive personal portfolio website for **Riad Rahman** — Economics Honours graduate, Digital Marketer & Auditor, Sales & Marketing lead at [NU Study Hub](https://nustudyhub.com/), and Founder & CEO of [MCQ Arena](https://mcqarena00.com/) & [Dynamic IT Agency](https://dynamic-it-agency.vercel.app/).

Built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

---

## Key Features

- **Cosmic Violet & Light/Dark Theme**: Persistent Dark (`#11071F` cosmic violet) and Lavender Light (`#F6F2FF`) modes via an animated navbar toggle.
- **Interactive Hero Section**: Seamless cosmic-violet studio portrait with 3D spring hover tilt, looping typewriter name animation, direct **Send Email** (`mailto:`) action, and one-click **Download CV** (`Riad-Rahman-CV.pdf`).
- **3D Work Experience Deck & Credentials**:
  - Desktop **3D Perspective Coverflow Carousel** with angled side cards, drag/swipe navigation, auto-glide (pauses on hover), and official organization logos + live website / Facebook links.
  - Mobile natural-flow **3D swipe deck** for clean touch ergonomics with zero overlap.
  - Interactive **3D tilt cards** for **Education & Languages** and **National Achievements & Sports** (CNS Cup Table Tennis Champion & National High Jump Gold Medalist).
- **3D Orbital Skills Showcase**: 13 crisp custom SVG brand & domain logos (Microsoft Excel, Word, PowerPoint, Google Sheets, Meta Ads, Meta Business Suite, Canva, CapCut, XLOOKUP, PivotTables, Audit Ops, Client CRM, Economics) above a 3D revolving planetary ring system centered around the **`RR`** orb.
- **Featured Projects & Ventures**: High-contrast 2×2 editorial showcase with live site links, official logos, outcomes, and detail modals.
- **Contact, 3D Reference Card & Floating WhatsApp**: Direct email/phone contact, Facebook & LinkedIn links, 3D tilt Reference card (**Taslim Ahammad**), and a global floating **"Chat with me"** WhatsApp button.
- **Mobile-First Responsive Design**: Verified zero horizontal overflow on mobile viewports with a collapsible animated mobile drawer.

---

## Tech Stack

- **Framework**: React 18 + Vite 6
- **Styling**: Tailwind CSS 3 (class-based dark mode + custom 3D CSS keyframes)
- **Animations**: Framer Motion 11
- **Icons**: Lucide React + custom inline brand SVGs
- **Deployment**: Vercel (auto-deployed from GitHub `main`)

---

## Project Structure

```text
├── public/
│   ├── Riad-Rahman-CV.pdf        # Direct-download CV PDF
│   └── assets/                   # Portrait & official organization logos
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Sticky header, glowing brand pill, theme toggle & mobile drawer
│   │   ├── Hero.jsx              # Split hero, typing animation, CV download & 3D portrait
│   │   ├── WorkExperience.jsx    # Desktop 3D coverflow, mobile 3D swipe deck & 3D credentials
│   │   ├── SkillsOrbital.jsx     # 3D levitating logo grid & revolving planetary rings
│   │   ├── SkillLogo.jsx         # 13 custom vector brand & tool logos
│   │   ├── FeaturedProjects.jsx  # 2x2 editorial venture showcase & detail modal
│   │   ├── ContactSection.jsx    # Contact channels & 3D tilt Reference card
│   │   ├── SocialLinks.jsx       # LinkedIn, Facebook & Email links
│   │   ├── FloatingWhatsApp.jsx  # Floating "Chat with me" WhatsApp CTA
│   │   └── Tilt3DCard.jsx        # Reusable spring-physics 3D tilt + glare card
│   ├── data/
│   │   └── portfolioData.js      # Centralized profile, experience, skills, projects & links
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## Getting Started Locally

### Prerequisites
- Node.js 18+

### Install & Run
```bash
npm install
npm run dev
```

### Build for Production
```bash
npm run build
npm run preview
```

---

## Updating Content

All personal info, links, work roles, skills, featured projects, and reference details are centralized in [`src/data/portfolioData.js`](src/data/portfolioData.js).

- **CV PDF**: Replace `public/Riad-Rahman-CV.pdf` to update the downloadable resume.
- **Portrait & Logos**: Stored in `public/assets/`.

---

## Deployment

Connected directly to **Vercel** via GitHub:
1. Every push to the `main` branch automatically triggers a fresh `npm run build` and deploys the `dist/` output.
2. Custom domains can be attached anytime under **Vercel Project → Settings → Domains**.

---

## Contact

- **Email**: riadrahmanrm@gmail.com
- **Phone**: +880 1979-212118
- **WhatsApp**: +880 1518-646777
- **Location**: Dhaka & Gopalganj, Bangladesh
