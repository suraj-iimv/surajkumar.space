import Image from "next/image";
import { profile } from "@/config/site";

interface ProfilePhotoProps {
  size?: number;
  className?: string;
}

/** Shows the photo from config/site.ts, or a simple initials circle until one is added. */
export default function ProfilePhoto({ size = 160, className = "" }: ProfilePhotoProps) {
  if (profile.photoUrl) {
    return (
      <Image
        src={profile.photoUrl}
        alt={`Photo of ${profile.name}`}
        width={size}
        height={size}
        className={`rounded-full object-cover ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }
  const initials = profile.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
  return (
    <div
      aria-hidden="true"
      className={`rounded-full bg-surface-secondary border border-border flex items-center justify-center text-content-tertiary font-semibold tracking-tight ${className}`}
      style={{ width: size, height: size, fontSize: size / 3 }}
    >
      {initials}
    </div>
  );
}
