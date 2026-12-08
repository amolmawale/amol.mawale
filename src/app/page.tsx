import { Marquee } from "@/components/graphics/Marquee";
import { Explore } from "@/components/sections/Explore";
import { Hero } from "@/components/sections/Hero";
import { profile } from "@/data/profile";
import { getProjects } from "@/lib/content";
import { getNavItems } from "@/lib/navigation";

export default async function HomePage() {
  const items = await getNavItems();

  return (
    <>
      <Hero hasProjects={getProjects().length > 0} />
      <Marquee
        items={[
          profile.role,
          profile.location.label,
          "Node.js · NestJS · React.js",
          "MySQL · PostgreSQL · MongoDB",
          "Mechanical Engineering · B.E. 2022",
          profile.name,
        ]}
      />
      <Explore items={items} />
    </>
  );
}
