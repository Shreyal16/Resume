# Personal Portfolio & Resume Website

A dark-editorial personal portfolio and resume website built with **Next.js (App Router, JavaScript)**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **React Icons**.

## Quick Customization Guide

All website content lives in a single central configuration file:

```text
src/data/portfolio.js
```

### 1. Personal Details & Links
Open `src/data/portfolio.js` and update `portfolioData.personal`:
- `name`, `firstName`, `monogram`, `tagline`, `location`, `email`
- `social.github`, `social.linkedin`, `social.x` (buttons are automatically hidden when empty)
- `availability` (`show` and `text`)
- `profileImage` (optional path inside `public/images/profile/`; leave `""` to show the architectural monogram frame)

### 2. Resume PDF
Place your resume PDF at:
```text
public/resume.pdf
```
The **Download Resume** buttons in the Navbar and Hero automatically detect `public/resume.pdf`. If the file is not present yet, clicking the button opens a helpful setup guide instead of a broken 404 link.

### 3. Adding or Editing Projects
Add an object to `portfolioData.projects` in `src/data/portfolio.js`:
```js
{
  slug: "my-project",
  title: "Project Title",
  subtitle: "Short Subtitle",
  description: "Concise project overview.",
  category: "Web Development", // "Web Development" | "AI / Machine Learning" | "Data Science" | "Other"
  secondaryCategories: [],
  domainLabel: "Full-Stack Web Development",
  technologies: ["React", "Next.js", "MongoDB"],
  image: "/images/projects/my-project.png", // Leave "" for built-in fallback preview
  liveUrl: "https://...", // Leave "" to hide button
  githubUrl: "https://github.com/...", // Leave "" to hide button
  status: "Completed", // "Completed" | "In Progress" | "Concept"
  featured: true,
  features: ["Feature 1", "Feature 2"],
  architectureNotes: "Optional architecture notes shown in the detail modal."
}
```
Place project screenshots inside `public/images/projects/`.

### 4. Adding or Editing Skills
Add or modify entries in `portfolioData.skills.items` in `src/data/portfolio.js`. If you add a new `iconKey`, register its logo in `src/components/SkillLogo.jsx`.

### 5. Education, Experience & Certifications
Update `portfolioData.timeline.education`, `portfolioData.timeline.experience`, and `portfolioData.certifications.items` in `src/data/portfolio.js`.

## Development & Build

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm start
```
