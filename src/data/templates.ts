export type TemplateOrientation = "landscape" | "portrait";
export type TemplateCategory = "assistance-dog" | "employee" | "membership" | "event" | "blank";

export interface CardTemplate {
  id: string;
  name: string;
  category: TemplateCategory;
  orientation: TemplateOrientation;
  bg: string; // hex
  accent: string; // hex
  fields: Array<"name" | "id" | "role" | "org" | "dogName" | "handler" | "emergency" | "department" | "date">;
  /** Short tagline shown on thumbnail */
  tagline: string;
}

export const TEMPLATES: CardTemplate[] = [
  {
    id: "assistance-dog-id",
    name: "Assistance Dog ID",
    category: "assistance-dog",
    orientation: "landscape",
    bg: "#FFFFFF",
    accent: "#C8102E",
    fields: ["name", "id", "dogName", "handler", "emergency"],
    tagline: "ASSISTANCE DOG",
  },
  {
    id: "assistance-handler",
    name: "Assistance Dog Handler",
    category: "assistance-dog",
    orientation: "landscape",
    bg: "#0F3460",
    accent: "#FFFFFF",
    fields: ["name", "id", "handler", "emergency"],
    tagline: "HANDLER ID",
  },
  {
    id: "ptsd-assistance",
    name: "PTSD Assistance Dog",
    category: "assistance-dog",
    orientation: "landscape",
    bg: "#1A1A2E",
    accent: "#E94560",
    fields: ["name", "id", "dogName", "handler", "emergency"],
    tagline: "PTSD ASSISTANCE",
  },
  {
    id: "emotional-support",
    name: "Emotional Support Dog",
    category: "assistance-dog",
    orientation: "landscape",
    bg: "#F2EDE4",
    accent: "#7A4E2D",
    fields: ["name", "id", "dogName", "handler"],
    tagline: "ESA",
  },
  {
    id: "dog-in-training",
    name: "Dog in Training",
    category: "assistance-dog",
    orientation: "landscape",
    bg: "#FFFFFF",
    accent: "#F59E0B",
    fields: ["name", "id", "dogName", "handler"],
    tagline: "IN TRAINING",
  },
  {
    id: "employee-id",
    name: "Employee ID",
    category: "employee",
    orientation: "portrait",
    bg: "#FFFFFF",
    accent: "#1A1A2E",
    fields: ["name", "id", "role", "org", "department"],
    tagline: "EMPLOYEE",
  },
  {
    id: "membership",
    name: "Membership Card",
    category: "membership",
    orientation: "landscape",
    bg: "#0B0B0F",
    accent: "#C9A961",
    fields: ["name", "id", "org"],
    tagline: "MEMBER",
  },
  {
    id: "event-pass",
    name: "Event Access Pass",
    category: "event",
    orientation: "landscape",
    bg: "#E94560",
    accent: "#1A1A2E",
    fields: ["name", "role", "org", "date"],
    tagline: "ALL ACCESS",
  },
  {
    id: "student-id",
    name: "Student ID",
    category: "employee",
    orientation: "portrait",
    bg: "#FFFFFF",
    accent: "#0F3460",
    fields: ["name", "id", "org", "date"],
    tagline: "STUDENT",
  },
  {
    id: "volunteer-id",
    name: "Volunteer ID",
    category: "membership",
    orientation: "portrait",
    bg: "#FFFFFF",
    accent: "#10B981",
    fields: ["name", "id", "role", "org"],
    tagline: "VOLUNTEER",
  },
  {
    id: "press-id",
    name: "Press ID",
    category: "event",
    orientation: "landscape",
    bg: "#1A1A2E",
    accent: "#FFFFFF",
    fields: ["name", "id", "org", "role"],
    tagline: "PRESS",
  },
  {
    id: "blank",
    name: "Blank Canvas",
    category: "blank",
    orientation: "landscape",
    bg: "#FFFFFF",
    accent: "#1A1A2E",
    fields: [],
    tagline: "CUSTOM",
  },
];

export const CATEGORY_LABELS: Record<TemplateCategory | "all", string> = {
  all: "All",
  "assistance-dog": "Assistance Dog",
  employee: "Employee ID",
  membership: "Membership",
  event: "Event",
  blank: "Custom Blank",
};
