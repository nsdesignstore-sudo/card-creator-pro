import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { TEMPLATES, type CardTemplate } from "@/data/templates";
import { useEditorStore } from "@/store/editorStore";
import { Hero } from "@/components/marketing/Hero";
import { TemplatePicker } from "@/components/marketing/TemplatePicker";
import { EditorSection } from "@/components/editor/EditorSection";
import { OrderSection } from "@/components/marketing/OrderSection";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { Reviews } from "@/components/marketing/Reviews";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { Toaster } from "@/components/ui/sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NS Design ID Card Creator — Design Your ID Card Free" },
      {
        name: "description",
        content:
          "Design professional ID cards in your browser. Free PNG downloads (up to 10) or order printed PVC cards shipped from the UK. Assistance dog, employee, membership and event cards.",
      },
      { property: "og:title", content: "NS Design ID Card Creator — Design Your ID Card Free" },
      {
        property: "og:description",
        content:
          "Free in-browser ID card designer. 10 free downloads, then order professionally printed cards from the UK.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { template, setTemplate, hasEdits } = useEditorStore();
  const [pending, setPending] = useState<CardTemplate | null>(null);

  // Pick a default template on mount so editor is always available after scroll
  useEffect(() => {
    if (!template) setTemplate(TEMPLATES[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePick = (t: CardTemplate) => {
    if (template && t.id !== template.id && hasEdits) {
      setPending(t);
      return;
    }
    setTemplate(t);
    requestAnimationFrame(() => {
      document.getElementById("editor")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const startDesigning = () => {
    document.getElementById("templates")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <SiteHeader onStart={startDesigning} />
      <Hero onStart={startDesigning} />
      <TemplatePicker selectedId={template?.id ?? null} onSelect={handlePick} />
      {template && <EditorSection key={template.id} template={template} />}
      <OrderSection templateName={template?.name ?? "Custom"} />
      <HowItWorks />
      <Reviews />
      <SiteFooter />
      <Toaster position="bottom-right" richColors />

      <AlertDialog open={!!pending} onOpenChange={(o) => !o && setPending(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Switch templates?</AlertDialogTitle>
            <AlertDialogDescription>
              Switching templates will clear your current design. Continue?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (pending) {
                  setTemplate(pending);
                  setPending(null);
                  requestAnimationFrame(() => {
                    document.getElementById("editor")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  });
                }
              }}
            >
              Yes, switch
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
