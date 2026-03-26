import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDepartment } from "@/lib/department-context";
import type { Department } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Palette, RefreshCw, Layers, ArrowRight, ExternalLink, ArrowLeft } from "lucide-react";
import { Link, useLocation } from "wouter";
import anthonyNolanLogo from "@assets/image_1773821307380.png";

interface StudioProject {
  id: string;
  name: string;
  description: string | null;
  brief: string | null;
  status: string;
  priority: string;
  tshirtSize: string | null;
  copyRequired: boolean;
  clientName: string | null;
  color: string | null;
  dueDate: string | null;
}

const STATUS_STEPS = ["not-started", "planning", "in-progress", "review", "completed"];

const STUDIO_STATUS_CONFIG: Record<string, { label: string; color: string; dot: string; step: number }> = {
  "not-started": { label: "Not started",  color: "bg-muted text-muted-foreground",                                        dot: "bg-muted-foreground", step: 1 },
  "planning":    { label: "Planning",      color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",     dot: "bg-blue-500",         step: 2 },
  "in-progress": { label: "In progress",   color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400", dot: "bg-amber-500",        step: 3 },
  "review":      { label: "In review",     color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400", dot: "bg-purple-500",  step: 4 },
  "completed":   { label: "Completed",     color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400", dot: "bg-green-500",        step: 5 },
};

function StatusPipeline({ current }: { current: string }) {
  const currentStep = STUDIO_STATUS_CONFIG[current]?.step ?? 1;
  return (
    <div className="flex items-center mt-3">
      {STATUS_STEPS.map((s, i) => {
        const cfg = STUDIO_STATUS_CONFIG[s];
        const done = cfg.step < currentStep;
        const active = cfg.step === currentStep;
        return (
          <div key={s} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              <div className={`h-1.5 w-full transition-colors ${done || active ? "bg-primary" : "bg-border"}`} />
              <span className={`text-[10px] mt-1 text-center leading-tight whitespace-nowrap px-0.5
                ${active ? "font-semibold text-foreground" : done ? "text-muted-foreground" : "text-muted-foreground/50"}`}>
                {cfg.label}
              </span>
            </div>
            {i < STATUS_STEPS.length - 1 && (
              <div className={`h-1.5 w-3 flex-shrink-0 transition-colors ${done ? "bg-primary" : "bg-border"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function StudioStatusBadge({ status }: { status: string }) {
  const cfg = STUDIO_STATUS_CONFIG[status] ?? { label: status, color: "bg-muted text-muted-foreground", dot: "bg-muted-foreground", step: 0 };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium ${cfg.color}`}>
      <span className={`h-1.5 w-1.5 rounded-full flex-shrink-0 ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

function BriefCard({ project }: { project: StudioProject }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card className="border-border" data-testid={`card-brief-${project.id}`}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold" data-testid={`text-brief-name-${project.id}`}>{project.name}</p>
            {project.description && (
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{project.description}</p>
            )}
          </div>
          <div className="flex-shrink-0 flex items-center gap-2">
            {project.tshirtSize && (
              <span className="text-xs border border-border px-1.5 py-0.5 text-muted-foreground font-medium">{project.tshirtSize}</span>
            )}
            <StudioStatusBadge status={project.status} />
          </div>
        </div>

        <StatusPipeline current={project.status} />

        {project.brief && (
          <div className="mt-3">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              data-testid={`button-expand-brief-${project.id}`}
            >
              <ArrowRight className={`h-3 w-3 transition-transform ${expanded ? "rotate-90" : ""}`} />
              {expanded ? "Hide brief details" : "View brief details"}
            </button>
            {expanded && (
              <pre className="mt-2 text-xs text-muted-foreground whitespace-pre-wrap font-sans bg-muted/40 border border-border p-3 max-h-64 overflow-y-auto">
                {project.brief}
              </pre>
            )}
          </div>
        )}

        {project.priority && (
          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
            <span className="text-xs text-muted-foreground capitalize">{project.priority} priority</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function MyBriefs() {
  const { selectedDeptId, currentUser } = useDepartment();
  const [, navigate] = useLocation();

  const { data: departments } = useQuery<Department[]>({
    queryKey: ["/api/departments"],
  });

  const currentDept = departments?.find((d) => d.id === selectedDeptId);
  const firstName = currentUser?.name?.split(" ")[0] ?? null;

  const { data: studioBriefs, isLoading, refetch, isRefetching } = useQuery<StudioProject[]>({
    queryKey: ["/api/studio-briefs", currentDept?.name],
    queryFn: async () => {
      if (!currentDept?.name) return [];
      const res = await fetch(`/api/studio-briefs?clientName=${encodeURIComponent(currentDept.name)}`);
      if (!res.ok) throw new Error("Failed to fetch studio briefs");
      return res.json();
    },
    enabled: !!currentDept?.name,
    staleTime: 30_000,
  });

  const active = studioBriefs?.filter((p) => p.status !== "completed") ?? [];
  const completed = studioBriefs?.filter((p) => p.status === "completed") ?? [];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="flex items-center justify-between gap-3 px-6 py-4 border-b bg-background sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate("/home")}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            data-testid="button-back-home"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </button>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-2">
            <img src={anthonyNolanLogo} alt="Anthony Nolan" className="h-6 w-6 rounded object-cover" />
            <span className="text-sm font-semibold font-heading">My Studio Briefs</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isRefetching}
            className="gap-1.5"
            data-testid="button-refresh-briefs"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRefetching ? "animate-spin" : ""}`} />
            Refresh
          </Button>
          <Link href="/studio-brief">
            <Button size="sm" className="gap-1.5" data-testid="button-new-brief">
              <Palette className="h-3.5 w-3.5" />
              New brief
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex-1 p-6 max-w-3xl mx-auto w-full space-y-6">
        {firstName && currentDept && (
          <div>
            <h1 className="text-2xl font-semibold font-heading" data-testid="text-briefs-title">
              Hi {firstName}, here are your briefs
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {currentDept.name} · updated live from the Studio Planner
            </p>
          </div>
        )}

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="p-5 space-y-3">
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-3 w-full mt-4" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : !studioBriefs || studioBriefs.length === 0 ? (
          <Card>
            <CardContent className="py-20 text-center">
              <Layers className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-30" />
              <h2 className="text-lg font-semibold font-heading mb-2">No briefs yet</h2>
              <p className="text-sm text-muted-foreground mb-6 max-w-sm mx-auto">
                When you send a brief to the Studio, it will appear here and you'll be able to track its progress.
              </p>
              <Link href="/studio-brief">
                <Button className="gap-2" data-testid="button-send-first-brief">
                  <Palette className="h-4 w-4" />
                  Send your first brief
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {active.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Active ({active.length})
                </h2>
                {active.map((project) => (
                  <BriefCard key={project.id} project={project} />
                ))}
              </div>
            )}

            {completed.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Completed ({completed.length})
                </h2>
                <div className="space-y-3 opacity-60">
                  {completed.map((project) => (
                    <BriefCard key={project.id} project={project} />
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-center pt-2">
              <a
                href="https://studio-planner-anthony.replit.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-studio-planner"
              >
                <ExternalLink className="h-3 w-3" />
                View in Studio Planner
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
