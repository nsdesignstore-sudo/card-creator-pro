import type { CardTemplate } from "@/data/templates";

interface Props {
  category: CardTemplate["category"];
  name: string;
  tagline: string;
  bg: string;
  accent: string;
  orientation: CardTemplate["orientation"];
}

export function CardThumb({ tagline, bg, accent, orientation }: Props) {
  const isLandscape = orientation === "landscape";
  const w = isLandscape ? 240 : 160;
  const h = isLandscape ? 152 : 240;
  const fg = readableOn(bg);

  return (
    <div
      className="rounded-lg overflow-hidden relative"
      style={{ width: w, height: h, backgroundColor: bg, color: fg }}
    >
      <div
        className="absolute top-0 left-0 right-0 flex items-center px-3"
        style={{ height: isLandscape ? 28 : 36, backgroundColor: accent }}
      >
        <span className="text-[10px] font-black tracking-widest" style={{ color: readableOn(accent) }}>
          {tagline}
        </span>
      </div>
      <div className={`absolute ${isLandscape ? "top-9 left-3" : "top-12 left-3"} flex gap-3`}>
        <div className="rounded" style={{
          width: isLandscape ? 50 : 60,
          height: isLandscape ? 65 : 80,
          backgroundColor: fg === "#FFFFFF" ? "rgba(255,255,255,0.18)" : "#E5E7EB",
        }} />
        <div className="space-y-1.5 pt-1">
          <div className="h-1.5 w-16 rounded" style={{ backgroundColor: fg === "#FFFFFF" ? "rgba(255,255,255,0.7)" : "#1A1A2E" }} />
          <div className="h-1 w-12 rounded" style={{ backgroundColor: fg === "#FFFFFF" ? "rgba(255,255,255,0.4)" : "#9CA3AF" }} />
          <div className="h-1 w-14 rounded" style={{ backgroundColor: fg === "#FFFFFF" ? "rgba(255,255,255,0.4)" : "#9CA3AF" }} />
          <div className="h-1 w-10 rounded" style={{ backgroundColor: fg === "#FFFFFF" ? "rgba(255,255,255,0.4)" : "#9CA3AF" }} />
        </div>
      </div>
      <div className="absolute bottom-2 right-2 text-[8px] font-bold tracking-wider opacity-60">
        NS DESIGN
      </div>
    </div>
  );
}

function readableOn(hex: string): string {
  const h = hex.replace("#", "");
  if (h.length !== 6) return "#FFFFFF";
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.6 ? "#1A1A2E" : "#FFFFFF";
}
