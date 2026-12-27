/**
 * ============================================================================
 * CENTRAL PORTFOLIO CONFIGURATION
 * ============================================================================
 * Edit this file to customize every section of your portfolio website.
 * Components read directly from this file—you do not need to edit JSX files
 * to update your name, bio, skills, projects, education, or links.
 *
 * HOW TO ADD A NEW PROJECT:
 *   Add a new object to `portfolioData.projects` with:
 *   - slug: unique URL-friendly string (e.g., "my-new-project")
 *   - title, subtitle, description, category, status, technologies, features
 *   - image: path inside `public/` (e.g., "/images/projects/my-project.png")
 *     Leave `image: ""` to display the built-in project-specific preview.
 *   - liveUrl / githubUrl: leave "" to hide the button until ready.
 *
 * HOW TO ADD A NEW SKILL:
 *   Add an entry to `portfolioData.skills.items` with `name`, `category`
 *   (matching one of `skills.categories`), `iconKey`, and optional `level`
 *   ("Experienced" | "Familiar" | "Learning").
 * ============================================================================
 */

export const portfolioData = {
  // --------------------------------------------------------------------------
  // 1. PERSONAL IDENTITY & METADATA
  // --------------------------------------------------------------------------
  personal: {
    name: "Shreyal Jain",
    firstName: "Shreyal",
    monogram: "SJ", // 2-letter monogram shown in the navbar, hero frame, and footer
    role: "Computer Science Engineering Student",
    tagline: "Aspiring Software Developer & AI/ML Builder",
    location: "[Your City, Country]",
    email: "shreyal.jain0910@gmail.com",
    // Optional profile photo path inside `public/` (e.g., "/images/profile/avatar.jpg").
    // Leave empty ("") to render the editorial monogram & focus frame in the Hero.
    profileImage: "/images/profile/selfimage.jpg",
    // Path to your resume PDF inside `public/`. Place your file at `public/resume.pdf`.
    resumePath: "/resume.pdf",
    availability: {
      show: true,
      text: "Open to Internships & Collaborations",
    },
    social: {
      github: "https://github.com/Shreyal16", // e.g., "https://github.com/yourusername"
      linkedin: "https://www.linkedin.com/in/shreyal-jain-00916442b/", // e.g., "https://linkedin.com/in/yourusername"
      x: "", // Optional: "https://x.com/yourusername"
    },
  },

  seo: {
    title: "[Your Full Name] — CS Engineering Student & Software Developer",
    description:
      "Personal portfolio of [Your Full Name], a Computer Science Engineering student building full-stack web applications, machine learning systems, and AI-powered tools.",
    siteUrl: "https://example.com",
  },

  // --------------------------------------------------------------------------
  // 2. NAVIGATION
  // --------------------------------------------------------------------------
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  // --------------------------------------------------------------------------
  // 3. HERO SECTION
  // --------------------------------------------------------------------------
  hero: {
    eyebrow: "Computer Science Engineering Student",
    headline: "Building Real-World working Applications through",
    headlineAccent: "code, data & creativity.",
    description:
      "I design and engineer full-stack web applications, machine learning pipelines, and practical AI systems—turning complex technical problems into clean, human-centered software.",
    primaryCta: {
      label: "Explore My Work",
      href: "#projects",
    },
    secondaryCta: {
      label: "Download Resume",
    },
    // Displayed in the architectural editorial frame on the right when no profileImage is set
    editorialFrame: {
      label: "Current Focus",
      focusAreas: [
        { title: "Machine Learning & CV", detail: "Scikit-learn, Python, Vision" },
        { title: "Generative AI & RAG", detail: "LLMs, Retrieval Pipelines" },
        { title: "Full-Stack Engineering", detail: "Next.js, React, Node.js" },
      ],
      degreeBadge: "B.Tech CSE",
    },
  },

  // --------------------------------------------------------------------------
  // 4. ABOUT SECTION
  // --------------------------------------------------------------------------
  about: {
    eyebrow: "01 / About",
    heading: "Engineering with curiosity, clarity, and purpose.",
    paragraphs: [
      "I am a Computer Science and Engineering undergraduate passionate about building software that is both technically sound and genuinely useful. My work sits at the intersection of modern web development, data science, and applied artificial intelligence.",
      "When approaching a new problem, I focus on understanding the fundamentals first—breaking down ambiguous requirements into clean architectures, testable components, and measurable outcomes.",
      "Right now, I am exploring Retrieval-Augmented Generation (RAG) architectures, full-stack Next.js patterns, and real-world machine learning systems while preparing for software engineering and AI/ML opportunities.",
    ],
    pillars: [
      {
        title: "Practical Software",
        description: "Building end-to-end applications that solve real, everyday workflows rather than isolated demos.",
      },
      {
        title: "Applied AI & Data",
        description: "Exploring how machine learning, computer vision, and LLMs can augment human decision-making.",
      },
      {
        title: "Continuous Learning",
        description: "Strengthening core CS fundamentals, modern frameworks, tooling, and system design.",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 5. TECHNICAL SKILLS & INTERACTIVE LOGO CAROUSEL
  // --------------------------------------------------------------------------
  skills: {
    eyebrow: "02 / Technical Stack",
    heading: "Tools & technologies I build with.",
    subheading:
      "An evolving toolkit across full-stack development, data science, and generative AI. Filter by domain or pause the carousel to inspect any technology.",
    categories: [
      "All",
      "Programming Languages",
      "Frontend Development",
      "Backend Development",
      "Databases",
      "Data Science & Machine Learning",
      "AI & Generative AI",
      "Developer Tools",
    ],
    items: [
      // Programming Languages
      { name: "Python", category: "Programming Languages", iconKey: "python", level: "Experienced" },
      { name: "JavaScript", category: "Programming Languages", iconKey: "javascript", level: "Experienced" },
      { name: "HTML", category: "Programming Languages", iconKey: "html5", level: "Experienced" },
      { name: "CSS", category: "Programming Languages", iconKey: "css3", level: "Experienced" },

      // Frontend Development
      { name: "React", category: "Frontend Development", iconKey: "react", level: "Experienced" },
      { name: "Next.js", category: "Frontend Development", iconKey: "nextjs", level: "Experienced" },
      { name: "Tailwind CSS", category: "Frontend Development", iconKey: "tailwindcss", level: "Experienced" },

      // Backend Development
      { name: "Node.js", category: "Backend Development", iconKey: "nodejs", level: "Experienced" },
      { name: "Express.js", category: "Backend Development", iconKey: "express", level: "Experienced" },
      { name: "Django", category: "Backend Development", iconKey: "django", level: "Experienced" },
      { name: "REST APIs", category: "Backend Development", iconKey: "restapi", level: "Experienced" },

      // Databases
      { name: "MongoDB", category: "Databases", iconKey: "mongodb", level: "Experienced" },
      { name: "AWS", category: "Databases", iconKey: "aws", level: "Experienced" },

      // Data Science & Machine Learning
      { name: "NumPy", category: "Data Science & Machine Learning", iconKey: "numpy", level: "Experienced" },
      { name: "Pandas", category: "Data Science & Machine Learning", iconKey: "pandas", level: "Experienced" },
      { name: "Matplotlib", category: "Data Science & Machine Learning", iconKey: "matplotlib", level: "Experienced" },
      { name: "Seaborn", category: "Data Science & Machine Learning", iconKey: "seaborn", level: "Experienced" },
      { name: "Scikit-learn", category: "Data Science & Machine Learning", iconKey: "scikitlearn", level: "Experienced" },
      { name: "Machine Learning", category: "Data Science & Machine Learning", iconKey: "ml", level: "Experienced" },

      // AI & Generative AI
      { name: "Generative AI", category: "AI & Generative AI", iconKey: "genai", level: "Learning" },
      { name: "Retrieval-Augmented Generation (RAG)", category: "AI & Generative AI", iconKey: "rag", level: "Learning" },
      { name: "Large Language Models", category: "AI & Generative AI", iconKey: "llm", level: "Learning" },

      // Developer Tools
      { name: "Git", category: "Developer Tools", iconKey: "git", level: "Experienced" },
      { name: "GitHub", category: "Developer Tools", iconKey: "github", level: "Experienced" },
      { name: "VS Code", category: "Developer Tools", iconKey: "vscode", level: "Experienced" },
      { name: "Docker", category: "Developer Tools", iconKey: "docker", level: "Learning" },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. FEATURED PROJECTS
  // --------------------------------------------------------------------------
  projectsSection: {
    eyebrow: "03 / Selected Work",
    heading: "Featured Projects",
    subheading:
      "A curated selection of software, machine learning, and hardware-integrated projects. Click any project to inspect its architecture and key features.",
    filters: [
      "All",
      "Web Development",
      "AI / Machine Learning",
      "Data Science",
      "Other",
    ],
  },

  projects: [
    {
      slug: "3d-print-failure-detection",
      title: "3D Print Failure Detection System",
      subtitle: "Computer Vision & Real-Time Print Monitoring",
      description:
        "An automated camera-based monitoring system designed to detect common 3D printing defects—such as spaghetti extrusion, layer shifting, and warping—in real time to prevent wasted filament and failed prints.",
      category: "AI / Machine Learning",
      secondaryCategories: ["Data Science"],
      domainLabel: "Computer Vision / Machine Learning",
      technologies: ["Python", "Computer Vision", "Machine Learning", "NumPy", "Scikit-learn"],
      // Add your screenshot to `public/images/projects/3d-print-failure.png` and set `image` below:
      image: "public/images/projects/3d-print-failure.png",
      liveUrl: "", // Add your live demo URL here when deployed
      githubUrl: "", // Add your GitHub repository URL here
      status: "In Progress", // "Completed" | "In Progress" | "Concept"
      featured: true,
      accentTheme: "violet",
      features: [
        "Continuous frame capture and preprocessing pipeline for print-bed monitoring",
        "Visual anomaly classification for extrusion and layer-adhesion defects",
        "Configurable alert threshold to flag print failures early",
        "Lightweight inference design aimed at edge/local hardware deployment",
      ],
      architectureNotes:
        "Designed around a modular vision pipeline separating frame ingestion, feature extraction, and failure classification so models can be iteratively retrained on custom print datasets.",
    },
    {
      slug: "AgriSmart - Smart Agriculture Monitoring System",
      title: "AgriSmart - Smart Agriculture Monitoring System",
      subtitle: "AI powered Agriculture Recommendation System",
      description:
        "An AI-powered agriculture recommendation system that provides farmers with real-time insights and recommendations for optimizing crop yield, soil health, and resource management.",
      category: "AI / Machine Learning, AWS",
      secondaryCategories: [],
      domainLabel: "AI / Machine Learning",
      technologies: ["AWS", "scikit-learn", "ai-agent", "React", "Next.js", "Tailwind CSS", "Node.js", "MongoDB"],
      // Add your screenshot to `public/images/projects/recipe-planner.png` and set `image` below:
      image: "public/images/projects/AgriSmart.png",
      liveUrl: "https://sevo1yw52m.execute-api.ap-south-1.amazonaws.com/", // Add your live demo URL here when deployed
      githubUrl: "https://github.com/praveengupta014/AgriSmart", // Add your GitHub repository URL here
      status: "In Progress", // "Completed" | "In Progress" | "Concept"
      featured: true,
      accentTheme: "cyan",
      features: [
        "Structured recipe library with tags, prep time, and ingredient scaling",
        "Interactive weekly meal calendar for breakfast, lunch, and dinner planning",
        "Responsive layout designed for both desktop planning and kitchen mobile use",
      ],
      architectureNotes:
        "Built with a component-driven frontend and RESTful backend data model separating recipes, meal slots, and normalized ingredient items.",
    },    
    {
      slug: "recipe-organizer-meal-planner",
      title: "Recipe Organizer & Smart Meal Planning Platform",
      subtitle: "Full-Stack Web Application",
      description:
        "A full-stack web platform for organizing personal recipes, building weekly meal plans, and generating structured ingredient checklists with a clean, distraction-free interface.",
      category: "Web Development",
      secondaryCategories: [],
      domainLabel: "Full-Stack Web Development",
      technologies: ["React", "Next.js", "Tailwind CSS", "Node.js", "MongoDB"],
      // Add your screenshot to `public/images/projects/recipe-planner.png` and set `image` below:
      image: "public/images/projects/recipe-planner.png",
      liveUrl: "https://recipeorganizer-hflm.vercel.app/", // Add your live demo URL here when deployed
      githubUrl: "https://github.com/Shreyal16/recipe_organizer", // Add your GitHub repository URL here
      status: "In Progress", // "Completed" | "In Progress" | "Concept"
      featured: true,
      accentTheme: "cyan",
      features: [
        "Structured recipe library with tags, prep time, and ingredient scaling",
        "Interactive weekly meal calendar for breakfast, lunch, and dinner planning",
        "Responsive layout designed for both desktop planning and kitchen mobile use",
      ],
      architectureNotes:
        "Built with a component-driven frontend and RESTful backend data model separating recipes, meal slots, and normalized ingredient items.",
    },

    // {
    //   slug: "enterprise-ai-knowledge-assistant",
    //   title: "Enterprise AI Knowledge Assistant",
    //   subtitle: "Retrieval-Augmented Generation (RAG) System",
    //   description:
    //     "A RAG-powered assistant engineered to index internal technical documentation and answer complex queries with grounded, context-aware responses and source traceability.",
    //   category: "AI / Machine Learning",
    //   secondaryCategories: ["Web Development"],
    //   domainLabel: "AI / Generative AI",
    //   technologies: ["Python", "RAG", "Large Language Models", "Generative AI", "REST APIs"],
    //   // Add your screenshot to `public/images/projects/enterprise-ai-assistant.png` and set `image` below:
    //   image: "",
    //   liveUrl: "", // Add your live demo URL here when deployed
    //   githubUrl: "", // Add your GitHub repository URL here
    //   status: "Concept", // "Completed" | "In Progress" | "Concept"
    //   featured: true,
    //   accentTheme: "violet",
    //   features: [
    //     "Document chunking and semantic retrieval pipeline for internal knowledge bases",
    //     "Grounded response generation designed to minimize hallucination",
    //     "Source citation tracking so users can verify answers against original docs",
    //     "Modular prompt and retriever configuration for domain adaptation",
    //   ],
    //   architectureNotes:
    //     "Structured as a two-stage retrieve-and-synthesize architecture decoupling document ingestion/indexing from the conversational query interface.",
    // },
    // {
    //   slug: "smart-solar-panel-cleaning-robot",
    //   title: "Smart Solar Panel Cleaning Robot",
    //   subtitle: "IoT & Embedded Robotics System",
    //   description:
    //     "An automated rooftop solar panel cleaning prototype combining embedded control logic and environmental sensors to maintain photovoltaic efficiency with minimal manual intervention.",
    //   category: "Other",
    //   secondaryCategories: [],
    //   domainLabel: "IoT / Robotics",
    //   technologies: ["Embedded Systems", "Sensors", "Automation", "Hardware Control"],
    //   // Add your screenshot to `public/images/projects/solar-cleaning-robot.png` and set `image` below:
    //   image: "",
    //   liveUrl: "", // Add your live demo URL here when deployed
    //   githubUrl: "", // Add your GitHub repository URL here
    //   status: "In Progress", // "Completed" | "In Progress" | "Concept"
    //   featured: false,
    //   accentTheme: "cyan",
    //   features: [
    //     "Sensor-guided edge detection to keep the unit safely aligned on panel arrays",
    //     "Automated cleaning cycle scheduling and motor control logic",
    //     "Water-efficient / dry-brush mechanism tailored for rooftop maintenance",
    //     "Modular hardware assembly for straightforward servicing and testing",
    //   ],
    //   architectureNotes:
    //     "Integrates microcontroller-based motor actuation with boundary sensors to coordinate autonomous traversal across inclined solar surfaces.",
    // },
  ],

  // --------------------------------------------------------------------------
  // 7. EDUCATION & EXPERIENCE TIMELINE
  // --------------------------------------------------------------------------
  timeline: {
    eyebrow: "04 / Journey",
    heading: "Education & Experience",
    subheading:
      "Academic foundation in Computer Science and hands-on engineering through self-directed software and AI projects.",
    education: [
      {
        degree: "B.Tech in Computer Science and Engineering",
        institution: "[Your College / University Name]",
        period: "[2022 – 2026]", // Update with your actual academic years
        location: "[City, State]",
        status: "Pursuing",
        description:
          "Focusing on core computer science theory, software engineering, data structures, algorithms, database management, and applied machine learning.",
        coursework: [
          "Data Structures & Algorithms",
          "Object-Oriented Programming",
          "Database Management Systems",
          "Operating Systems",
          "Computer Networks",
          "Machine Learning & Data Science",
        ],
      },
    ],
    // Add internships, work experience, or leadership roles here as you gain them.
    // Example:
    // {
    //   role: "Software Engineering Intern",
    //   organization: "Company Name",
    //   period: "May 2025 – Jul 2025",
    //   description: "Built ...",
    //   highlights: ["..."],
    // }
    experience: [],
  },

  // --------------------------------------------------------------------------
  // 8. ACHIEVEMENTS & CERTIFICATIONS
  // --------------------------------------------------------------------------
  certifications: {
    eyebrow: "05 / Credentials",
    heading: "Certifications & Achievements",
    subheading:
      "Verified coursework, technical certifications, and milestones along my engineering journey.",
    items: [
      {
        title: "Python for Data Science",
        issuer: "NPTEL",
        date: "[Month Year]", // Update with your completion date
        type: "Certification",
        credentialId: "", // Optional: add your NPTEL certificate ID
        credentialUrl: "", // Optional: add your verification link
        description:
          "Completed structured coursework covering Python fundamentals for data analysis, NumPy, Pandas, data visualization, and introductory predictive modeling.",
        skills: ["Python", "NumPy", "Pandas", "Data Science"],
      },
      // Add more certifications, hackathons, or academic achievements below:
    ],
  },

  // --------------------------------------------------------------------------
  // 9. CONTACT & FOOTER
  // --------------------------------------------------------------------------
  contact: {
    eyebrow: "06 / Contact",
    heading: "Let's build something meaningful together.",
    description:
      "Whether you're a recruiter, engineering team, or fellow developer interested in collaborating on web software, machine learning, or AI projects—my inbox is always open.",
    ctaLabel: "Send an Email",
    copyLabel: "Copy Email",
  },

  footer: {
    note: "Designed & built with Next.js, Tailwind CSS, and Framer Motion.",
  },
};
