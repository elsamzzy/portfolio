# Samuel Okhawe | Senior Software Engineer Portfolio

A modern, high-performance, and visually immersive portfolio built to showcase 7+ years of expertise in building scalable web and mobile applications.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## ✨ Key Features

- **🚀 Interactive Background:** Dynamic "Syntax Rain" and cursor-linked radial glow for a sophisticated developer aesthetic.
- **⚡ High Performance:** Built with **React 19**, **Vite**, and **Tailwind CSS v4** for near-instant load times.
- **🎨 Smooth Animations:** Advanced scroll-triggered reveals and staggered entrance effects powered by **Framer Motion**.
- **📱 Fully Responsive:** Optimized for all screen sizes, from mobile devices to ultra-wide monitors.
- **🛠 Data-Driven:** Easily customizable content managed through a single configuration file (`src/data.ts`).
- **📦 GitHub Pages Ready:** Pre-configured deployment pipeline for effortless hosting.

## 🛠 Tech Stack

- **Frontend:** React 19, TypeScript
- **Styling:** Tailwind CSS v4 (using the new `@tailwindcss/vite` plugin)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Build Tool:** Vite

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/elsamzzy/portfolio.git
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

### 📦 Deployment

This project is configured for **GitHub Pages**. To deploy your own version:

1. Update the `homepage` field in `package.json` to your GitHub Pages URL (optional, defaults to `.`).
2. Run the deployment script:
   ```bash
   npm run deploy
   ```

## ⚙️ Customization

To update the portfolio content (Experience, Projects, Skills, etc.), simply modify the `src/data.ts` file.

```typescript
// src/data.ts
export const portfolioData = {
  name: "Samuel Okhawe",
  title: "Senior Software Engineer",
  // ... update other fields here
};
```

To update your resume link, change the `resume` field in `src/data.ts` to your latest Google Drive or cloud storage link.

## 📄 License

This project is open-source. Feel free to use it as a template for your own portfolio!