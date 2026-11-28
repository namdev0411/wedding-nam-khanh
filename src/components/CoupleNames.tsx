import { site } from "@/config";

export function CoupleNames({ className }: { className?: string }) {
  return (
    <span className={className}>
      {site.groom} <span className="amp">{site.ampersand}</span> {site.bride}
    </span>
  );
}
