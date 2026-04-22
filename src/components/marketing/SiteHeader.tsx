import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";

export function SiteHeader({ onStart }: { onStart: () => void }) {
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center"><Logo /></a>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="#templates" className="hover:text-accent transition-colors">Templates</a>
          <a href="#editor" className="hover:text-accent transition-colors">Editor</a>
          <a href="#how" className="hover:text-accent transition-colors">How It Works</a>
          <a href="#order" className="hover:text-accent transition-colors">Order</a>
        </nav>
        <Button variant="hero" onClick={onStart}>Start Designing</Button>
      </div>
    </header>
  );
}
