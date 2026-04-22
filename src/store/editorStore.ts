import { create } from "zustand";
import type { CardTemplate } from "@/data/templates";

export interface CardInfo {
  name: string;
  id: string;
  role: string;
  org: string;
  dogName: string;
  handler: string;
  emergency: string;
  department: string;
  date: string;
}

interface EditorState {
  template: CardTemplate | null;
  info: CardInfo;
  selectedKind: "text" | "image" | "shape" | null;
  selectedNonce: number; // bumped to force properties panel re-read
  hasEdits: boolean;
  setTemplate: (t: CardTemplate) => void;
  updateInfo: (patch: Partial<CardInfo>) => void;
  setSelected: (k: EditorState["selectedKind"]) => void;
  bumpSelected: () => void;
  markEdited: () => void;
  resetEdits: () => void;
}

const emptyInfo: CardInfo = {
  name: "",
  id: "",
  role: "",
  org: "",
  dogName: "",
  handler: "",
  emergency: "",
  department: "",
  date: "",
};

export const useEditorStore = create<EditorState>((set) => ({
  template: null,
  info: emptyInfo,
  selectedKind: null,
  selectedNonce: 0,
  hasEdits: false,
  setTemplate: (t) => set({ template: t, hasEdits: false, selectedKind: null }),
  updateInfo: (patch) =>
    set((s) => ({ info: { ...s.info, ...patch }, hasEdits: true })),
  setSelected: (k) => set((s) => ({ selectedKind: k, selectedNonce: s.selectedNonce + 1 })),
  bumpSelected: () => set((s) => ({ selectedNonce: s.selectedNonce + 1 })),
  markEdited: () => set({ hasEdits: true }),
  resetEdits: () => set({ hasEdits: false }),
}));
