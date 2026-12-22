import { SectionWrapper } from "@/components/layout/section-wrapper";
import { ProjectCard } from "@/components/common/project-card";
import { RESEARCH } from "@/lib/constants";

export function ResearchSection() {
  return (
    <SectionWrapper id="research" title="Research">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {RESEARCH.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
}
