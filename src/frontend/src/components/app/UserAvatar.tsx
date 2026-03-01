import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface UserAvatarProps {
  src?: string;
  name: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeClasses = {
  xs: "h-7 w-7 text-xs",
  sm: "h-9 w-9 text-sm",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-base",
  xl: "h-20 w-20 text-lg",
};

const colorSeeds = [
  "bg-[oklch(0.55_0.22_270)] text-[oklch(0.98_0_0)]",
  "bg-[oklch(0.58_0.22_25)] text-[oklch(0.98_0_0)]",
  "bg-[oklch(0.55_0.2_160)] text-[oklch(0.98_0_0)]",
  "bg-[oklch(0.55_0.2_310)] text-[oklch(0.98_0_0)]",
  "bg-[oklch(0.55_0.2_60)] text-[oklch(0.98_0_0)]",
  "bg-[oklch(0.55_0.2_200)] text-[oklch(0.98_0_0)]",
];

function getColorForName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colorSeeds[Math.abs(hash) % colorSeeds.length];
}

export function UserAvatar({
  src,
  name,
  size = "md",
  className,
}: UserAvatarProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const colorClass = getColorForName(name);

  return (
    <Avatar
      className={cn(
        sizeClasses[size],
        "shrink-0 ring-2 ring-border",
        className,
      )}
    >
      <AvatarImage src={src} alt={name} />
      <AvatarFallback className={cn("font-display font-semibold", colorClass)}>
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
