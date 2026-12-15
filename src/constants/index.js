const navLinks = [
  {
    index: "01",
    name: "Work",
    link: "#work",
  },
  {
    index: "02",
    name: "Approach",
    link: "#approach",
  },
  {
    index: "03",
    name: "Experience",
    link: "#experience",
  },
  {
    index: "04",
    name: "Stack",
    link: "#skills",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 1, suffix: "+", label: "Years of Experience", code: "EXP" },
  { value: 10, suffix: "+", label: "Completed Projects", code: "PRJ" },
  { value: 60, suffix: "FPS", label: "websiteGL & Motion Target", code: "GPU" },
  { value: 100, suffix: "%", label: "Craft & Detail Focus", code: "QLT" },
];

const projects = [
  {
    id: "hoobank",
    index: "01",
    category: "Fintech Interface",
    year: "2024 - 2025",
    title: "Project HooBank",
    description:
      "A modern next-generation banking landing experience engineered with React, SASS UI architecture, and Tailwind CSS for ultra-fast responsiveness and sharp visual hierarchy.",
    tags: ["React", "Tailwind CSS", "SASS UI", "Responsive"],
    image: "/projects/hoobank.png",
    liveUrl: "https://project-hoobook.vercel.app/",
    featured: true,
  },
  {
    id: "moviemania",
    index: "02",
    category: "Entertainment App",
    year: "2024",
    title: "MovieMania",
    description:
      "A dynamic cinema discovery platform built with React and the TMDB API, featuring instant search, curated trending feeds, and rich film detail views.",
    tags: ["React", "TailwindCss" , "TMDB API", "REST", "Dynamic UI"],
    image: "/projects/moviemania-App2.png",
    liveUrl: "https://moviemania-swart.vercel.app/",
    featured: false,
  },
  {
    id: "recipe-landing",
    index: "03",
    category: "Editorial website",
    year: "2024",
    title: "Recipe Landing Page",
    description:
      "An editorial culinary showcase built from the ground up with clean front-end semantics, expressive imagery framing, and responsive rhythm across viewports.",
    tags: ["HTML5", "Modern CSS", "Front-End", "UI Craft"],
    image: "/projects/recipe-landing-page.png",
    liveUrl: "https://rajuprabhu-r.github.io/Recipe-Landing-page/",
    featured: false,
  },
  {
    id: "meditation-landing",
    index: "04",
    category: "Editorial website",
    year: "2024",
    title: "Meditation Landing Page",
    description:
      "An editorial culinary showcase built from the ground up with clean front-end semantics, expressive imagery framing, and responsive rhythm across viewports.",
    tags: ["HTML5", "Modern CSS", "Front-End", "UI Craft"],
    image: "/projects/meditation-landing-page.png",
    liveUrl: "https://rajuprabhu-r.github.io/Recipe-Landing-page/",
    featured: false,
  },
  {
    id: "ozora-zylife",
    index: "05",
    category: "Editorial website",
    year: "2026",
    title: "Ozora Zylife Clone website",
    description:
      "An editorial culinary showcase built from the ground up with clean front-end semantics, expressive imagery framing, and responsive rhythm across viewports.",
    tags: ["HTML5", "Modern CSS", "Front-End", "UI Craft"],
    image: "/projects/ozora-zylife.png",
    liveUrl: "https://ozora-zylife-clone-j4yy.vercel.app/",
    featured: false,
  },
  {
    id: "malaysia-recipe-landing",
    index: "06",
    category: "Editorial website",
    year: "2026",
    title: "Malaysia Recipe Landing Page",
    description:
      "An editorial culinary showcase built from the ground up with clean front-end semantics, expressive imagery framing, and responsive rhythm across viewports.",
    tags: ["HTML5", "Modern CSS", "Front-End", "UI Craft"],
    image: "/projects/malaysia-website.png",
    liveUrl: "https://malaysia-recipe-web-1.vercel.app/",
    featured: false,
  },
  {
    id: "gaming-landing",
    index: "07",
    category: "Editorial website",
    year: "2026",
    title: "Gaming Site Like Awwwards",
    description:
      "An editorial culinary showcase built from the ground up with clean front-end semantics, expressive imagery framing, and responsive rhythm across viewports.",
    tags: ["HTML5", "Modern CSS", "Front-End", "UI Craft"],
    image: "/projects/gaming-landing-awwwards.png",
    liveUrl: "https://awwward-style-landing.vercel.app/",
    featured: false,
  },
  {
    id: "hotel-landing",
    index: "08",
    category: "Editorial website",
    year: "2026",
    title: "Hotel landing Page Like Awwwards",
    description:
      "An editorial culinary showcase built from the ground up with clean front-end semantics, expressive imagery framing, and responsive rhythm across viewports.",
    tags: ["HTML5", "Modern CSS", "Front-End", "UI Craft"],
    image: "/projects/hotel-landing.png",
    liveUrl: "https://restarunt-awwward-style.vercel.app/",
    featured: false,
  },
  {
    id: "premotio-landing",
    index: "09",
    category: "Editorial website",
    year: "2026",
    title: "Hotel landing Page Like Awwwards",
    description:
      "An editorial culinary showcase built from the ground up with clean front-end semantics, expressive imagery framing, and responsive rhythm across viewports.",
    tags: ["HTML5", "Modern CSS", "Front-End", "UI Craft"],
    image: "/projects/premotio.png",
    liveUrl: "https://new-landingpage-nu.vercel.app/",
    featured: false,
  },
];

