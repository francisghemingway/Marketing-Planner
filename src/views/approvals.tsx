"use client";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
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
import { CheckCircle2, XCircle, Ban, Calendar, Palette, Mail, Globe, Inbox, Clock, Trash2 } from "lucide-react";
import { format, parse } from "date-fns";
import type { Submission, Department } from "@shared/schema";

export default function Approvals() {
  const { toast } = useToast();
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [submissionToDelete, setSubmissionToDelete] = useState<Submission | null>(null);
  const [feedbackNotes, setFeedbackNotes] = useState("");
  const [actionMode, setActionMode] = useState<"none" | "send_back" | "deny">("none");

  const { data: allSubmissions, isLoading: subsLoading } = useQuery<Submission[]>({
    queryKey: ["/api/submissions"],
  });

  const { data: departments, isLoading: deptsLoading } = useQuery<Department[]>({
    queryKey: ["/api/departments"],
  });

  const approveMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await apiRequest("PATCH", `/api/submissions/${id}/approve`, {});
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
      toast({ title: "Approved", description: "The request has been approved and added to the plan." });
      setSelectedSubmission(null);
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const sendBackMutation = useMutation({
    mutationFn: async ({ id, notes }: { id: string; notes: string }) => {
      const res = await apiRequest("PATCH", `/api/submissions/${id}/send-back`, { adminNotes: notes });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
      toast({ title: "Sent back", description: "The request has been sent back with your feedback." });
      setSelectedSubmission(null);
      setActionMode("none");
      setFeedbackNotes("");
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const denyMutation = useMutation({
    mutationFn: async ({ id, notes }: { id: string; notes: string }) => {
      const res = await apiRequest("PATCH", `/api/submissions/${id}/deny`, { adminNotes: notes });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
      toast({ title: "Denied", description: "The request has been denied." });
      setSelectedSubmission(null);
      setActionMode("none");
      setFeedbackNotes("");
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/submissions/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
      toast({ title: "Deleted", description: "Submission has been removed." });
      setSubmissionToDelete(null);
      setSelectedSubmission(null);
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const isLoading = subsLoading || deptsLoading;
  const pendingSubmissions = allSubmissions?.filter((s) => s.approvalStatus === "pending") ?? [];
  const sentBackSubmissions = allSubmissions?.filter((s) => s.approvalStatus === "sent_back") ?? [];

  const getDeptName = (deptId: string) => departments?.find((d) => d.id === deptId)?.name ?? "Unknown";

  const functionIcon = (fn: string) => {
    if (fn === "Studio") return <Palette className="h-3 w-3" />;
    if (fn === "Email") return <Mail className="h-3 w-3" />;
    if (fn === "Web") return <Globe className="h-3 w-3" />;
    return null;
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold font-heading" data-testid="text-approvals-title">
          Approval Queue
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Review requests submitted outside the planning deadline. Approve them to add to the schedule, or send them back with feedback.
        </p>
      </div>

      <div className="flex items-center gap-4 flex-wrap">
        <Badge variant="secondary" className="text-xs">
          <Clock className="h-3 w-3 mr-1" />
          {pendingSubmissions.length} pending
        </Badge>
        {sentBackSubmissions.length > 0 && (
          <Badge variant="outline" className="text-xs">
            {sentBackSubmissions.length} sent back
          </Badge>
        )}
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
                  <Skeleton className="h-9 w-24" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : pendingSubmissions.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <Inbox className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-40" />
            <h2 className="text-lg font-semibold font-heading mb-2">All clear</h2>
            <p className="text-sm text-muted-foreground">
              No requests waiting for approval right now. Nice work!
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Pending Review</h2>
          {pendingSubmissions.map((sub) => (
            <Card
              key={sub.id}
              className="hover-elevate cursor-pointer"
              onClick={() => { setSelectedSubmission(sub); setActionMode("none"); setFeedbackNotes(""); }}
              data-testid={`card-pending-${sub.id}`}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <Badge variant="outline" className="text-xs">{getDeptName(sub.departmentId)}</Badge>
                      <Badge variant={sub.status === "Confirmed" ? "default" : "secondary"} className="text-xs">{sub.status}</Badge>
                    </div>
                    <p className="text-sm font-medium">{sub.activity}</p>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{sub.deliveryDate}</span>
                      </div>
                      {sub.submittedBy && (
                        <span className="text-xs text-muted-foreground">by {sub.submittedBy}</span>
                      )}
                      <span className="text-xs text-muted-foreground">
                        {new Date(sub.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                      </span>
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

      {sentBackSubmissions.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Sent Back - Awaiting Resubmission</h2>
          {sentBackSubmissions.map((sub) => (
            <Card key={sub.id} className="opacity-70" data-testid={`card-sent-back-${sub.id}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <Badge variant="outline" className="text-xs">{getDeptName(sub.departmentId)}</Badge>
                      <Badge variant="destructive" className="text-xs">Changes Requested</Badge>
                    </div>
                    <p className="text-sm font-medium">{sub.activity}</p>
                    {sub.adminNotes && (
                      <p className="text-xs text-muted-foreground mt-1">Your feedback: {sub.adminNotes}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={!!selectedSubmission} onOpenChange={(open) => { if (!open) { setSelectedSubmission(null); setActionMode("none"); } }}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {selectedSubmission && (
            <>
              <DialogHeader>
                <DialogTitle data-testid="text-approval-detail-title">{selectedSubmission.activity}</DialogTitle>
                <DialogDescription>
                  {getDeptName(selectedSubmission.departmentId)} &middot; Submitted by {selectedSubmission.submittedBy || "Unknown"} &middot;{" "}
                  {new Date(selectedSubmission.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div className="grid grid-cols-2 gap-4">
                  <DetailField label="Delivery Date" value={selectedSubmission.deliveryDate} />
                  {(selectedSubmission.startDate || selectedSubmission.endDate) && (
                    <DetailField
                      label="Specific Dates"
                      value={[
                        selectedSubmission.startDate ? format(parse(selectedSubmission.startDate, "yyyy-MM-dd", new Date()), "d MMM yyyy") : "",
                        selectedSubmission.endDate ? format(parse(selectedSubmission.endDate, "yyyy-MM-dd", new Date()), "d MMM yyyy") : "",
                      ].filter(Boolean).join(" \u2013 ")}
                    />
                  )}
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

                {selectedSubmission.emailDetails && <DetailField label="Email Details" value={selectedSubmission.emailDetails} long />}
                {selectedSubmission.webDetails && <DetailField label="Web Details" value={selectedSubmission.webDetails} long />}
                {selectedSubmission.studioDetails && <DetailField label="Studio Details" value={selectedSubmission.studioDetails} long />}
                {selectedSubmission.generalNotes && <DetailField label="General Notes" value={selectedSubmission.generalNotes} long />}

                {actionMode !== "none" ? (
                  <div className="space-y-3 pt-2 border-t">
                    <p className="text-sm font-medium">
                      {actionMode === "send_back" ? "What changes do you need?" : "Why is this request being denied?"}
                    </p>
                    <Textarea
                      value={feedbackNotes}
                      onChange={(e) => setFeedbackNotes(e.target.value)}
                      placeholder={actionMode === "send_back"
                        ? "Let the team know what needs updating - be specific so they can fix it in one go..."
                        : "Provide a reason for denying this request..."
                      }
                      rows={3}
                      className="resize-none"
                      data-testid="input-feedback-notes"
                    />
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => setActionMode("none")}>
                        Cancel
                      </Button>
                      {actionMode === "send_back" ? (
                        <Button
                          variant="secondary"
                          size="sm"
                          disabled={!feedbackNotes.trim() || sendBackMutation.isPending}
                          onClick={() => sendBackMutation.mutate({ id: selectedSubmission.id, notes: feedbackNotes.trim() })}
                          data-testid="button-confirm-send-back"
                        >
                          {sendBackMutation.isPending ? "Sending..." : "Send Back"}
                        </Button>
                      ) : (
                        <Button
                          variant="destructive"
                          size="sm"
                          disabled={!feedbackNotes.trim() || denyMutation.isPending}
                          onClick={() => denyMutation.mutate({ id: selectedSubmission.id, notes: feedbackNotes.trim() })}
                          data-testid="button-confirm-deny"
                        >
                          {denyMutation.isPending ? "Denying..." : "Deny Request"}
                        </Button>
                      )}
                    </div>
                  </div>
                ) : (
                  <DialogFooter className="gap-2 flex-wrap sm:flex-nowrap">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10 mr-auto"
                      onClick={() => { setSubmissionToDelete(selectedSubmission); setSelectedSubmission(null); }}
                      data-testid="button-delete"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => setActionMode("deny")}
                      data-testid="button-deny"
                    >
                      <Ban className="h-4 w-4 mr-1" />
                      Deny
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setActionMode("send_back")}
                      data-testid="button-send-back"
                    >
                      <XCircle className="h-4 w-4 mr-1" />
                      Send Back
                    </Button>
                    <Button
                      onClick={() => approveMutation.mutate(selectedSubmission.id)}
                      disabled={approveMutation.isPending}
                      data-testid="button-approve"
                    >
                      <CheckCircle2 className="h-4 w-4 mr-1" />
                      {approveMutation.isPending ? "Approving..." : "Approve"}
                    </Button>
                  </DialogFooter>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!submissionToDelete} onOpenChange={(open) => !open && setSubmissionToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this submission?</AlertDialogTitle>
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
