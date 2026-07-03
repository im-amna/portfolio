export const profile = {
  name: "Amna Naveed",
  role: "Full Stack Developer",
  tagline: "AI-Powered Full Stack Developer, building scalable web applications",
  location: "Lahore, Pakistan",
  email: "amna160304@gmail.com",
  phone: "0322 796 6562",
  github: "https://github.com/im-amna",
  linkedin: "https://linkedin.com/in/amnahashmi",
  resumeUrl: "/resume.pdf",
  education: "BS Information Technology — University of Education, Lahore",
  summary:
    "I'm a full-stack developer who builds scalable, production-ready software with React, Next.js, TypeScript and Node.js — from REST APIs and JWT authentication to role-based dashboards deployed on real infrastructure. I write clean, maintainable code, follow modern architecture patterns, and use AI tools like Claude and Cursor responsibly to plan, debug and ship faster, while every implementation and architecture decision stays my own. Currently working as a Backend AI Engineering Intern at FlyRank AI — building LLM-powered applications, integrating AI APIs and learning RAG and agent workflows — while also building through the DevWeekends Full Stack AI Engineering Fellowship and contributing to open source in between.",
};

export const openTo = [
  "Junior Full Stack Developer",
  "Backend Developer",
  "AI Engineering Internship",
  "Remote Opportunities",
];

export const stats = [
  { label: "Projects shipped", value: 5, suffix: "+" },
  { label: "Months of internship", value: 2, suffix: "" },
  { label: "Open source PRs merged", value: 6, suffix: "+" },
  { label: "Core technologies", value: 12, suffix: "+" },
];

export const heroStats = [
  {
    label: "Projects Completed",
    value: 5,
    suffix: "+",
  },
  {
    label: "Technologies",
    value: 15,
    suffix: "+",
  },
  {
    label: "DSA Problems",
    value: 100,
    suffix: "+",
  },
  {
    label: "Internship",
    value: 1,
    suffix: "",
  },
];

export const techStack = {
  Frontend: [
    "HTML5",
    "CSS3",
    "JavaScript (ES6+)",
    "TypeScript",
    "React.js",
    "Next.js",
    "Tailwind CSS",
  ],
  Backend: [
    "Node.js",
    "Express.js",
    "REST APIs",
    "JWT Authentication",
    "NextAuth.js",
    "Prisma ORM",
  ],
  Databases: ["MongoDB", "PostgreSQL", "Firebase", "Neon PostgreSQL"],
  Ai: ["Claude", "Cursor", "ChatGPT", "GitHub Copilot", "OpenAI API", "Prompt Engineering"],
  Tools: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "Render"],
};

export const aiAssisted = {
  eyebrow: "How I Work",
  title: "AI-Assisted Development",
  description:
    "I use AI tools responsibly to move faster — for architecture planning, debugging, documentation, test coverage and code review — while every implementation, architecture and deployment decision stays my own. AI speeds up how I work; it doesn't replace understanding the code I ship.",
  tools: [
    {
      name: "Claude",
      use: "Architecture planning, debugging and reviewing logic before I ship it",
    },
    {
      name: "Cursor",
      use: "AI-assisted coding inside my editor for faster iteration",
    },
    {
      name: "ChatGPT",
      use: "Research, documentation and thinking through edge cases",
    },
    {
      name: "GitHub Copilot",
      use: "In-line suggestions that speed up repetitive implementation",
    },
    {
      name: "OpenAI API",
      use: "Integrating AI features directly into applications I build",
    },
  ],
};

export const upcomingProject = {
  status: "Currently Building",
  name: "Multi-Vendor Marketplace",
  tagline: "A scalable multi-vendor eCommerce platform",
  description:
    "Currently building a scalable multi-vendor eCommerce platform with separate vendor and admin dashboards, role-based access control, secure authentication, payments, inventory and order management.",
  features: [
    "Vendor Dashboard",
    "Admin Dashboard",
    "Authentication & Authorization",
    "Role-Based Access Control",
    "Payments",
    "REST APIs",
    "Inventory Management",
    "Order Management",
  ],
};

