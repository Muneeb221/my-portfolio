export const portfolioData = {
  name: "Muneeb Afzal",
  title: "Frontend Developer",
  location: "Islamabad, Pakistan",
  email: "muneeb221@gmail.com",
  phone: "+92-333-9651825",
  linkedin: "https://linkedin.com/in/muneeb-afzal1",
  github: "https://github.com/Muneeb221",

  summary:
    "Results-driven Frontend Developer with 3+ years of expertise building high-performance web applications using React.js, Next.js and modern JavaScript ecosystem. Proven track record delivering scalable solutions across telecom, e-commerce, recycling and NGO sectors. Expert in translating Figma/Adobe XD designs into pixel-perfect components. Skilled in component architecture, state management, API integration and cross-functional collaboration in Agile environments. Passionate about code quality, mentoring junior developers and staying current with industry best practices",

  skills: [
    {
      category: "Frontend",
      items: [
        "React.js",
        "Next.js",
        "JavaScript (ES6+)",
        "TypeScript",
        "HTML5",
        "CSS3",
      ],
    },
    {
      category: "Styling",
      items: [
        "TailwindCSS",
        "Material-UI",
        "AntDesign",
        "CSS Modules",
        "Responsive Design",
      ],
    },
    {
      category: "State & APIs",
      items: ["Redux Toolkit", "Context API", "Axios", "REST APIs"],
    },
    {
      category: "Tools",
      items: ["Git/GitHub", "Figma", "VS Code", "Agile/Scrum", "Webpack"],
    },
    {
      category: "Performance",
      items: [
        "Lazy Loading",
        "Code Splitting",
        "Image Optimization",
        "Core Web Vitals",
      ],
    },
  ],

  projects: [
    {
      id: 1,
      title: "Ericsson Connected Recycling Marketplace",
      role: "React Developer",
      duration: "1 year",
      team: "Team of 3",
      description:
        "Enterprise B2B platform connecting businesses for sustainable materials trading and recycling operations.",
      highlights: [
        "Architected marketplace with 15+ pages serving hundreds of users",
        "Reduced page load time by ~40% through optimization techniques",
        "Built 25+ reusable components using Ericsson Design System",
        "Integrated 12+ RESTful API endpoints with comprehensive error handling",
      ],
      tech: [
        "React 17",
        "Redux Toolkit",
        "EDS Library",
        "Apache Charts",
        "Axios",
      ],
      // image: "/projects/ecr.jpg", // Add your screenshots
      // liveUrl: "https://ecr-demo.com", // If available
      // githubUrl: "https://github.com/muneeb/ecr" // If available
    },
    {
      id: 2,
      title: "Nar E-Commerce Platform",
      role: "Frontend Developer",
      duration: "6 months",
      team: "Team of 2",
      description:
        "Modern, responsive e-commerce website delivering seamless shopping experience across all devices.",
      highlights: [
        "Developed complete e-commerce solution with 20+ pages",
        "Built 30+ responsive UI components achieving pixel-perfect designs",
        "Reduced image payload by ~60% using Next.js Image optimization",
        "Implemented comprehensive product filtering and search functionality",
      ],
      tech: ["Next.js 13", "Redux", "TailwindCSS", "Next/Image"],
    },
    {
      id: 3,
      title: "Lyca Mobile Telecom App",
      role: "Frontend Developer",
      duration: "1 year",
      team: "Team of 4",
      description:
        "Customer-facing portal enabling telecommunications account management and service operations.",
      highlights: [
        "Built self-service platform with 18+ pages for account management",
        "Implemented secure JWT authentication with role-based access control",
        "Developed 25+ form components with real-time validation",
        "Optimized for Core Web Vitals achieving LCP < 2.5s",
      ],
      tech: ["Next.js 12", "Redux", "TailwindCSS", "JWT"],
    },
    {
      id: 4,
      title: "Pakistan Centre of Philanthropy Portal",
      role: "React Developer (Solo)",
      duration: "6 months",
      team: "Solo",
      description:
        "Government portal automating NGO certification and compliance workflows.",
      highlights: [
        "Developed end-to-end certification system with multi-step wizard",
        "Created 30+ reusable components using AntDesign library",
        "Integrated Camunda BPM engine for automated workflows",
        "Built admin dashboard with role-based access control",
      ],
      tech: ["React 16", "Context API", "AntDesign", "Camunda BPM"],
    },
  ],

  experience: {
    company: "EvampSaanga Pvt Ltd",
    role: "React Developer",
    duration: "Jan 2022 - Present",
    location: "Islamabad, Pakistan",
    achievements: [
      "Delivered 8+ production applications across telecom, e-commerce, and enterprise sectors",
      "Built component library with 50+ reusable components, reducing development time by ~30%",
      "Improved average page load times by ~40% through optimization techniques",
      "Mentored 3 junior developers, reducing onboarding time from 6 to 3 weeks",
    ],
  },
};
