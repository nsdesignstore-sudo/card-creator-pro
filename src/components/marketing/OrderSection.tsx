import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import { sanitizeText } from "@/lib/sanitize";
import { Check } from "lucide-react";

const PRODUCTS = [
  {
    id: "basic",
    name: "Basic",
    price: "from £7.99",
    desc: "Single printed card",
    features: ["Standard print", "Credit-card size (85×55mm)", "Durable PVC", "UK shipping"],
    accent: false,
  },
  {
    id: "premium",
    name: "Premium",
    price: "from £12.99",
    desc: "Card + lanyard + badge holder",
    features: ["Everything in Basic", "Branded lanyard included", "Clear badge holder", "Priority dispatch"],
    accent: true,
  },
  {
    id: "bulk",
    name: "Custom Bulk",
    price: "from £29.99",
    desc: "5 or more cards",
    features: ["Best value per card", "Team / event ready", "Bulk discount applied", "Free design proof"],
    accent: false,
  },
] as const;

export function OrderSection({ templateName }: { templateName: string }) {
  const [form, setForm] = useState({ name: "", email: "", quantity: "1", instructions: "" });
  const [submitted, setSubmitted] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = {
      name: sanitizeText(form.name, 80),
      email: sanitizeText(form.email, 120),
      quantity: sanitizeText(form.quantity, 6),
      instructions: sanitizeText(form.instructions, 500),
      template: templateName,
    };
    if (!cleaned.name || !cleaned.email.includes("@")) {
      toast.error("Please enter your name and a valid email.");
      return;
    }
    console.log("[NS Design] Order request:", cleaned);
    setSubmitted(true);
    toast.success("Thanks! We'll email you within 24 hours.");
  };

  return (
    <section id="order" className="py-20 bg-secondary/40">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Want the Real Thing?</h2>
          <p className="mt-3 text-muted-foreground text-lg">
            We print and ship professional ID cards from the UK. Credit-card size, durable PVC, full colour print.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {PRODUCTS.map((p) => (
            <div
              key={p.id}
              className={`bg-card rounded-2xl p-8 border transition-all hover:shadow-card ${
                p.accent ? "border-accent ring-2 ring-accent/20 relative" : "border-border"
              }`}
            >
              {p.accent && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-black text-primary">{p.price}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="size-4 text-accent shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={p.accent ? "hero" : "navy"}
                className="w-full"
                onClick={() => document.getElementById("order-form")?.scrollIntoView({ behavior: "smooth" })}
              >
                Order Now
              </Button>
            </div>
          ))}
        </div>

        <div id="order-form" className="max-w-2xl mx-auto bg-card border border-border rounded-2xl p-8 shadow-soft">
          <h3 className="text-2xl font-bold mb-2">Send an Order Request</h3>
          <p className="text-sm text-muted-foreground mb-6">We'll reply with a proof and invoice within 24 hours.</p>
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <div className="size-12 mx-auto rounded-full bg-accent/15 flex items-center justify-center">
                <Check className="size-6 text-accent" />
              </div>
              <p className="font-semibold">Thanks! We'll email you within 24 hours with your proof and invoice.</p>
              <p className="text-sm text-muted-foreground">
                Or email us directly:{" "}
                <a className="text-accent underline" href={`mailto:hello@nsdesignidcards.com?subject=Order: ${encodeURIComponent(templateName)}`}>
                  hello@nsdesignidcards.com
                </a>
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="o-name">Name</Label>
                <Input id="o-name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
              </div>
              <div>
                <Label htmlFor="o-email">Email</Label>
                <Input id="o-email" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} required />
              </div>
              <div>
                <Label htmlFor="o-template">Card type / template</Label>
                <Input id="o-template" value={templateName} disabled />
              </div>
              <div>
                <Label htmlFor="o-qty">Quantity</Label>
                <Input id="o-qty" type="number" min={1} value={form.quantity} onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))} />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="o-notes">Special instructions</Label>
                <Textarea id="o-notes" rows={4} value={form.instructions} onChange={(e) => setForm((f) => ({ ...f, instructions: e.target.value }))} />
              </div>
              <Button type="submit" variant="hero" size="lg" className="sm:col-span-2">
                Send Order Request
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
