export function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className="size-9 rounded-lg bg-accent flex items-center justify-center font-black text-accent-foreground">
        NS
      </div>
      <div className="leading-tight">
        <div className={`font-extrabold text-base ${light ? "text-primary-foreground" : "text-primary"}`}>NS Design</div>
        <div className={`text-xs font-light ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>ID Card Creator</div>
      </div>
    </div>
  );
}
