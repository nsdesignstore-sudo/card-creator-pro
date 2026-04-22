import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { canDownloadFree, downloadsRemaining, getDownloadsUsed, incrementDownloads, MAX_FREE_DOWNLOADS } from "@/lib/downloads";
import type { CardCanvasHandle } from "./CardCanvas";
import { Download } from "lucide-react";
import { toast } from "sonner";

interface Props {
  canvasRef: React.RefObject<CardCanvasHandle | null>;
  cardName: string;
}

export function DownloadPanel({ canvasRef, cardName }: Props) {
  const [used, setUsed] = useState(0);
  const [exhaustedOpen, setExhaustedOpen] = useState(false);

  useEffect(() => setUsed(getDownloadsUsed()), []);

  const remaining = Math.max(0, MAX_FREE_DOWNLOADS - used);
  const pct = (used / MAX_FREE_DOWNLOADS) * 100;

  const handleDownload = () => {
    if (!canDownloadFree()) {
      setExhaustedOpen(true);
      return;
    }
    const dataUrl = canvasRef.current?.exportPNG({ watermark: false });
    if (!dataUrl) {
      toast.error("Couldn't export the card. Try again.");
      return;
    }
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `${cardName.replace(/\s+/g, "-").toLowerCase()}-nsdesign.png`;
    a.click();
    const next = incrementDownloads();
    setUsed(next);
    toast.success(`Card downloaded! ${MAX_FREE_DOWNLOADS - next} free downloads remaining.`);
  };

  return (
    <section className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-10 max-w-4xl">
        <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-2xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold">Download Your Card</h2>
          <p className="text-muted-foreground mt-1">
            You have <span className="font-semibold text-accent">{remaining}</span> of {MAX_FREE_DOWNLOADS} free downloads remaining.
          </p>
          <Progress value={pct} className="mt-4 h-2" />
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Button variant="hero" size="lg" onClick={handleDownload} className="flex-1">
              <Download className="size-5" /> Download PNG
            </Button>
            <Button variant="outline" size="lg" asChild className="flex-1">
              <a href="#order">Or order a printed card →</a>
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={exhaustedOpen} onOpenChange={setExhaustedOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-2xl">You've used your 10 free downloads</DialogTitle>
            <DialogDescription className="text-base pt-2">
              Order a professionally printed card from NS Design — durable PVC, full colour, shipped from the UK. We'll handle the printing for you.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setExhaustedOpen(false)}>Maybe later</Button>
            <Button variant="hero" onClick={() => { setExhaustedOpen(false); document.getElementById("order")?.scrollIntoView({ behavior: "smooth" }); }}>
              Order a Printed Card
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
