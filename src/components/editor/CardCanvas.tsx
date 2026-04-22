import { fabric } from "fabric";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { CardTemplate } from "@/data/templates";

export interface CardCanvasHandle {
  getCanvas: () => fabric.Canvas | null;
  exportPNG: (opts: { watermark: boolean }) => string | null;
  addText: (text: string, opts?: Partial<fabric.ITextOptions>) => void;
  addImageFromDataUrl: (dataUrl: string, fitBox?: { w: number; h: number }) => void;
  addRect: (color: string) => void;
  addCircle: (color: string) => void;
  addLine: (color: string) => void;
  setBackground: (color: string) => void;
  setBackgroundImage: (dataUrl: string) => void;
  deleteSelected: () => void;
  updateSelectedText: (patch: Partial<fabric.ITextOptions>) => void;
  updateSelectedImage: (patch: { width?: number; height?: number; opacity?: number; strokeWidth?: number; stroke?: string; rx?: number; ry?: number }) => void;
  updateSelectedShape: (patch: { fill?: string; stroke?: string; strokeWidth?: number; rx?: number; ry?: number; opacity?: number }) => void;
  loadTemplate: (template: CardTemplate) => void;
  updateInfoText: (key: string, value: string) => void;
}

interface Props {
  template: CardTemplate;
  onSelection: (kind: "text" | "image" | "shape" | null) => void;
  onEdited: () => void;
  zoom: number;
}

const FONT_DEFAULT = "Inter";

function dimsForOrientation(o: CardTemplate["orientation"]) {
  return o === "landscape" ? { w: 1050, h: 660 } : { w: 660, h: 1050 };
}

function classifySelected(obj: fabric.Object | null | undefined): "text" | "image" | "shape" | null {
  if (!obj) return null;
  if (obj.type === "i-text" || obj.type === "textbox" || obj.type === "text") return "text";
  if (obj.type === "image") return "image";
  return "shape";
}

