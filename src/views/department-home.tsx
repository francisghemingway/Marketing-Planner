"use client";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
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
} from "@/components/ui/alert-dialog";
import {
  Plus, FileText, Palette, Mail, Globe, Trash2, Calendar,
  Copy, Clock, CheckCircle2, AlertCircle, HelpCircle, Pencil, Ban,
} from "lucide-react";
// import { StudioBriefDialog } from "@/components/studio-brief-dialog"; // BRIEFING — re-enable to restore
import Link from "next/link";
import { useDepartment } from "@/lib/department-context";
import type { Submission, Department, PlanningDeadline } from "@shared/schema";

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
  const router = useRouter();
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [submissionToDelete, setSubmissionToDelete] = useState<Submission | null>(null);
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

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/submissions/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
      toast({ title: "Deleted", description: "Submission has been removed." });
      setSelectedSubmission(null);
      setSubmissionToDelete(null);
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

  function DeleteButton({ sub, stopPropagation = false }: { sub: Submission; stopPropagation?: boolean }) {
    return (
      <Button
        variant="ghost"
        size="sm"
        className="text-destructive hover:text-destructive hover:bg-destructive/10 h-8 w-8 p-0 flex-shrink-0"
        onClick={(e) => {
          if (stopPropagation) e.stopPropagation();
          setSubmissionToDelete(sub);
        }}
        data-testid={`button-delete-${sub.id}`}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    );
  }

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
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => router.push(`/submit?edit=${sub.id}`)}
                      data-testid={`button-edit-sent-back-${sub.id}`}
                    >
                      <Pencil className="h-3 w-3 mr-1" />
                      Edit
                    </Button>
                    <DeleteButton sub={sub} />
                  </div>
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
                  <DeleteButton sub={sub} />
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
                  <DeleteButton sub={sub} />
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
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <div className="flex gap-1">
                        {sub.functionsRequired.map((fn) => (
                          <Badge key={fn} variant="outline" className="text-xs gap-1">
                            {functionIcon(fn)}
                            {fn}
                          </Badge>
                        ))}
                      </div>
                      <DeleteButton sub={sub} stopPropagation />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Detail dialog for approved submissions */}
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
                  {/* BRIEFING — re-enable StudioBriefDialog here:
                  {selectedSubmission.functionsRequired.includes("Studio") && (
                    <StudioBriefDialog
                      submission={selectedSubmission}
                      departmentName={currentDept?.name ?? "Unknown"}
                      divisionName={currentDept?.division ?? ""}
                    />
                  )} */}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => { router.push(`/submit?edit=${selectedSubmission.id}`); setSelectedSubmission(null); }}
                    data-testid="button-edit-submission"
                  >
                    <Pencil className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => { router.push(`/submit?duplicate=${selectedSubmission.id}`); setSelectedSubmission(null); }}
                    data-testid="button-duplicate-submission"
                  >
                    <Copy className="h-4 w-4 mr-1" />
                    Duplicate
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => { setSubmissionToDelete(selectedSubmission); setSelectedSubmission(null); }}
                    data-testid="button-delete-submission"
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Shared delete confirmation dialog */}
      <AlertDialog open={!!submissionToDelete} onOpenChange={(open) => !open && setSubmissionToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this request?</AlertDialogTitle>
            <AlertDialogDescription>
              <span className="font-medium text-foreground">{submissionToDelete?.activity}</span> will be permanently removed. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => submissionToDelete && deleteMutation.mutate(submissionToDelete.id)}
              data-testid="button-confirm-delete"
            >
              Yes, delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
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
