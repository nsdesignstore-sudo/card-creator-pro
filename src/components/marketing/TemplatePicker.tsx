import { useMemo, useState } from "react";
import { TEMPLATES, CATEGORY_LABELS, type CardTemplate, type TemplateCategory } from "@/data/templates";
import { CardThumb } from "./CardThumb";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Props {
  selectedId: string | null;
  onSelect: (t: CardTemplate) => void;
}

const CATS: Array<TemplateCategory | "all"> = ["all", "assistance-dog", "employee", "membership", "event", "blank"];

export function TemplatePicker({ selectedId, onSelect }: Props) {
  const [cat, setCat] = useState<TemplateCategory | "all">("all");
  const filtered = useMemo(
    () => (cat === "all" ? TEMPLATES : TEMPLATES.filter((t) => t.category === cat)),
    [cat],
  );

  return (
    <section id="templates" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Choose a Template to Start</h2>
          <p className="mt-3 text-muted-foreground">Pick a starter, then customise every pixel in the editor below.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all border",
                cat === c
                  ? "bg-primary text-primary-foreground border-primary shadow"
                  : "bg-card text-foreground border-border hover:border-primary/30",
              )}
            >
              {CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((t) => (
            <div
              key={t.id}
              className={cn(
                "group bg-card border rounded-xl p-5 transition-all hover:shadow-soft hover:-translate-y-1 cursor-pointer",
                selectedId === t.id ? "border-accent ring-2 ring-accent/30" : "border-border",
              )}
              onClick={() => onSelect(t)}
            >
              <div className="flex items-center justify-center bg-secondary rounded-lg p-4 mb-3 min-h-[180px]">
                <CardThumb
                  category={t.category}
                  name={t.name}
                  tagline={t.tagline}
                  bg={t.bg}
                  accent={t.accent}
                  orientation={t.orientation}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">{t.name}</span>
                <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                  Use →
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
