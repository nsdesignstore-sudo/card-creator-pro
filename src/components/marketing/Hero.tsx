import { Button } from "@/components/ui/button";
import { CardThumb } from "./CardThumb";

export function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary">
      <div className="absolute inset-0 -z-10 opacity-40" style={{
        backgroundImage: "radial-gradient(circle at 20% 20%, oklch(0.85 0.08 18 / 0.25), transparent 40%), radial-gradient(circle at 80% 60%, oklch(0.75 0.12 258 / 0.2), transparent 45%)",
      }} />
      <div className="container mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-3 py-1 text-xs font-medium">
            <span className="size-2 rounded-full bg-accent animate-pulse" />
            Free in-browser ID card designer
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]">
            Design Your ID Card
            <span className="block text-accent">— Free.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Create professional ID cards in minutes. Download as PNG free (up to 10 cards). Order real printed cards delivered to your door.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button variant="hero" size="xl" onClick={onStart}>
              Start Designing — It's Free →
            </Button>
            <Button variant="outline" size="xl" asChild>
              <a href="#order">See printed options</a>
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground pt-4">
            <span className="flex items-center gap-1.5"><span className="text-accent">★</span> 4.8/5 on Amazon</span>
            <span className="flex items-center gap-1.5">·</span>
            <span>10,000+ cards printed</span>
            <span className="flex items-center gap-1.5">·</span>
            <span>UK-based printing</span>
          </div>
        </div>

        <div className="relative h-[420px] md:h-[480px]">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="absolute -rotate-12 -translate-x-24 translate-y-8 shadow-2xl">
              <CardThumb category="assistance-dog" name="Assistance Dog" tagline="ASSISTANCE DOG" bg="#FFFFFF" accent="#C8102E" orientation="landscape" />
            </div>
            <div className="absolute rotate-3 translate-y-2 shadow-2xl z-10">
              <CardThumb category="employee" name="Employee" tagline="EMPLOYEE" bg="#FFFFFF" accent="#1A1A2E" orientation="landscape" />
            </div>
            <div className="absolute rotate-12 translate-x-24 translate-y-8 shadow-2xl">
              <CardThumb category="membership" name="Membership" tagline="MEMBER" bg="#0B0B0F" accent="#C9A961" orientation="landscape" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
