import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Plus, FileText, Palette, Mail, Globe, Trash2, Calendar,
  Copy, Clock, CheckCircle2, AlertCircle, HelpCircle, Pencil,
  Ban, Layers, ArrowRight, RefreshCw,
} from "lucide-react";
import { StudioBriefDialog } from "@/components/studio-brief-dialog";
import { Link } from "wouter";
import { useDepartment } from "@/lib/department-context";
import type { Submission, Department, PlanningDeadline } from "@shared/schema";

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

function getNextDeadline(deadlines: PlanningDeadline[]): PlanningDeadline | null {
  const now = new Date();
  const upcoming = deadlines
    .filter((d) => new Date(d.deadlineDate) > now && d.isActive)
    .sort((a, b) => new Date(a.deadlineDate).getTime() - new Date(b.deadlineDate).getTime());
  return upcoming[0] || null;
}

function getDaysUntil(date: Date): number {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

const STUDIO_STATUS_CONFIG: Record<string, { label: string; color: string; dot: string }> = {
  "not-started": { label: "Not started", color: "bg-muted text-muted-foreground", dot: "bg-muted-foreground" },
  "planning":    { label: "Planning",     color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400", dot: "bg-blue-500" },
  "in-progress": { label: "In progress",  color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400", dot: "bg-amber-500" },
  "review":      { label: "In review",    color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400", dot: "bg-purple-500" },
  "completed":   { label: "Completed",    color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400", dot: "bg-green-500" },
};

function StudioStatusBadge({ status }: { status: string }) {
  const cfg = STUDIO_STATUS_CONFIG[status] ?? { label: status, color: "bg-muted text-muted-foreground", dot: "bg-muted-foreground" };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium ${cfg.color}`}>
      <span className={`h-1.5 w-1.5 rounded-full flex-shrink-0 ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

function functionIcon(fn: string) {
  if (fn === "Studio") return <Palette className="h-3 w-3" />;
  if (fn === "Email") return <Mail className="h-3 w-3" />;
  if (fn === "Web") return <Globe className="h-3 w-3" />;
  return null;
}

function getFirstName(fullName: string): string {
  return fullName.split(" ")[0];
}

export default function DepartmentHome() {
  const { selectedDeptId, currentUser } = useDepartment();
  const [, navigate] = useLocation();
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const { toast } = useToast();

  const { data: allSubmissions, isLoading: subsLoading } = useQuery<Submission[]>({
    queryKey: ["/api/submissions"],
  });

  const { data: departments, isLoading: deptsLoading } = useQuery<Department[]>({
    queryKey: ["/api/departments"],
  });

  const { data: deadlines } = useQuery<PlanningDeadline[]>({
    queryKey: ["/api/deadlines/active"],
  });

  const currentDept = departments?.find((d) => d.id === selectedDeptId);

  const { data: studioBriefs, isLoading: studioLoading, refetch: refetchStudio } = useQuery<StudioProject[]>({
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

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/submissions/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
      toast({ title: "Deleted", description: "Submission has been removed." });
      setSelectedSubmission(null);
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const isLoading = subsLoading || deptsLoading;

  const submissions = allSubmissions
    ?.filter((s) => s.departmentId === selectedDeptId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    ?? [];

  const confirmedCount = submissions.filter((s) => s.status === "Confirmed").length;
  const tentativeCount = submissions.filter((s) => s.status === "Tentative").length;
  const pendingApproval = submissions.filter((s) => s.approvalStatus === "pending");
  const sentBack = submissions.filter((s) => s.approvalStatus === "sent_back");
  const denied = submissions.filter((s) => s.approvalStatus === "denied");
  const approvedSubmissions = submissions.filter((s) => s.approvalStatus === "approved" || !s.approvalStatus);

  const nextDeadline = deadlines ? getNextDeadline(deadlines) : null;
  const daysUntilDeadline = nextDeadline ? getDaysUntil(new Date(nextDeadline.deadlineDate)) : null;

  const displayName = currentUser?.name ? getFirstName(currentUser.name) : currentDept?.name ?? "there";

  const activeStudio = studioBriefs?.filter((p) => p.status !== "completed") ?? [];
  const completedStudio = studioBriefs?.filter((p) => p.status === "completed") ?? [];

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-semibold font-heading" data-testid="text-dept-home-title">
            Hi, {displayName} 👋
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {currentDept?.name} · {currentDept?.division}
          </p>
        </div>
        <Link href="/submit">
          <Button data-testid="button-new-request">
            <Plus className="h-4 w-4 mr-2" />
            New Request
          </Button>
        </Link>
      </div>

      {nextDeadline && daysUntilDeadline !== null && (
        <Card className={daysUntilDeadline <= 7 ? "border-destructive/30 bg-destructive/5" : "border-primary/20 bg-primary/5"}>
          <CardContent className="p-4 flex items-center gap-4 flex-wrap">
            <div className={`flex h-10 w-10 items-center justify-center rounded-md flex-shrink-0 ${daysUntilDeadline <= 7 ? "bg-destructive/10" : "bg-primary/10"}`}>
              <Clock className={`h-5 w-5 ${daysUntilDeadline <= 7 ? "text-destructive" : "text-primary"}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium" data-testid="text-deadline-title">
                {nextDeadline.quarter} {nextDeadline.financialYear} submissions due
              </p>
              <p className="text-xs text-muted-foreground">
                {daysUntilDeadline <= 0
                  ? "Deadline has passed — new requests will need approval"
                  : daysUntilDeadline === 1
                  ? "Due tomorrow! Submit your requests today to guarantee scheduling"
                  : `${daysUntilDeadline} days remaining to submit without needing approval`
                }
              </p>
              {nextDeadline.description && (
                <p className="text-xs text-muted-foreground mt-1">{nextDeadline.description}</p>
              )}
            </div>
            <div className="text-right flex-shrink-0">
              <p className={`text-lg font-semibold font-heading ${daysUntilDeadline <= 7 ? "text-destructive" : "text-primary"}`}>
                {new Date(nextDeadline.deadlineDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold font-heading" data-testid="text-dept-total">{submissions.length}</p>
            <p className="text-xs text-muted-foreground mt-1">Total requests</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold font-heading text-green-600 dark:text-green-400" data-testid="text-dept-confirmed">{confirmedCount}</p>
            <p className="text-xs text-muted-foreground mt-1">Confirmed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold font-heading text-amber-600 dark:text-amber-400" data-testid="text-dept-tentative">{tentativeCount}</p>
            <p className="text-xs text-muted-foreground mt-1">Tentative</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold font-heading text-blue-600 dark:text-blue-400">{pendingApproval.length}</p>
            <p className="text-xs text-muted-foreground mt-1">Awaiting approval</p>
          </CardContent>
        </Card>
      </div>

      {/* Studio Briefs */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold">Your studio briefs</h2>
            {studioBriefs && studioBriefs.length > 0 && (
              <span className="text-xs text-muted-foreground">({studioBriefs.length} total)</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => refetchStudio()}
            className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
            data-testid="button-refresh-studio"
          >
            <RefreshCw className="h-3 w-3" />
            Refresh
          </button>
        </div>

        {studioLoading ? (
          <div className="space-y-2">
            {[1, 2].map((i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-5 w-20 ml-auto" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : !studioBriefs || studioBriefs.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center">
              <Layers className="h-8 w-8 mx-auto mb-3 text-muted-foreground opacity-30" />
              <p className="text-sm text-muted-foreground">No studio briefs yet</p>
              <p className="text-xs text-muted-foreground mt-1">
                Briefs you send to the Studio will appear here with their current status.
              </p>
              <Link href="/studio-brief">
                <Button variant="outline" size="sm" className="mt-4 gap-1.5" data-testid="button-send-studio-brief">
                  <Palette className="h-3 w-3" />
                  Send a brief
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {activeStudio.map((project) => (
              <Card key={project.id} className="border-border" data-testid={`card-studio-brief-${project.id}`}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate" data-testid={`text-studio-name-${project.id}`}>{project.name}</p>
                      {project.description && (
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{project.description}</p>
                      )}
                      <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <StudioStatusBadge status={project.status} />
                        {project.priority && project.priority !== "medium" && (
                          <span className="text-xs text-muted-foreground capitalize">{project.priority} priority</span>
                        )}
                        {project.tshirtSize && (
                          <span className="text-xs border border-border px-1.5 py-0.5 text-muted-foreground">{project.tshirtSize}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {completedStudio.length > 0 && (
              <details className="group">
                <summary className="text-xs text-muted-foreground cursor-pointer select-none flex items-center gap-1 py-1 hover:text-foreground transition-colors list-none">
                  <ArrowRight className="h-3 w-3 transition-transform group-open:rotate-90" />
                  {completedStudio.length} completed brief{completedStudio.length !== 1 ? "s" : ""}
                </summary>
                <div className="space-y-2 mt-2">
                  {completedStudio.map((project) => (
                    <Card key={project.id} className="opacity-60" data-testid={`card-studio-complete-${project.id}`}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-medium truncate">{project.name}</p>
                          <StudioStatusBadge status={project.status} />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </details>
            )}
          </div>
        )}
      </div>

      {/* Sent back / needs action */}
      {sentBack.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-destructive" />
            <h2 className="text-sm font-semibold" data-testid="text-sent-back-header">Changes requested ({sentBack.length})</h2>
          </div>
          <p className="text-xs text-muted-foreground mb-2">
            Marketing Services has asked for changes on these requests. Please review their notes and resubmit.
          </p>
          {sentBack.map((sub) => (
            <Card key={sub.id} className="border-destructive/20" data-testid={`card-sent-back-${sub.id}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{sub.activity}</p>
                    {sub.adminNotes && (
                      <div className="mt-2 p-3 bg-destructive/5 border border-destructive/10">
                        <p className="text-xs font-medium text-destructive mb-1">Feedback from Marketing Services:</p>
                        <p className="text-xs text-muted-foreground">{sub.adminNotes}</p>
                      </div>
                    )}
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <Badge variant="destructive" className="text-xs">Changes Requested</Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{sub.deliveryDate}</span>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(`/submit?edit=${sub.id}`)}
                    data-testid={`button-edit-sent-back-${sub.id}`}
                  >
                    <Pencil className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {denied.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Ban className="h-4 w-4 text-destructive" />
            <h2 className="text-sm font-semibold" data-testid="text-denied-header">Denied ({denied.length})</h2>
          </div>
          {denied.map((sub) => (
            <Card key={sub.id} className="border-destructive/20 opacity-70" data-testid={`card-denied-${sub.id}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{sub.activity}</p>
                    {sub.adminNotes && (
                      <div className="mt-2 p-3 bg-destructive/5 border border-destructive/10">
                        <p className="text-xs font-medium text-destructive mb-1">Reason:</p>
                        <p className="text-xs text-muted-foreground">{sub.adminNotes}</p>
                      </div>
                    )}
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="destructive" className="text-xs">Denied</Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{sub.deliveryDate}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {pendingApproval.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-blue-500" />
            <h2 className="text-sm font-semibold">Awaiting approval ({pendingApproval.length})</h2>
          </div>
          <p className="text-xs text-muted-foreground mb-2">
            These were submitted outside the deadline window and are waiting for review.
          </p>
          {pendingApproval.map((sub) => (
            <Card key={sub.id} className="opacity-80" data-testid={`card-pending-${sub.id}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{sub.activity}</p>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <Badge variant="secondary" className="text-xs">Pending Approval</Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{sub.deliveryDate}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Approved / confirmed requests */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-green-500" />
          <h2 className="text-sm font-semibold">Your planning requests ({approvedSubmissions.length})</h2>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                    <Skeleton className="h-6 w-20" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : approvedSubmissions.length === 0 && pendingApproval.length === 0 && sentBack.length === 0 && denied.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-40" />
              <h2 className="text-lg font-semibold font-heading mb-2">Ready to share your plans?</h2>
              <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
                Let the Marketing Services team know what support you need. The more detail you give, the better we can help.
              </p>
              <Link href="/submit">
                <Button data-testid="button-first-request">
                  <Plus className="h-4 w-4 mr-2" />
                  Submit Your First Request
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {approvedSubmissions.map((sub) => (
              <Card
                key={sub.id}
                className="hover-elevate cursor-pointer"
                onClick={() => setSelectedSubmission(sub)}
                data-testid={`card-submission-${sub.id}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium" data-testid={`text-activity-${sub.id}`}>{sub.activity}</p>
                      <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          <span>{sub.deliveryDate}</span>
                        </div>
                        <Badge variant={sub.status === "Confirmed" ? "default" : "secondary"} className="text-xs">
                          {sub.status}
                        </Badge>
                        <Badge variant={sub.workType === "BAU" ? "outline" : "secondary"} className="text-xs">
                          {sub.workType}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-1 flex-shrink-0">
                      {sub.functionsRequired.map((fn) => (
                        <Badge key={fn} variant="outline" className="text-xs gap-1">
                          {functionIcon(fn)}
                          {fn}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Dialog open={!!selectedSubmission} onOpenChange={(open) => !open && setSelectedSubmission(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {selectedSubmission && (
            <>
              <DialogHeader>
                <DialogTitle data-testid="text-detail-title">{selectedSubmission.activity}</DialogTitle>
                <DialogDescription>
                  Submitted by {selectedSubmission.submittedBy || "Unknown"} &middot;{" "}
                  {new Date(selectedSubmission.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div className="grid grid-cols-2 gap-4">
                  <DetailField label="Delivery Date" value={selectedSubmission.deliveryDate} />
                  <DetailField label="Work Type" value={selectedSubmission.workType} />
                  <DetailField label="Scope" value={selectedSubmission.scope} />
                  <DetailField label="Status" value={selectedSubmission.status} />
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Functions Requested</p>
                    <div className="flex gap-1 flex-wrap">
                      {selectedSubmission.functionsRequired.map((fn) => (
                        <Badge key={fn} variant="outline" className="text-xs gap-1">
                          {functionIcon(fn)}
                          {fn}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {selectedSubmission.adminNotes && (
                  <div className="p-3 bg-muted/50 border">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Notes from Marketing Services</p>
                    <p className="text-sm">{selectedSubmission.adminNotes}</p>
                  </div>
                )}

                {selectedSubmission.emailDetails && <DetailField label="Email Details" value={selectedSubmission.emailDetails} long />}
                {selectedSubmission.webDetails && <DetailField label="Web Details" value={selectedSubmission.webDetails} long />}
                {selectedSubmission.studioDetails && <DetailField label="Studio Details" value={selectedSubmission.studioDetails} long />}
                {selectedSubmission.generalNotes && <DetailField label="General Notes" value={selectedSubmission.generalNotes} long />}

                <div className="flex justify-end gap-2 pt-2 flex-wrap">
                  {selectedSubmission.functionsRequired.includes("Studio") && (
                    <StudioBriefDialog
                      submission={selectedSubmission}
                      departmentName={currentDept?.name ?? "Unknown"}
                      divisionName={currentDept?.division ?? ""}
                    />
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => { navigate(`/submit?edit=${selectedSubmission.id}`); setSelectedSubmission(null); }}
                    data-testid="button-edit-submission"
                  >
                    <Pencil className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => { navigate(`/submit?duplicate=${selectedSubmission.id}`); setSelectedSubmission(null); }}
                    data-testid="button-duplicate-submission"
                  >
                    <Copy className="h-4 w-4 mr-1" />
                    Duplicate
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" size="sm" data-testid="button-delete-submission">
                        <Trash2 className="h-4 w-4 mr-1" />
                        Delete
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete this request?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will permanently remove this planning request. This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Keep it</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => deleteMutation.mutate(selectedSubmission.id)}
                          data-testid="button-confirm-delete"
                        >
                          Yes, delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function DetailField({ label, value, long }: { label: string; value: string; long?: boolean }) {
  return (
    <div className={long ? "col-span-2" : ""}>
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className={`text-sm ${long ? "whitespace-pre-wrap" : "font-medium"}`}>{value}</p>
    </div>
  );
}
