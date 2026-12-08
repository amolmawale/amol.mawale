import type { ProjectRecord } from "@/types/content";

/**
 * Projects from the verified resume.
 * GitHub and live demo URLs are left empty until supplied.
 */
export const projects: ProjectRecord[] = [
  {
    slug: "cap-admission-process",
    name: "CAP Admission Process",
    summary: "Centralized Admission Process for State CET Cell, Mumbai.",
    description:
      "Developed the backend for the unified admission processing system used by the State CET Cell, Mumbai. Designed and implemented core business logic to enable multiple course admission workflows to run on a single integrated platform. Built scalable RESTful services using Node.js, Express.js, and MySQL, ensuring efficient data handling, smooth process automation, and reliable performance across all participating courses.",
    thumbnail: "",
    technologies: ["Node.js", "Express.js", "MySQL", "RESTful APIs"],
    github: "",
    demo: "",
    category: "Admissions",
    features: [
      "Unified admission processing for multiple technical courses",
      "Core business logic for centralized workflows",
      "Scalable RESTful services for efficient data handling",
    ],
    contribution:
      "Backend development for the unified admission processing system, including core business logic and RESTful services.",
    challenges: [],
    solutions: [],
    status: "Completed",
    completedOn: "",
  },
  {
    slug: "admission-verification-ara",
    name: "Admission Verification Platform for ARA",
    summary: "Role-based multilevel verification system with reporting and analytics.",
    description:
      "Developed a comprehensive Admission Verification Module for the Admission Regulating Authority (Government of Maharashtra), implementing a multi-level, role-based verification workflow involving Regional Officers, Sub-Regional Officers, the Directorate of Technical Education, and ARA officials. The platform was built using TypeScript, NestJS, PostgreSQL, and React.js, ensuring secure data handling and a seamless user experience. Additionally, generated detailed analytical and MIS reports using Python with Pandas for data processing, transformation, and statistical reporting, significantly enhancing decision-making and operational transparency.",
    thumbnail: "",
    technologies: ["TypeScript", "NestJS", "PostgreSQL", "React.js", "Python", "Pandas"],
    github: "",
    demo: "",
    category: "Government",
    features: [
      "Multi-level role-based verification workflow",
      "Secure data handling across government roles",
      "Analytical and MIS reporting with Python and Pandas",
    ],
    contribution:
      "Built the verification module and analytics reporting for ARA across Regional Officers, Sub-Regional Officers, DTE, and ARA officials.",
    challenges: [],
    solutions: [],
    status: "Completed",
    completedOn: "",
  },
  {
    slug: "cet-visitor-assistance",
    name: "State CET Cell Visitor Assistance & Query Tracking Platform",
    summary: "Real-time visitor query monitoring and automated response workflow using the MERN stack.",
    description:
      "Developed a QR-based Visitor Query Management System for the State CET Cell to efficiently track, monitor, and resolve student queries in real time. The platform ensured timely responses, improved transparency, and enhanced student satisfaction. Built end-to-end using Node.js, Express.js, React.js, and MongoDB, enabling seamless workflow automation and centralized query tracking.",
    thumbnail: "",
    technologies: ["Node.js", "Express.js", "React.js", "MongoDB"],
    github: "",
    demo: "",
    category: "Operations",
    features: [
      "QR-based visitor query management",
      "Real-time tracking and monitoring",
      "Centralized query resolution workflow",
    ],
    contribution:
      "End-to-end development of the visitor query management system for State CET Cell.",
    challenges: [],
    solutions: [],
    status: "Completed",
    completedOn: "",
  },
];