const logoIconsList = [
  { imgPath: "/images/logos/company-logo-1.png", name: "Partner 1" },
  { imgPath: "/images/logos/company-logo-2.png", name: "Partner 2" },
  { imgPath: "/images/logos/company-logo-3.png", name: "Partner 3" },
  { imgPath: "/images/logos/company-logo-4.png", name: "Partner 4" },
  { imgPath: "/images/logos/company-logo-5.png", name: "Partner 5" },
  { imgPath: "/images/logos/company-logo-6.png", name: "Partner 6" },
  { imgPath: "/images/logos/company-logo-7.png", name: "Partner 7" },
  { imgPath: "/images/logos/company-logo-8.png", name: "Partner 8" },
  { imgPath: "/images/logos/company-logo-9.png", name: "Partner 9" },
  { imgPath: "/images/logos/company-logo-10.png", name: "Partner 10" },
  { imgPath: "/images/logos/company-logo-11.png", name: "Partner 11" },
];

const abilities = [
  {
    index: "01",
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    tag: "PRECISION",
    desc: "Delivering high-quality results while maintaining obsessive attention to typography, spacing, and micro-interactions.",
  },
  {
    index: "02",
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    tag: "CLARITY",
    desc: "Keeping stakeholders updated at every milestone with transparent iteration loops and crisp engineering clarity.",
  },
  {
    index: "03",
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    tag: "VELOCITY",
    desc: "Shipping production-ready builds on schedule without compromising visual craft, accessibility, or speed.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    index: "01",
    name: "React",
    role: "UI Architecture & State",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
    tags: ["React 19", "Hooks", "Tailwind CSS"],
  },
  {
    index: "02",
    name: "JavaScript",
    role: "Core Logic & Async Systems",
    modelType: "javascript",
    scale: 1,
    rotation: [0.12, -0.28, 0],
    tags: [ "DOM & Events", "Async / APIs"], /* "ES2024+", */
  },
  {
    index: "03",
    name: "Interactive",
    role: "websiteGL & Motion Choreography",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
    tags: ["Three.js", "R3F", "GSAP"],
  },
  {
    index: "04",
    name: "Project Manager",
    role: "Version Control & Delivery",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
    tags: ["Git", "Vite", "CI/CD"],
  },
];

const expCards = [
  {
    review:
      "Raju brought creativity and technical expertise to the team, significantly improving our frontend performance. His work has been invaluable in delivering faster experiences.",
    imgPath: "/images/exp1.png",
    logoPath: "/images/logo1.png",
    title: "Frontend Developer",
    date: "January 2025 — Present",
    responsibilities: [
      "Developed and maintained user-facing features for the Hostinger website.",
      "Collaborated closely with UI/UX designers to ensure seamless user experiences.",
      "Optimized website applications for maximum speed and scalability.",
    ],
  },
  {
    review:
      "Raju's contributions to Docker's website applications have been outstanding. He approaches challenges with a sharp problem-solving mindset.",
    imgPath: "/images/exp2.png",
    logoPath: "/images/logo2.png",
    title: "Front-End Developer intern",
    date: "June 2020 — December 2023",
    responsibilities: [
      "Led the development of Docker's website applications, focusing on scalability.",
      "Worked with backend engineers to integrate APIs seamlessly with the frontend.",
      "Contributed to open-source projects that were used within the Docker ecosystem.",
    ],
  },
  {
    review:
      "Raju's work on Marcello-Tech website app brought a high level of quality and efficiency. He delivered solutions that enhanced our website experience & met our product goals.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo4.png",
    title: "website development internship",
    date: "March 2019 — May 2020",
    responsibilities: [
      "Built cross-platform website apps using React Native, integrating with Appwrite's backend services.",
      "Improved app performance and user experience through code optimization and testing.",
      "Coordinated with the product team to implement features based on feedback.",
    ],
  },
];

const expLogos = [
  { name: "logo1", imgPath: "/images/logo1.png" },
  { name: "logo2", imgPath: "/images/logo2.png" },
  { name: "logo3", imgPath: "/images/logo3.png" },
];

const SocialImgs = [
  { name: "Instagram", short: "IG", imgPath: "/images/insta.png", url: "#contact" },
  { name: "Facebook", short: "FB", imgPath: "/images/fb.png", url: "#contact" },
  { name: "X / Twitter", short: "X", imgPath: "/images/x.png", url: "#contact" },
  { name: "LinkedIn", short: "IN", imgPath: "/images/linkedin.png", url: "#contact" },
];

const marqueeSkills = [
  "REACT 19",
  "THREE.JS",
  "GSAP MOTION",
  "INTERACTIVE 3D",
  "TAILWIND CSS",
  "CREATIVE FRONTEND",
  "websiteGL SHADERS",
  "UI ARCHITECTURE",
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  projects,
  expCards,
  expLogos,
  SocialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
  marqueeSkills,
};
