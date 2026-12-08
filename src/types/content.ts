export type EducationRecord = {
  degree: string;
  specialization: string;
  institution: string;
  location: string;
  /** Graduation year, for example "2022". */
  year: string;
};

export type ExperienceRecord = {
  company: string;
  title: string;
  /** For example: "Full-time", "Contract", or "Internship". */
  employmentType: string;
  location: string;
  /** ISO date (YYYY-MM or YYYY-MM-DD) or a display string such as "March 2024". */
  startDate: string;
  /**
   * Leave "" if this role is current. A non-empty value is shown as the end date.
   */
  endDate: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  impact: string[];
  contributions: string[];
};

export type Skill = {
  name: string;
  /** Optional https URL. Leave "" when there is no link. */
  url?: string;
};

export type SkillGroup = {
  id: string;
  label: string;
  skills: Skill[];
};

export type ProjectStatus = "In progress" | "Completed" | "Archived" | "";

export type ProjectRecord = {
  /** Lowercase hyphenated URL slug, for example "billing-dashboard". */
  slug: string;
  name: string;
  summary: string;
  description: string;
  /** Public image path such as "/images/projects/cover.jpg". Leave "" for no image. */
  thumbnail: string;
  technologies: string[];
  /** Repository URL. Leave "" to hide the source link. */
  github: string;
  /** Live demo URL. Leave "" to hide the demo link. */
  demo: string;
  category: string;
  features: string[];
  contribution: string;
  challenges: string[];
  solutions: string[];
  status: ProjectStatus;
  /** Display date. Leave "" to hide it. */
  completedOn: string;
};

export type CredentialRecord = {
  title: string;
  issuer: string;
  /** Display date. Leave "" to hide it. */
  date: string;
  description: string;
  /** Credential or course URL. Leave "" to hide the link. */
  url: string;
  /** Public image path. Leave "" to hide the image. */
  image: string;
};

export type TocItem = {
  id: string;
  text: string;
  depth: 2 | 3;
};

export type BlogSummary = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  featured: boolean;
  coverImage: string;
  author: string;
  readingTime: string;
  published: boolean;
};

export type BlogPost = BlogSummary & {
  content: string;
  toc: TocItem[];
};

export type NavItem = {
  href: string;
  label: string;
  id: string;
};

export type Detail = {
  label: string;
  text: string;
};
