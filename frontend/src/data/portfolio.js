/**
 * Single source of truth for Portfolio Showcase.
 * About Me section uses these arrays for Total Projects and Certificates counts.
 */
export const projects = [
  {
    id: 1,
    title: "My Crew Manager",
    description: "A crew management web app for organizing members, tracking assignments, and keeping team coordination in one place.",
    details: "An AI-powered project management platform that turns project proposals into organized plans, backlogs, and tasks. Teams can plan sprints, assign work, and collaborate through chat, notifications, and live updates.",
    highlights: [
      "Turns project proposals into clear, manageable tasks",
      "Helps teams plan sprints, assign work, and follow progress",
      "Supports collaboration with chat, notifications, and live updates",
    ],
    contribution: "Contributed to the web application as part of a seven-member team, building responsive interfaces and connecting project workflows to backend services.",
    images: ["/projects/MCM1.png", "/projects/MCM.png"],
    tags: ["React", "TypeScript", "Django REST Framework", "Python", "PostgreSQL", "WebSockets", "Flutter"],
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 2,
    title: "BizClear",
    description: "A configurable business-permit platform for local governments, with online applications, fee and permit tracking, staff review tools, and offline-capable mobile inspections.",
    details: "A configurable platform that brings business-permit applications and review into one place. Business owners can submit applications and track fees and requirements, while local-government staff can review applications and coordinate inspections.",
    highlights: [
      "Lets business owners submit applications and follow their progress",
      "Helps staff review permits and coordinate inspections",
      "Supports inspectors working offline in the field and syncing later",
    ],
    images: ["/projects/BIZ.png", "/projects/BIZ1.png"],
    tags: ["React", "Flutter", "Node.js", "Express", "Microservices", "MongoDB", "Docker"],
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 3,
    title: "BoardMate",
    description: "A boarding-house management web app for organizing rooms and tenants, tracking rent payments and maintenance requests, and managing announcements and daily operations.",
    details: "A boarding-house management system that helps staff keep room and tenant information organized, record rent and deposits, and handle maintenance reports. Tenants can use a portal to view relevant information and submit requests.",
    highlights: [
      "Organizes rooms, occupancy, and tenant records",
      "Tracks rent, deposits, payment history, and receipts",
      "Keeps maintenance requests and announcements together",
    ],
    images: ["/projects/BOARDMATE.png", "/projects/BOARDMATE1.png", "/projects/BOARDMATE2.png"],
    tags: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 4,
    title: "ChuaSystem",
    description: "A business management platform for organizing customers, invoices, payments, and delivery workflows across companies and branches, with role-based access and reporting.",
    details: "A business management platform for keeping customer, product, invoice, payment, and delivery information organized across multiple companies and branches. Role-based access helps users focus on the tools and information relevant to their work.",
    highlights: [
      "Brings customer, product, invoice, and delivery records together",
      "Tracks invoices and payments and provides downloadable reports",
      "Supports multiple companies and branches with role-based access",
    ],
    images: ["/projects/CHUA.png", "/projects/CHUA1.png", "/projects/CHUA2.png"],
    tags: ["React", "Vite", "Ant Design", "Node.js", "Express", "MongoDB", "Mongoose"],
    demoUrl: null,
    githubUrl: null,
  },
];

export const certificates = [
  {
    id: 1,
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "2024",
    image: "/certificates/cert-responsive-web-design.png",
    description: "Validates foundational skills in HTML5, CSS3, responsive layout principles, and accessibility. Covers Flexbox, Grid, and visual design fundamentals for modern web development.",
  },
  {
    id: 2,
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "2024",
    image: "/certificates/cert-js-algorithms.png",
    description: "Demonstrates proficiency in JavaScript fundamentals, ES6, algorithms, data structures, and problem-solving. Includes functional and object-oriented programming concepts.",
  },
  {
    id: 3,
    title: "Front End Development Libraries",
    issuer: "freeCodeCamp",
    date: "2024",
    image: "/certificates/cert-front-end-libraries.png",
    description: "Covers Bootstrap, jQuery, Sass, React, and Redux. Confirms ability to build interactive UIs and manage state in single-page applications.",
  },
];
