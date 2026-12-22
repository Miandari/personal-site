import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { UpdatesList } from "@/components/common/updates-list";
import { Button } from "@/components/ui/button";
import { UPDATES } from "@/lib/updates";

export function UpdatesSection() {
  return (
    <SectionWrapper id="updates" title="Updates">
      <div className="max-w-4xl mx-auto">
        <UpdatesList updates={UPDATES.slice(0, 4)} />
        <div className="mt-8 flex justify-center">
          <Button asChild variant="outline" size="lg" className="hover:border-primary/50 hover:bg-primary/5">
            <Link href="/updates">
              All updates
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
