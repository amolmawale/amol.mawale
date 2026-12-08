import type { Detail } from "@/types/content";

/**
 * Identity and introduction for Amol Mawale.
 * Sourced from the verified resume (FlowCV, Nov 2025) and confirmed contact details.
 *
 * - photo: "/images/profile/your-photo.jpg" — leave "" for the initials monogram.
 * - instagram: personal Instagram URL.
 * - agencyInstagram: Code and Kala creative digital agency Instagram for collaborations.
 */
export const profile = {
  name: "Amol Mawale",
  givenName: "Amol",
  familyName: "Mawale",
  initials: "AM",
  role: "Senior Backend Developer",
  status: "Working Professional",
  location: {
    city: "Navi Mumbai",
    country: "India",
    label: "Navi Mumbai, India",
  },
  email: "amolmawale813@gmail.com",
  phone: "+91 9850465360",
  phoneHref: "tel:+919850465360",
  github: "https://github.com/amolmawale",
  linkedin: "https://www.linkedin.com/in/amol-mawale-380b5b21b/",
  instagram: "https://www.instagram.com/_amol_m/",
  agencyName: "Code and Kala",
  agencyInstagram: "https://www.instagram.com/codeandkala/",
  photo: "/images/profile/amol-mawale.jpg",
  resume: "/resume/Amol-Mawale-Resume.pdf",
  tagline: "Senior web developer with over three years of experience in client-server technology.",
  introduction:
    "A highly dedicated senior web developer with over three years of experience in client-server technology. I work across JavaScript frameworks and database management, with a focus on delivering robust web solutions.",
  about: [
    "I am Amol Mawale, a senior backend developer based in Navi Mumbai, India.",
    "A highly dedicated senior web developer with over three years of experience in client-server technology. I excel in JavaScript frameworks and database management, with a track record of delivering robust web solutions.",
    "I completed a Bachelor of Engineering in Mechanical Engineering in 2022 at Prof. Ram Meghe Institute of Technology and Research, Badnera, Amravati, after a Diploma in Engineering from VYWS's Polytechnic Badnera, Amravati.",
    "I also run Code and Kala, a creative digital agency open for collaboration.",
  ],
  details: [
    {
      label: "Focus",
      text: "Recognized for increasing operational efficiency and user engagement through innovative programming.",
    },
    {
      label: "Collaboration",
      text: "Creative digital agency: Code and Kala. Reach out for collaborations on Instagram.",
    },
  ] as Detail[],
};
