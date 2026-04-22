import { LayoutGrid, Pencil, Download } from "lucide-react";

const STEPS = [
  { icon: LayoutGrid, title: "Choose a template", desc: "Start from one of our 12 designs — or a blank canvas." },
  { icon: Pencil, title: "Customise your card", desc: "Drag, resize, type. Upload your photo and logo." },
  { icon: Download, title: "Download free or order printed", desc: "10 free PNG downloads, or order a real printed card." },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">How It Works</h2>
          <p className="mt-3 text-muted-foreground">Three steps. No account needed.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {STEPS.map((s, i) => (
            <div key={s.title} className="text-center">
              <div className="relative mx-auto mb-5 size-16 rounded-2xl bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center shadow-lg shadow-accent/20">
                <s.icon className="size-7 text-accent-foreground" />
                <div className="absolute -top-2 -right-2 size-7 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                  {i + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
