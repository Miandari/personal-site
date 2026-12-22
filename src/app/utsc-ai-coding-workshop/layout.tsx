import { TopBar } from "@/components/layout/top-bar";
import { WORKSHOP } from "./content";

export default function WorkshopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      {children}

      <footer className="border-t border-border">
        <p className="mx-auto max-w-[1224px] px-6 py-8 text-sm text-muted-foreground">
          Questions?{" "}
          <a
            href={`mailto:${WORKSHOP.contactEmail}`}
            className="text-foreground underline underline-offset-4 hover:text-primary"
          >
            {WORKSHOP.contactEmail}
          </a>
        </p>
      </footer>
    </div>
  );
}
