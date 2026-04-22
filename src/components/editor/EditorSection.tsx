import { useRef, useState } from "react";
import type { CardTemplate } from "@/data/templates";
import { CardCanvas, type CardCanvasHandle } from "./CardCanvas";
import { ToolsPanel } from "./ToolsPanel";
import { PropertiesPanel } from "./PropertiesPanel";
import { useEditorStore } from "@/store/editorStore";
import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Settings2, Wrench } from "lucide-react";
import { DownloadPanel } from "./DownloadPanel";

interface Props {
  template: CardTemplate;
}

export function EditorSection({ template }: Props) {
  const canvasRef = useRef<CardCanvasHandle | null>(null);
  const setSelected = useEditorStore((s) => s.setSelected);
  const markEdited = useEditorStore((s) => s.markEdited);
  const bumpSelected = useEditorStore((s) => s.bumpSelected);
  const [zoom, setZoom] = useState(1);

  const onSelection = (k: "text" | "image" | "shape" | null) => {
    setSelected(k);
    bumpSelected();
  };

  return (
    <>
      <section id="editor" className="bg-stage text-stage-foreground" style={{ background: "var(--gradient-stage)" }}>
        <div className="container mx-auto px-0 md:px-4 py-6">
          <div className="px-4 md:px-0 mb-4 flex items-center justify-between flex-wrap gap-2">
            <div>
              <p className="text-xs uppercase tracking-widest text-stage-foreground/60">Now editing</p>
              <h2 className="text-xl md:text-2xl font-bold">{template.name}</h2>
            </div>
            <div className="flex md:hidden gap-2">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="bg-card text-foreground"><Wrench className="size-4" /> Tools</Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] overflow-y-auto">
                  <SheetTitle>Design tools</SheetTitle>
                  <SheetDescription className="sr-only">Add text, images, shapes and edit card info.</SheetDescription>
                  <ToolsPanel canvasRef={canvasRef} />
                </SheetContent>
              </Sheet>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="bg-card text-foreground"><Settings2 className="size-4" /> Properties</Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] overflow-y-auto">
                  <SheetTitle>Element properties</SheetTitle>
                  <SheetDescription className="sr-only">Edit the selected element.</SheetDescription>
                  <PropertiesPanel canvasRef={canvasRef} />
                </SheetContent>
              </Sheet>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_280px] gap-4 items-start">
            <aside className="hidden lg:block bg-card text-card-foreground rounded-xl shadow-soft p-3 max-h-[80vh] overflow-y-auto">
              <ToolsPanel canvasRef={canvasRef} />
            </aside>

            <div className="rounded-xl bg-black/20 border border-white/5 backdrop-blur-sm">
              <CardCanvas
                ref={canvasRef}
                template={template}
                onSelection={onSelection}
                onEdited={markEdited}
                zoom={zoom}
              />
              <div className="flex items-center justify-center gap-2 pb-4">
                <Button size="icon" variant="outline" className="bg-card text-foreground" onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}>
                  <ZoomOut className="size-4" />
                </Button>
                <span className="text-stage-foreground/80 text-sm font-medium w-16 text-center">{Math.round(zoom * 100)}%</span>
                <Button size="icon" variant="outline" className="bg-card text-foreground" onClick={() => setZoom((z) => Math.min(1.5, z + 0.25))}>
                  <ZoomIn className="size-4" />
                </Button>
                <Button size="sm" variant="outline" className="bg-card text-foreground ml-2" onClick={() => setZoom(1)}>
                  <Maximize2 className="size-4" /> Fit
                </Button>
              </div>
            </div>

            <aside className="hidden lg:block bg-card text-card-foreground rounded-xl shadow-soft max-h-[80vh] overflow-y-auto">
              <PropertiesPanel canvasRef={canvasRef} />
            </aside>
          </div>
        </div>
      </section>

      <DownloadPanel canvasRef={canvasRef} cardName={template.name} />
    </>
  );
}
