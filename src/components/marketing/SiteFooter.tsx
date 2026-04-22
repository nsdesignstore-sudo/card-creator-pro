import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <Logo light />
            <p className="text-sm text-primary-foreground/70 mt-3 max-w-xs">
              Professional ID cards designed in your browser, printed in the UK.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider">Navigate</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#top" className="hover:text-accent">Home</a></li>
              <li><a href="#templates" className="hover:text-accent">Templates</a></li>
              <li><a href="#how" className="hover:text-accent">How It Works</a></li>
              <li><a href="#order" className="hover:text-accent">Order</a></li>
              <li><a href="mailto:hello@nsdesignidcards.com" className="hover:text-accent">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider">Find us on</h4>
            <div className="flex flex-wrap gap-2">
              {[
                { name: "Amazon", href: "#" },
                { name: "Etsy", href: "#" },
                { name: "eBay", href: "#" },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  className="px-3 py-1.5 rounded-full border border-primary-foreground/20 text-xs font-medium hover:bg-accent hover:border-accent transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 pt-6 text-xs text-primary-foreground/60 text-center">
          © 2026 NS Design ID Cards. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