export const experience = [
  {
    id: "flyrank",
    company: "FlyRank AI",
    title: "Backend AI Engineering Intern",
    period: "2026 — Present",
    current: true,
    summary:
      "Working as a Backend AI Engineering Intern, focused on backend AI systems, LLM application development and modern backend architecture.",
    points: [
      "Developing backend AI systems and LLM-powered application features",
      "Working with AI API integration, prompt engineering and agent workflows",
      "Learning Retrieval-Augmented Generation (RAG), structured outputs and AI evaluation techniques",
      "Applying backend architecture and modern software engineering practices",
      "Using AI-assisted development workflows with ChatGPT, Claude and Cursor to improve productivity, code quality and debugging — while all implementation, architecture and engineering decisions remain my own",
    ],
    stack: ["LLM Integration", "RAG", "Prompt Engineering", "Backend Architecture"],
  },
  {
    id: "devweekends",
    company: "DevWeekends Fellowship",
    title: "Full Stack AI Engineering Fellow",
    period: "June 2026 — Present",
    current: true,
    summary:
      "Project-based fellowship focused on real-world software engineering and scalable full-stack builds.",
    points: [
      "Building scalable web applications with Next.js, React, Node.js, TypeScript, PostgreSQL and Prisma",
      "Strengthening Data Structures & Algorithms and problem-solving through consistent practice",
      "Following Git-based workflows, code review, and clean coding standards while collaborating on real projects",
    ],
    stack: ["Next.js", "Prisma", "PostgreSQL", "DSA"],
  },
  {
    id: "voiceybill",
    company: "VoiceyBill (DevWeekends DSOC)",
    title: "Open Source Contributor",
    period: "June 2026",
    current: false,
    summary:
      "Shipped features into an open-source AI invoicing platform through the standard PR review pipeline.",
    points: [
      "Implemented filtered Excel export, global keyboard shortcuts and budget card UI enhancements",
      "Improved backend transaction validation to support decimal transaction amounts",
      "Collaborated with maintainers through pull requests, code review and issue discussions",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express.js"],
  },
];

export type Project = {
  id: string;
  name: string;
  flagship?: boolean;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  challenges: string;
  lessons: string;
  tech: string[];
  features: string[];
  image: string;

  github?: string;
  githubFrontend?: string;
  githubBackend?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    id: "edumanage",
    flagship: true,

    name: "EduManage",

    tagline: "Modern School Management System",

    overview:
      "A production-ready school management platform with role-based authentication, attendance tracking, student management, classes, results, fee management and analytics dashboards.",

    problem:
      "Schools often rely on spreadsheets and disconnected tools to manage students, teachers and attendance.",

    solution:
      "Built a centralized school management platform with separate Admin, Teacher and Student dashboards using Next.js and PostgreSQL.",

    architecture:
      "Next.js App Router, Prisma ORM, PostgreSQL, NextAuth authentication and REST APIs with reusable dashboard architecture.",

    challenges:
      "Managing role-based permissions consistently across pages, middleware and APIs.",

    lessons:
      "Learned scalable folder architecture, authentication flow and production-grade dashboard development.",

    tech: [
  "Next.js 15",
  "TypeScript",
  "Prisma",
  "PostgreSQL",
  "NextAuth",
  "Tailwind CSS",
],

    features: [
      "Admin Dashboard",
      "Teacher Dashboard",
      "Student Dashboard",
      "Attendance",
      "Results",
      "Fee Management",
      "Analytics",
      "Role-based Authentication",
    ],

    image: "/projects/edumanage.jpeg",

    github: "https://github.com/im-amna/school-management-system",

    live: "https://school-management-system-bay-three.vercel.app/",
  },

  {
    id: "recipe",

    name: "AI Recipe Generator",

    tagline: "AI-powered recipe generation with pantry & meal planning",

    overview:
      "Generate AI recipes from available ingredients, manage pantry, create shopping lists and weekly meal plans.",

    problem:
      "People struggle to decide what to cook using available ingredients.",

    solution:
      "Integrated AI recipe generation with pantry management and personalized meal planning.",

    architecture:
      "React frontend, Node.js backend, MongoDB database and Gemini AI integration.",

    challenges:
      "Handling AI responses consistently while maintaining a smooth UX.",

    lessons:
      "Learned prompt engineering, API integration and state management for AI applications.",

tech: [
  "React",
  "Gemini AI",
  "Node.js",
  "MongoDB",
  "Express",
],
    features: [
      "AI Recipes",
      "Pantry Manager",
      "Meal Planner",
      "Shopping List",
      "Recipe History",
    ],

    image: "/projects/recipe.jpeg",

    github: "https://github.com/im-amna/Ai-Recipee-Generator",

    live: "https://ai-recipee-generator-65os.vercel.app/login",
  },

  {
    id: "lms",

    name: "Learning Management System",

    tagline: "Udemy-inspired LMS platform",

    overview:
      "A full-stack Learning Management System featuring instructor dashboards, course publishing, authentication and student enrollment.",

    problem:
      "Students and instructors require a centralized platform for managing courses and learning.",

    solution:
      "Developed a complete LMS with authentication, dashboards and course management.",

    architecture:
      "Next.js, Express.js, MongoDB, REST APIs and JWT authentication.",

    challenges:
      "Building reusable dashboard components while maintaining scalability.",

    lessons: "Improved component architecture and API design.",

tech: [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "JWT",
],
    features: [
      "Authentication",
      "Course Management",
      "Instructor Dashboard",
      "Student Dashboard",
      "Enrollment",
    ],

    image: "/projects/lms.jpeg",

    github: "https://github.com/im-amna/lms",
  },

  {
    id: "estate",

    name: "NestSphere",

    tagline: "Modern MERN Real Estate Platform",

    overview:
      "Property listing platform with authentication, advanced search, image uploads and CRUD operations.",

    problem:
      "Finding and managing property listings efficiently requires filtering and search capabilities.",

    solution:
      "Built a responsive MERN application with search, filtering and property management.",

    architecture:
      "React frontend, Express APIs, MongoDB and Firebase authentication.",

    challenges:
      "Synchronizing search filters with URL state and backend queries.",

    lessons: "Learned scalable REST API development and search optimization.",

tech: [
  "React",
  "Firebase",
  "MongoDB",
  "Express",
  "Tailwind CSS",
],
    features: [
      "Authentication",
      "Property Listings",
      "Advanced Search",
      "Image Upload",
      "CRUD Operations",
    ],

    image: "/projects/estate.jpeg",

    github: "https://github.com/im-amna/mern-estate",
  },

  {
    id: "voiceybill",

    name: "VoiceyBill (Open Source)",

    tagline: "Open Source Contributions",

    overview:
"VoiceyBill is an open-source AI-powered personal finance platform that enables users to manage expenses through voice commands, receipt scanning, manual entries, and CSV imports. It provides analytics dashboards, recurring transactions, and AI-assisted financial insights.",

    problem:
"Managing personal finances manually is time-consuming, especially for multilingual users who prefer speaking instead of filling forms.",

    solution:
"Contributed production-ready frontend and backend features, improving user experience, transaction management, and financial workflows while collaborating through GitHub pull requests.",
   architecture:
"MERN stack application using React, TypeScript, Node.js, Express.js, MongoDB, Redux Toolkit, RTK Query, Cloudinary, OpenAI, and UpliftAI.",

    challenges:
"Working within a large open-source codebase while maintaining consistency with existing architecture and code review standards.",
    lessons:
"Strengthened skills in open-source collaboration, production-level development, Git workflows, code reviews, and scalable MERN architecture.",

tech: [
  "MongoDB",
  "Express.js",
  "React",
  "Node.js",
  "TypeScript",
  "Redux Toolkit",
  "RTK Query",
  "Cloudinary",
  "OpenAI",
  "UpliftAI",
],
    features: [
  "Voice-based Expense Tracking",
  "Receipt Scanning",
  "CSV Import",
  "Recurring Transactions",
  "Analytics Dashboard",
  "AI Transaction Classification",
  "Monthly Reports",
  "Budget Planning",
],

    image: "/projects/voiceybill.jpeg",

    githubFrontend: "https://github.com/im-amna/voiceyBill-web",

    githubBackend: "https://github.com/im-amna/voiceyBill-server",
  },
];
export const contributions = [
  {
    title: "VoiceyBill Frontend",

    description:
      "Implemented UI enhancements, Excel export improvements and productivity shortcuts.",

    github: "https://github.com/im-amna/voiceyBill-web",
  },

  {
    title: "VoiceyBill Backend",

    description:
      "Improved transaction validation, API logic and backend reliability.",

    github: "https://github.com/im-amna/voiceyBill-server",
  },
];