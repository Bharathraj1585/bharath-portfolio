# Bharath's Portfolio

A modern, responsive portfolio website built with **React** and **Tailwind CSS**.

## Features

- 🌑 Dark glassmorphism UI
- ✨ Animated particle background
- 🎨 Gradient text with animated typewriter effect
- 📱 Fully mobile responsive
- 🔮 Glassmorphism navbar with smooth scrolling
- 💫 Scroll-triggered animations on all sections
- 🃏 Project cards with hover effects
- 📊 Animated skill progress bars
- 📬 Contact form with full validation
- 🚀 Fast Vite build

## Sections

1. **Hero** — Animated typewriter, gradient text, social buttons
2. **About** — Stats, info cards, floating avatar
3. **Skills** — Animated progress bars grouped by category
4. **Projects** — Cards with hover lift + glow effects
5. **Resume** — Timeline for education & experience
6. **Contact** — Validated contact form + contact info

## Getting Started

### Prerequisites

Install [Node.js](https://nodejs.org/) (v18 or higher recommended).

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Customization

Update your personal details in these files:

| File | What to update |
|------|---------------|
| `src/components/Hero.jsx` | Name, GitHub/LinkedIn URLs |
| `src/components/About.jsx` | Bio, location, stats |
| `src/components/Skills.jsx` | Skills and proficiency levels |
| `src/components/Projects.jsx` | Project details, GitHub links |
| `src/components/Resume.jsx` | Education, experience, certifications |
| `src/components/Contact.jsx` | Email, social links |
| `src/components/Footer.jsx` | Social links |

## Tech Stack

- **React 18** — UI framework
- **Tailwind CSS 3** — Utility-first styling
- **Vite 5** — Build tool
- **Canvas API** — Particle background
