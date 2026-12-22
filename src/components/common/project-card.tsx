import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SmartLink } from "@/components/common/smart-link";
import { HuggingFaceIcon, SubstackIcon } from "@/components/common/brand-icons";
import { ArrowRight, ExternalLink, FileText, Github } from "lucide-react";
import type { LabelledLink, Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

function LinkIcon({ link: { label, href } }: { link: LabelledLink }) {
  const className = "mr-2 h-5 w-5";
  if (href.startsWith("/")) return <ArrowRight className={className} />;
  if (href.includes("github.com")) return <Github className={className} />;
  if (href.includes("huggingface.co")) return <HuggingFaceIcon className={className} />;
  if (href.includes("substack.com")) return <SubstackIcon className={className} />;
  if (label === "Paper") return <FileText className={className} />;
  return <ExternalLink className={className} />;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="glass-card border-border transition-colors hover:border-primary/50 group h-full flex flex-col py-8">
      <CardHeader className="pb-4 px-8">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:justify-between">
          <CardTitle className="text-2xl leading-tight md:text-3xl md:leading-tight transition-colors group-hover:text-primary">
            {project.title}
          </CardTitle>
          {project.status && (
            <Badge
              variant="outline"
              className="shrink-0 text-sm border-primary/30 text-primary"
            >
              {project.status}
            </Badge>
          )}
        </div>
        {project.authors && (
          <p className="text-sm text-muted-foreground">{project.authors}</p>
        )}
      </CardHeader>
      <CardContent className="flex flex-col flex-1 px-8">
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed flex-1">
          {project.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="bg-muted text-sm">
              {tag}
            </Badge>
          ))}
        </div>
        {project.links && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <Button key={link.label} asChild variant="ghost" size="lg">
                <SmartLink href={link.href}>
                  <LinkIcon link={link} />
                  {link.label}
                </SmartLink>
              </Button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
