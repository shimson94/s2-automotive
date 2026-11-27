import { Truck, Gavel, KeyRound, Siren, CarFront, Wrench, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  truck: Truck,
  gavel: Gavel,
  key: KeyRound,
  siren: Siren,
  car: CarFront,
  wrench: Wrench
};

export default function ServiceIcon({ name, size = 24, className }: { name: string; size?: number; className?: string }) {
  const Icon = icons[name] ?? Truck;
  return <Icon size={size} className={className} aria-hidden />;
}
