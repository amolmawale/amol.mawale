import Image from "next/image";
import { profile } from "@/data/profile";
import { isPublicPath } from "@/lib/links";

export function Portrait({ priority = false }: { priority?: boolean }) {
  const photo = isPublicPath(profile.photo) ? profile.photo : "";

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden border border-border bg-surface shadow-soft">
      {photo ? (
        <Image
          src={photo}
          alt={profile.name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 20rem, (min-width: 640px) 16rem, 13rem"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full flex-col justify-between p-6">
          <p className="eyebrow">{profile.location.city}</p>
          <p className="font-serif text-7xl leading-none tracking-tight">{profile.initials}</p>
          <p className="text-sm text-muted">{profile.role}</p>
        </div>
      )}
    </div>
  );
}
