const REVIEWS = [
  { quote: "Amazing quality, arrived in 2 days. My assistance dog card looks so professional.", name: "Sarah T." },
  { quote: "Used this for our whole team's employee IDs. Bulk order was great value.", name: "James M." },
  { quote: "Really easy to design, love that I could preview before ordering.", name: "Emma R." },
  { quote: "Ordered 3 cards for my dog training school. Perfect.", name: "Mike D." },
  { quote: "Super fast delivery and the card is thick and durable.", name: "Lisa W." },
];

export function Reviews() {
  return (
    <section className="py-20 bg-secondary/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Loved by 10,000+ customers</h2>
          <div className="mt-3 inline-flex items-center gap-2 text-accent">
            <span className="text-2xl">★★★★★</span>
            <span className="text-foreground font-semibold">4.8 / 5</span>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {REVIEWS.map((r) => (
            <div key={r.name} className="bg-card border border-border rounded-xl p-6 shadow-soft">
              <div className="text-accent mb-3">★★★★★</div>
              <p className="text-sm leading-relaxed mb-4">"{r.quote}"</p>
              <p className="text-xs font-semibold text-muted-foreground">— {r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
