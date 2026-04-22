import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { CardCanvasHandle } from "./CardCanvas";
import { useEditorStore, type CardInfo } from "@/store/editorStore";
import { sanitizeText, verifyImageFile } from "@/lib/sanitize";
import { Type, Image as ImageIcon, Square, Circle, Minus, Upload, Palette } from "lucide-react";
import { toast } from "sonner";

interface Props {
  canvasRef: React.RefObject<CardCanvasHandle | null>;
}

const FIELD_LABELS: Partial<Record<keyof CardInfo, string>> = {
  name: "Name",
  id: "ID Number",
  role: "Role / Title",
  org: "Organisation",
  dogName: "Dog Name",
  handler: "Handler Name",
  emergency: "Emergency Contact",
  department: "Department",
  date: "Valid Date",
};

const FIELD_LIMITS: Record<string, number> = {
  name: 40,
  id: 20,
  role: 40,
  org: 40,
  dogName: 30,
  handler: 40,
  emergency: 24,
  department: 30,
  date: 16,
};

export function ToolsPanel({ canvasRef }: Props) {
  const { template, info, updateInfo } = useEditorStore();
  const [shapeColor, setShapeColor] = useState("#E94560");
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const photoInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const bgInputRef = useRef<HTMLInputElement>(null);

  if (!template) return null;

  const handleUpload = async (file: File | undefined, kind: "photo" | "logo" | "bg") => {
    if (!file) return;
    const result = await verifyImageFile(file);
    if (!result.ok) {
      toast.error(result.reason);
      return;
    }
    if (kind === "bg") {
      canvasRef.current?.setBackgroundImage(result.dataUrl);
    } else {
      canvasRef.current?.addImageFromDataUrl(result.dataUrl, kind === "logo" ? { w: 160, h: 160 } : { w: 240, h: 280 });
    }
    toast.success("Image added");
  };

  const handleField = (key: keyof CardInfo, raw: string) => {
    const v = sanitizeText(raw, FIELD_LIMITS[key] ?? 40);
    updateInfo({ [key]: v });
    canvasRef.current?.updateInfoText(key, v);
  };

  const templateFields = template.fields;

  return (
    <Accordion type="multiple" defaultValue={["text", "info"]} className="w-full">
      <AccordionItem value="text">
        <AccordionTrigger className="text-sm font-semibold">
          <span className="flex items-center gap-2"><Type className="size-4" /> Text Tools</span>
        </AccordionTrigger>
        <AccordionContent className="space-y-2">
          <Button variant="outline" className="w-full justify-start" onClick={() => canvasRef.current?.addText("Heading", { fontSize: 40, fontWeight: "800" })}>
            Add Heading
          </Button>
          <Button variant="outline" className="w-full justify-start" onClick={() => canvasRef.current?.addText("Your text here", { fontSize: 22 })}>
            Add Body Text
          </Button>
          <Button variant="outline" className="w-full justify-start" onClick={() => canvasRef.current?.addText("LABEL", { fontSize: 14, fontWeight: "600", charSpacing: 200, fill: "#6B7280" })}>
            Add Label
          </Button>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="images">
        <AccordionTrigger className="text-sm font-semibold">
          <span className="flex items-center gap-2"><ImageIcon className="size-4" /> Images</span>
        </AccordionTrigger>
        <AccordionContent className="space-y-2">
          <input
            ref={photoInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => handleUpload(e.target.files?.[0], "photo")}
          />
          <input
            ref={logoInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => handleUpload(e.target.files?.[0], "logo")}
          />
          <Button variant="outline" className="w-full justify-start" onClick={() => photoInputRef.current?.click()}>
            <Upload className="size-4" /> Upload Photo
          </Button>
          <Button variant="outline" className="w-full justify-start" onClick={() => logoInputRef.current?.click()}>
            <Upload className="size-4" /> Upload Logo
          </Button>
          <p className="text-xs text-muted-foreground">JPEG, PNG, WebP only · max 5MB</p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="shapes">
        <AccordionTrigger className="text-sm font-semibold">
          <span className="flex items-center gap-2"><Square className="size-4" /> Shapes</span>
        </AccordionTrigger>
        <AccordionContent className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="shape-color" className="text-xs">Fill</Label>
            <input id="shape-color" type="color" value={shapeColor} onChange={(e) => setShapeColor(e.target.value)} className="h-8 w-12 rounded border border-border cursor-pointer" />
          </div>
          <Button variant="outline" className="w-full justify-start" onClick={() => canvasRef.current?.addRect(shapeColor)}>
            <Square className="size-4" /> Rectangle
          </Button>
          <Button variant="outline" className="w-full justify-start" onClick={() => canvasRef.current?.addCircle(shapeColor)}>
            <Circle className="size-4" /> Circle
          </Button>
          <Button variant="outline" className="w-full justify-start" onClick={() => canvasRef.current?.addLine(shapeColor)}>
            <Minus className="size-4" /> Line / Divider
          </Button>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="info">
        <AccordionTrigger className="text-sm font-semibold">Card Info</AccordionTrigger>
        <AccordionContent className="space-y-3">
          {(["name", "id", "role", "org"] as const).map((k) => (
            <div key={k}>
              <Label htmlFor={`f-${k}`} className="text-xs text-muted-foreground">{FIELD_LABELS[k]}</Label>
              <Input
                id={`f-${k}`}
                value={info[k]}
                maxLength={FIELD_LIMITS[k] ?? 40}
                onChange={(e) => handleField(k, e.target.value)}
                placeholder={FIELD_LABELS[k]}
              />
            </div>
          ))}
        </AccordionContent>
      </AccordionItem>

      {templateFields.some((f) => ["dogName", "handler", "emergency", "department", "date"].includes(f)) && (
        <AccordionItem value="template-fields">
          <AccordionTrigger className="text-sm font-semibold">Template Fields</AccordionTrigger>
          <AccordionContent className="space-y-3">
            {(["dogName", "handler", "emergency", "department", "date"] as const)
              .filter((k) => templateFields.includes(k))
              .map((k) => (
                <div key={k}>
                  <Label htmlFor={`tf-${k}`} className="text-xs text-muted-foreground">{FIELD_LABELS[k]}</Label>
                  <Input
                    id={`tf-${k}`}
                    value={info[k]}
                    maxLength={FIELD_LIMITS[k] ?? 40}
                    onChange={(e) => handleField(k, e.target.value)}
                    placeholder={FIELD_LABELS[k]}
                  />
                </div>
              ))}
          </AccordionContent>
        </AccordionItem>
      )}

      <AccordionItem value="bg">
        <AccordionTrigger className="text-sm font-semibold">
          <span className="flex items-center gap-2"><Palette className="size-4" /> Background</span>
        </AccordionTrigger>
        <AccordionContent className="space-y-3">
          <div className="flex items-center gap-2">
            <Label htmlFor="bg-color" className="text-xs">Colour</Label>
            <input
              id="bg-color"
              type="color"
              value={bgColor}
              onChange={(e) => {
                setBgColor(e.target.value);
                canvasRef.current?.setBackground(e.target.value);
              }}
              className="h-8 w-12 rounded border border-border cursor-pointer"
            />
          </div>
          <input
            ref={bgInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => handleUpload(e.target.files?.[0], "bg")}
          />
          <Button variant="outline" className="w-full justify-start" onClick={() => bgInputRef.current?.click()}>
            <Upload className="size-4" /> Upload Background
          </Button>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
