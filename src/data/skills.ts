import type { SkillGroup } from "@/types/content";

/**
 * Technical skills from the verified resume Areas of Expertise.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Programming Languages",
    skills: [
      { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "TypeScript", url: "https://www.typescriptlang.org" },
      { name: "Python", url: "https://www.python.org" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend Development",
    skills: [{ name: "React.js", url: "https://react.dev" }],
  },
  {
    id: "backend",
    label: "Backend Development",
    skills: [
      { name: "Node.js", url: "https://nodejs.org" },
      { name: "NestJS", url: "https://nestjs.com" },
      { name: "Express.js", url: "https://expressjs.com" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    skills: [
      { name: "MySQL", url: "https://www.mysql.com" },
      { name: "PostgreSQL", url: "https://www.postgresql.org" },
      { name: "MongoDB", url: "https://www.mongodb.com" },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks",
    skills: [
      { name: "NestJS", url: "https://nestjs.com" },
      { name: "Express.js", url: "https://expressjs.com" },
      { name: "React.js", url: "https://react.dev" },
    ],
  },
  {
    id: "tools",
    label: "Developer Tools",
    skills: [{ name: "RESTful APIs", url: "" }, { name: "Database Optimization", url: "" }],
  },
  {
    id: "cloud",
    label: "Cloud and Deployment",
    skills: [{ name: "AWS", url: "https://aws.amazon.com" }],
  },
  { id: "other", label: "Other Technical Skills", skills: [] },
];
