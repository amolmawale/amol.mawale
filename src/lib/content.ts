import { credentialGroups } from "@/data/certifications";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { dateValue, formatDisplayDate } from "@/lib/format";
import { isHttpUrl, isPublicPath } from "@/lib/links";
import type { CredentialRecord, ExperienceRecord, ProjectRecord, Skill } from "@/types/content";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function getEducation() {
  return education.filter(
    (item) => item.degree.trim() && item.institution.trim(),
  );
}

export function getExperience() {
  return experience
    .filter((item) => item.company.trim() && item.title.trim())
    .slice()
    .sort((a, b) => dateValue(b.startDate) - dateValue(a.startDate));
}

export function getSkillGroups() {
  return skillGroups
    .map((group) => ({
      ...group,
      skills: group.skills.filter((skill) => skill.name.trim()),
    }))
    .filter((group) => group.skills.length > 0);
}

export function getSkillNames() {
  return getSkillGroups().flatMap((group) => group.skills.map((skill) => skill.name));
}

export function getProjects() {
  const seen = new Set<string>();

  return projects.filter((project) => {
    if (!project.name.trim() || !slugPattern.test(project.slug)) return false;
    if (seen.has(project.slug)) {
      throw new Error(`Duplicate project slug "${project.slug}".`);
    }
    seen.add(project.slug);
    return true;
  });
}

export function getProject(slug: string) {
  return getProjects().find((project) => project.slug === slug);
}

export function getProjectCategories(items: ProjectRecord[]) {
  return [...new Set(items.map((item) => item.category.trim()).filter(Boolean))];
}

export function getCredentialGroups() {
  return credentialGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.title.trim()),
    }))
    .filter((group) => group.items.length > 0);
}

export function hasCredentials() {
  return getCredentialGroups().length > 0;
}

export function skillHref(skill: Skill) {
  return skill.url && isHttpUrl(skill.url) ? skill.url : "";
}

export function credentialHref(record: CredentialRecord) {
  return isHttpUrl(record.url) ? record.url : "";
}

export function projectLinks(project: ProjectRecord) {
  return {
    github: isHttpUrl(project.github) ? project.github : "",
    demo: isHttpUrl(project.demo) ? project.demo : "",
    thumbnail: isPublicPath(project.thumbnail) ? project.thumbnail : "",
  };
}

export function experienceRange(record: ExperienceRecord) {
  const start = formatDisplayDate(record.startDate);
  const end = formatDisplayDate(record.endDate);
  if (start && end) return `${start} — ${end}`;
  if (start) return `${start} — Present`;
  return end;
}

export function nonEmpty(items: string[]) {
  return items.map((item) => item.trim()).filter(Boolean);
}
