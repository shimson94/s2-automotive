import { Droplets, Disc3, ClipboardCheck, ScanLine, Waves, Wrench, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  droplets: Droplets,
  disc: Disc3,
  clipboard: ClipboardCheck,
  scan: ScanLine,
  waves: Waves,
  wrench: Wrench
};

export default function ServiceIcon({ name, size = 24, className }: { name: string; size?: number; className?: string }) {
  const Icon = icons[name] ?? Wrench;
  return <Icon size={size} className={className} aria-hidden />;
}
