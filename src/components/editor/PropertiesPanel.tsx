import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, Trash2 } from "lucide-react";
import { useEditorStore } from "@/store/editorStore";
import type { CardCanvasHandle } from "./CardCanvas";
import type { fabric } from "fabric";

interface Props {
  canvasRef: React.RefObject<CardCanvasHandle | null>;
}

const FONTS = ["Inter", "Roboto", "Montserrat", "Oswald", "Playfair Display", "Arial"];

export function PropertiesPanel({ canvasRef }: Props) {
  const { selectedKind, selectedNonce } = useEditorStore();
  const [, force] = useState(0);

  useEffect(() => {
    force((n) => n + 1);
  }, [selectedNonce]);

  const obj = canvasRef.current?.getCanvas()?.getActiveObject();

  if (!selectedKind || !obj) {
    return (
      <div className="p-6 text-sm text-muted-foreground text-center">
        <div className="size-12 rounded-full bg-muted mx-auto mb-3 flex items-center justify-center">
          <span className="text-lg">👆</span>
        </div>
        Click any element on the card to edit it.
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
        {selectedKind === "text" && "Text Properties"}
        {selectedKind === "image" && "Image Properties"}
        {selectedKind === "shape" && "Shape Properties"}
      </h3>

      {selectedKind === "text" && <TextProps canvasRef={canvasRef} obj={obj as fabric.IText} />}
      {selectedKind === "image" && <ImageProps canvasRef={canvasRef} obj={obj as fabric.Image} />}
      {selectedKind === "shape" && <ShapeProps canvasRef={canvasRef} obj={obj} />}

      <Button
        variant="destructive"
        className="w-full"
        onClick={() => canvasRef.current?.deleteSelected()}
      >
        <Trash2 className="size-4" /> Delete element
      </Button>
    </div>
  );
}

function TextProps({ canvasRef, obj }: { canvasRef: Props["canvasRef"]; obj: fabric.IText }) {
  const apply = (patch: Partial<fabric.IText>) => canvasRef.current?.updateSelectedText(patch);
  const fontSize = (obj.fontSize ?? 24) as number;
  const fill = (obj.fill as string) ?? "#000000";
  const bg = (obj.backgroundColor as string) ?? "";
  const opacity = obj.opacity ?? 1;
  const align = (obj.textAlign as string) ?? "left";

  return (
    <>
      <div>
        <Label className="text-xs">Font family</Label>
        <Select value={(obj.fontFamily as string) ?? "Inter"} onValueChange={(v) => apply({ fontFamily: v })}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            {FONTS.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label className="text-xs">Font size: {fontSize}px</Label>
        <Slider min={8} max={96} step={1} value={[fontSize]} onValueChange={([v]) => apply({ fontSize: v })} />
      </div>
      <div className="flex gap-1">
        <Button size="icon" variant={obj.fontWeight === "700" || obj.fontWeight === "800" || obj.fontWeight === "900" ? "default" : "outline"} onClick={() => apply({ fontWeight: (obj.fontWeight === "700" ? "400" : "700") })}><Bold className="size-4" /></Button>
        <Button size="icon" variant={obj.fontStyle === "italic" ? "default" : "outline"} onClick={() => apply({ fontStyle: obj.fontStyle === "italic" ? "normal" : "italic" })}><Italic className="size-4" /></Button>
        <Button size="icon" variant={obj.underline ? "default" : "outline"} onClick={() => apply({ underline: !obj.underline })}><Underline className="size-4" /></Button>
      </div>
      <div className="flex gap-1">
        <Button size="icon" variant={align === "left" ? "default" : "outline"} onClick={() => apply({ textAlign: "left" })}><AlignLeft className="size-4" /></Button>
        <Button size="icon" variant={align === "center" ? "default" : "outline"} onClick={() => apply({ textAlign: "center" })}><AlignCenter className="size-4" /></Button>
        <Button size="icon" variant={align === "right" ? "default" : "outline"} onClick={() => apply({ textAlign: "right" })}><AlignRight className="size-4" /></Button>
      </div>
      <div>
        <Label className="text-xs">Text colour</Label>
        <input type="color" value={fill} onChange={(e) => apply({ fill: e.target.value })} className="h-9 w-full rounded border border-border cursor-pointer" />
      </div>
      <div>
        <Label className="text-xs">Background colour</Label>
        <input type="color" value={bg || "#ffffff"} onChange={(e) => apply({ backgroundColor: e.target.value })} className="h-9 w-full rounded border border-border cursor-pointer" />
      </div>
      <div>
        <Label className="text-xs">Opacity: {Math.round(opacity * 100)}%</Label>
        <Slider min={0} max={1} step={0.05} value={[opacity]} onValueChange={([v]) => apply({ opacity: v })} />
      </div>
    </>
  );
}

function ImageProps({ canvasRef, obj }: { canvasRef: Props["canvasRef"]; obj: fabric.Image }) {
  const w = Math.round((obj.width ?? 0) * (obj.scaleX ?? 1));
  const h = Math.round((obj.height ?? 0) * (obj.scaleY ?? 1));
  const [linked, setLinked] = useState(true);
  const opacity = obj.opacity ?? 1;
  const stroke = (obj.stroke as string) ?? "#000000";
  const strokeWidth = obj.strokeWidth ?? 0;

  const apply = (patch: Parameters<NonNullable<typeof canvasRef.current>["updateSelectedImage"]>[0]) =>
    canvasRef.current?.updateSelectedImage(patch);

  return (
    <>
      <div className="flex gap-2 items-end">
        <div className="flex-1">
          <Label className="text-xs">Width</Label>
          <Input type="number" value={w} onChange={(e) => {
            const nw = Number(e.target.value) || 1;
            const ratio = h / w;
            apply({ width: nw, ...(linked ? { height: Math.round(nw * ratio) } : {}) });
          }} />
        </div>
        <Button size="sm" variant={linked ? "default" : "outline"} onClick={() => setLinked(!linked)}>
          {linked ? "🔗" : "🔓"}
        </Button>
        <div className="flex-1">
          <Label className="text-xs">Height</Label>
          <Input type="number" value={h} onChange={(e) => {
            const nh = Number(e.target.value) || 1;
            const ratio = w / h;
            apply({ height: nh, ...(linked ? { width: Math.round(nh * ratio) } : {}) });
          }} />
        </div>
      </div>
      <div>
        <Label className="text-xs">Opacity: {Math.round(opacity * 100)}%</Label>
        <Slider min={0} max={1} step={0.05} value={[opacity]} onValueChange={([v]) => apply({ opacity: v })} />
      </div>
      <div>
        <Label className="text-xs">Border width: {strokeWidth}px</Label>
        <Slider min={0} max={20} step={1} value={[strokeWidth]} onValueChange={([v]) => apply({ strokeWidth: v })} />
      </div>
      <div>
        <Label className="text-xs">Border colour</Label>
        <input type="color" value={stroke} onChange={(e) => apply({ stroke: e.target.value })} className="h-9 w-full rounded border border-border cursor-pointer" />
      </div>
    </>
  );
}

function ShapeProps({ canvasRef, obj }: { canvasRef: Props["canvasRef"]; obj: fabric.Object }) {
  const fill = (obj.fill as string) ?? "#000000";
  const stroke = (obj.stroke as string) ?? "#000000";
  const strokeWidth = obj.strokeWidth ?? 0;
  const opacity = obj.opacity ?? 1;
  const rx = (obj as fabric.Rect).rx ?? 0;
  const apply = (patch: Parameters<NonNullable<typeof canvasRef.current>["updateSelectedShape"]>[0]) =>
    canvasRef.current?.updateSelectedShape(patch);

  return (
    <>
      <div>
        <Label className="text-xs">Fill</Label>
        <input type="color" value={fill} onChange={(e) => apply({ fill: e.target.value })} className="h-9 w-full rounded border border-border cursor-pointer" />
      </div>
      <div>
        <Label className="text-xs">Stroke</Label>
        <input type="color" value={stroke} onChange={(e) => apply({ stroke: e.target.value })} className="h-9 w-full rounded border border-border cursor-pointer" />
      </div>
      <div>
        <Label className="text-xs">Stroke width: {strokeWidth}px</Label>
        <Slider min={0} max={20} step={1} value={[strokeWidth]} onValueChange={([v]) => apply({ strokeWidth: v })} />
      </div>
      {obj.type === "rect" && (
        <div>
          <Label className="text-xs">Border radius: {rx}px</Label>
          <Slider min={0} max={60} step={1} value={[rx]} onValueChange={([v]) => apply({ rx: v, ry: v })} />
        </div>
      )}
      <div>
        <Label className="text-xs">Opacity: {Math.round(opacity * 100)}%</Label>
        <Slider min={0} max={1} step={0.05} value={[opacity]} onValueChange={([v]) => apply({ opacity: v })} />
      </div>
    </>
  );
}