export const CardCanvas = forwardRef<CardCanvasHandle, Props>(function CardCanvas(
  { template, onSelection, onEdited, zoom },
  ref,
) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);
  const fabricRef = useRef<fabric.Canvas | null>(null);
  const [stageSize, setStageSize] = useState({ w: 0, h: 0 });

  // Track named info-text objects so we can update by key
  const infoMapRef = useRef<Map<string, fabric.IText>>(new Map());

  // Initialise once
  useLayoutEffect(() => {
    if (!canvasElRef.current) return;
    const dims = dimsForOrientation(template.orientation);
    const canvas = new fabric.Canvas(canvasElRef.current, {
      width: dims.w,
      height: dims.h,
      backgroundColor: template.bg,
      preserveObjectStacking: true,
      selection: true,
    });
    fabricRef.current = canvas;

    const handleSel = () => {
      const active = canvas.getActiveObject();
      onSelection(classifySelected(active));
    };
    const handleClear = () => onSelection(null);
    const handleMod = () => onEdited();

    canvas.on("selection:created", handleSel);
    canvas.on("selection:updated", handleSel);
    canvas.on("selection:cleared", handleClear);
    canvas.on("object:modified", handleMod);
    canvas.on("object:added", handleMod);

    return () => {
      canvas.dispose();
      fabricRef.current = null;
      infoMapRef.current.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Recompute responsive scaling
  useEffect(() => {
    function compute() {
      if (!wrapRef.current) return;
      const dims = dimsForOrientation(template.orientation);
      const parentW = wrapRef.current.clientWidth;
      // Fit width with margin, then apply zoom multiplier
      const baseScale = Math.min(1, (parentW - 32) / dims.w);
      const scale = baseScale * zoom;
      setStageSize({ w: dims.w * scale, h: dims.h * scale });
      const c = fabricRef.current;
      if (c) {
        c.setZoom(scale);
        c.setWidth(dims.w * scale);
        c.setHeight(dims.h * scale);
        c.renderAll();
      }
    }
    compute();
    const ro = new ResizeObserver(compute);
    if (wrapRef.current) ro.observe(wrapRef.current);
    window.addEventListener("resize", compute);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", compute);
    };
  }, [template.orientation, zoom]);

  // Build template content
  const buildTemplate = (tpl: CardTemplate) => {
    const c = fabricRef.current;
    if (!c) return;
    c.clear();
    infoMapRef.current.clear();
    const dims = dimsForOrientation(tpl.orientation);
    c.setBackgroundColor(tpl.bg, c.renderAll.bind(c));

    const isLandscape = tpl.orientation === "landscape";
    const W = dims.w;
    const H = dims.h;

    if (tpl.id === "blank") {
      c.renderAll();
      return;
    }

    // Top accent bar
    const bar = new fabric.Rect({
      left: 0,
      top: 0,
      width: W,
      height: isLandscape ? 110 : 140,
      fill: tpl.accent,
      selectable: true,
    });
    c.add(bar);

    // Tagline
    const tagline = new fabric.IText(tpl.tagline, {
      left: 40,
      top: isLandscape ? 28 : 40,
      fontFamily: FONT_DEFAULT,
      fontSize: isLandscape ? 38 : 46,
      fontWeight: "900",
      fill: contrastOn(tpl.accent),
      charSpacing: 200,
    });
    c.add(tagline);

    // Photo placeholder (left)
    const photoSize = isLandscape ? { w: 220, h: 280 } : { w: 260, h: 320 };
    const photo = new fabric.Rect({
      left: 50,
      top: isLandscape ? 160 : 200,
      width: photoSize.w,
      height: photoSize.h,
      fill: "#E5E7EB",
      stroke: "#9CA3AF",
      strokeWidth: 2,
      strokeDashArray: [8, 6],
      rx: 6,
      ry: 6,
    });
    const photoLabel = new fabric.IText("PHOTO", {
      left: 50 + photoSize.w / 2,
      top: (isLandscape ? 160 : 200) + photoSize.h / 2,
      originX: "center",
      originY: "center",
      fontFamily: FONT_DEFAULT,
      fontSize: 22,
      fontWeight: "600",
      fill: "#6B7280",
      charSpacing: 200,
    });
    c.add(photo);
    c.add(photoLabel);

    // Right-side info text fields
    const baseLeft = 50 + photoSize.w + 40;
    const baseTop = isLandscape ? 160 : 200;
    let cursorY = baseTop;

    const addField = (key: string, label: string, value: string, big = false) => {
      const lbl = new fabric.IText(label.toUpperCase(), {
        left: baseLeft,
        top: cursorY,
        fontFamily: FONT_DEFAULT,
        fontSize: 16,
        fontWeight: "600",
        fill: "#6B7280",
        charSpacing: 200,
      });
      cursorY += 22;
      const val = new fabric.IText(value, {
        left: baseLeft,
        top: cursorY,
        fontFamily: FONT_DEFAULT,
        fontSize: big ? 38 : 24,
        fontWeight: big ? "800" : "600",
        fill: "#1A1A2E",
      });
      (val as fabric.IText & { __infoKey?: string }).__infoKey = key;
      infoMapRef.current.set(key, val);
      cursorY += big ? 50 : 36;
      c.add(lbl);
      c.add(val);
    };

    if (tpl.fields.includes("name")) addField("name", "Name", "Your Name", true);
    if (tpl.fields.includes("dogName")) addField("dogName", "Dog Name", "Buddy");
    if (tpl.fields.includes("handler")) addField("handler", "Handler", "Handler Name");
    if (tpl.fields.includes("role")) addField("role", "Role", "Role / Title");
    if (tpl.fields.includes("department")) addField("department", "Department", "Department");
    if (tpl.fields.includes("org")) addField("org", "Organisation", "Organisation");
    if (tpl.fields.includes("id")) addField("id", "ID Number", "ID-000000");
    if (tpl.fields.includes("emergency")) addField("emergency", "Emergency", "+44 0000 000000");
    if (tpl.fields.includes("date")) addField("date", "Valid", "01 / 2026");

    c.renderAll();
  };

  // Load template when template id changes
  useEffect(() => {
    buildTemplate(template);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [template.id]);

  useImperativeHandle(ref, () => ({
    getCanvas: () => fabricRef.current,
    exportPNG: ({ watermark }) => {
      const c = fabricRef.current;
      if (!c) return null;
      // Save current zoom
      const prevZoom = c.getZoom();
      c.setZoom(1);
      const dims = dimsForOrientation(template.orientation);
      c.setWidth(dims.w);
      c.setHeight(dims.h);

      let wmTexts: fabric.Object[] = [];
      if (watermark) {
        // Tile diagonal text
        const cols = 4;
        const rows = 6;
        for (let r = 0; r < rows; r++) {
          for (let col = 0; col < cols; col++) {
            const t = new fabric.Text("NS DESIGN · PREVIEW · nsdesignidcards.com", {
              left: (col * dims.w) / cols,
              top: (r * dims.h) / rows,
              fontFamily: FONT_DEFAULT,
              fontSize: 22,
              fill: "rgba(20,20,30,0.18)",
              angle: -28,
              selectable: false,
              evented: false,
            });
            wmTexts.push(t);
            c.add(t);
          }
        }
        const big = new fabric.Text("PREVIEW", {
          left: dims.w / 2,
          top: dims.h / 2,
          originX: "center",
          originY: "center",
          fontFamily: FONT_DEFAULT,
          fontSize: 180,
          fontWeight: "900",
          fill: "rgba(233,69,96,0.22)",
          angle: -15,
          selectable: false,
          evented: false,
        });
        wmTexts.push(big);
        c.add(big);
      }
      c.renderAll();
      const url = c.toDataURL({ format: "png", quality: 1, multiplier: 2 });
      // Cleanup watermark
      wmTexts.forEach((o) => c.remove(o));
      // restore zoom
      c.setZoom(prevZoom);
      c.setWidth(dims.w * prevZoom);
      c.setHeight(dims.h * prevZoom);
      c.renderAll();
      return url;
    },
    addText: (text, opts) => {
      const c = fabricRef.current;
      if (!c) return;
      const t = new fabric.IText(text, {
        left: 80,
        top: 80,
        fontFamily: FONT_DEFAULT,
        fontSize: 28,
        fill: "#1A1A2E",
        ...opts,
      });
      c.add(t);
      c.setActiveObject(t);
      c.renderAll();
    },
    addImageFromDataUrl: (dataUrl, fitBox) => {
      const c = fabricRef.current;
      if (!c) return;
      fabric.Image.fromURL(dataUrl, (img) => {
        const targetW = fitBox?.w ?? 240;
        const targetH = fitBox?.h ?? 240;
        const scale = Math.min(targetW / (img.width || 1), targetH / (img.height || 1));
        img.set({ left: 100, top: 120, scaleX: scale, scaleY: scale });
        c.add(img);
        c.setActiveObject(img);
        c.renderAll();
      });
    },
    addRect: (color) => {
      const c = fabricRef.current;
      if (!c) return;
      const r = new fabric.Rect({ left: 100, top: 100, width: 200, height: 120, fill: color, rx: 6, ry: 6 });
      c.add(r);
      c.setActiveObject(r);
      c.renderAll();
    },
    addCircle: (color) => {
      const c = fabricRef.current;
      if (!c) return;
      const cir = new fabric.Circle({ left: 100, top: 100, radius: 60, fill: color });
      c.add(cir);
      c.setActiveObject(cir);
      c.renderAll();
    },
    addLine: (color) => {
      const c = fabricRef.current;
      if (!c) return;
      const l = new fabric.Line([50, 100, 350, 100], { stroke: color, strokeWidth: 4 });
      c.add(l);
      c.setActiveObject(l);
      c.renderAll();
    },
    setBackground: (color) => {
      const c = fabricRef.current;
      if (!c) return;
      c.setBackgroundColor(color, c.renderAll.bind(c));
    },
    setBackgroundImage: (dataUrl) => {
      const c = fabricRef.current;
      if (!c) return;
      fabric.Image.fromURL(dataUrl, (img) => {
        const dims = dimsForOrientation(template.orientation);
        const scale = Math.max(dims.w / (img.width || 1), dims.h / (img.height || 1));
        img.set({ scaleX: scale, scaleY: scale, originX: "left", originY: "top" });
        c.setBackgroundImage(img, c.renderAll.bind(c));
      });
    },
    deleteSelected: () => {
      const c = fabricRef.current;
      if (!c) return;
      const objs = c.getActiveObjects();
      objs.forEach((o) => c.remove(o));
      c.discardActiveObject();
      c.renderAll();
      onSelection(null);
    },
    updateSelectedText: (patch) => {
      const c = fabricRef.current;
      const obj = c?.getActiveObject() as fabric.IText | undefined;
      if (!c || !obj) return;
      obj.set(patch as Partial<fabric.IText>);
      obj.setCoords();
      c.renderAll();
    },
    updateSelectedImage: (patch) => {
      const c = fabricRef.current;
      const obj = c?.getActiveObject() as fabric.Image | undefined;
      if (!c || !obj || obj.type !== "image") return;
      if (patch.width != null) {
        obj.scaleX = patch.width / (obj.width || 1);
      }
      if (patch.height != null) {
        obj.scaleY = patch.height / (obj.height || 1);
      }
      if (patch.opacity != null) obj.set("opacity", patch.opacity);
      if (patch.strokeWidth != null) obj.set("strokeWidth", patch.strokeWidth);
      if (patch.stroke != null) obj.set("stroke", patch.stroke);
      obj.setCoords();
      c.renderAll();
    },
    updateSelectedShape: (patch) => {
      const c = fabricRef.current;
      const obj = c?.getActiveObject();
      if (!c || !obj) return;
      obj.set(patch as Partial<fabric.Object>);
      obj.setCoords();
      c.renderAll();
    },
    loadTemplate: (tpl) => buildTemplate(tpl),
    updateInfoText: (key, value) => {
      const c = fabricRef.current;
      if (!c) return;
      const t = infoMapRef.current.get(key);
      if (!t) return;
      t.set("text", value || placeholderFor(key));
      c.renderAll();
    },
  }));

  return (
    <div ref={wrapRef} className="w-full flex items-center justify-center px-4 py-6">
      <div
        className="relative bg-white rounded-xl shadow-card overflow-hidden"
        style={{ width: stageSize.w || "auto", height: stageSize.h || "auto" }}
      >
        <canvas ref={canvasElRef} />
        <div className="preview-watermark" aria-hidden="true" />
      </div>
    </div>
  );
});

function placeholderFor(key: string): string {
  switch (key) {
    case "name": return "Your Name";
    case "id": return "ID-000000";
    case "role": return "Role / Title";
    case "org": return "Organisation";
    case "dogName": return "Buddy";
    case "handler": return "Handler Name";
    case "emergency": return "+44 0000 000000";
    case "department": return "Department";
    case "date": return "01 / 2026";
    default: return " ";
  }
}

function contrastOn(hex: string): string {
  // Return white or near-black depending on background luminance
  const h = hex.replace("#", "");
  if (h.length !== 6) return "#FFFFFF";
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.6 ? "#1A1A2E" : "#FFFFFF";
}
