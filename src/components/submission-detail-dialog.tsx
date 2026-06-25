"use client";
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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Palette, Mail, Globe, Pencil, Copy, Trash2 } from "lucide-react";
import { format, parse } from "date-fns";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Submission } from "@shared/schema";

function functionIcon(fn: string) {
  if (fn === "Studio") return <Palette className="h-3 w-3" />;
  if (fn === "Email") return <Mail className="h-3 w-3" />;
  if (fn === "Web") return <Globe className="h-3 w-3" />;
  return null;
}

function DetailField({ label, value, long }: { label: string; value: string; long?: boolean }) {
  return (
    <div className={long ? "col-span-2" : ""}>
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className={`text-sm ${long ? "whitespace-pre-wrap" : "font-medium"}`}>{value}</p>
    </div>
  );
}

interface SubmissionDetailDialogProps {
  submission: Submission | null;
  departmentName: string;
  onClose: () => void;
  onDelete?: (id: string) => void;
  showActions?: boolean;
}

export function SubmissionDetailDialog({ submission, departmentName, onClose, onDelete, showActions = true }: SubmissionDetailDialogProps) {
  const router = useRouter();
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <>
      <Dialog open={!!submission} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {submission && (
            <>
              <DialogHeader>
                <DialogTitle data-testid="text-detail-title">{submission.activity}</DialogTitle>
                <DialogDescription>
                  {departmentName} &middot; Submitted by {submission.submittedBy || "Unknown"} &middot;{" "}
                  {new Date(submission.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div className="grid grid-cols-2 gap-4">
                  <DetailField label="Department" value={departmentName} />
                  <DetailField label="Delivery Date" value={submission.deliveryDate} />
                  {(submission.startDate || submission.endDate) && (
                    <DetailField
                      label="Specific Dates"
                      value={[
                        submission.startDate ? format(parse(submission.startDate, "yyyy-MM-dd", new Date()), "d MMM yyyy") : "",
                        submission.endDate ? format(parse(submission.endDate, "yyyy-MM-dd", new Date()), "d MMM yyyy") : "",
                      ].filter(Boolean).join(" \u2013 ")}
                    />
                  )}
                  <DetailField label="Work Type" value={submission.workType} />
                  <DetailField label="Scope" value={submission.scope} />
                  <DetailField label="Status" value={submission.status} />
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Functions</p>
                    <div className="flex gap-1 flex-wrap">
                      {submission.functionsRequired.map((fn) => (
                        <Badge key={fn} variant="outline" className="text-xs gap-1">
                          {functionIcon(fn)}
                          {fn}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  {submission.approvalStatus && submission.approvalStatus !== "approved" && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Approval Status</p>
                      <Badge
                        variant={submission.approvalStatus === "pending" ? "secondary" : "destructive"}
                        className="text-xs"
                      >
                        {submission.approvalStatus === "pending" ? "Pending Approval" :
                         submission.approvalStatus === "sent_back" ? "Sent Back" :
                         submission.approvalStatus === "denied" ? "Denied" : submission.approvalStatus}
                      </Badge>
                    </div>
                  )}
                </div>

                {submission.emailDetails && (
                  <DetailField label="Email Details" value={submission.emailDetails} long />
                )}
                {submission.webDetails && (
                  <DetailField label="Web Details" value={submission.webDetails} long />
                )}
                {submission.studioDetails && (
                  <DetailField label="Studio Details" value={submission.studioDetails} long />
                )}
                {submission.generalNotes && (
                  <DetailField label="General Notes" value={submission.generalNotes} long />
                )}
                {submission.adminNotes && (
                  <DetailField label="Admin Notes" value={submission.adminNotes} long />
                )}

                {showActions && (
                  <div className="flex justify-between items-center gap-2 pt-2 flex-wrap">
                    {onDelete && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => setConfirmDelete(true)}
                        data-testid="button-delete-submission"
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Delete
                      </Button>
                    )}
                    <div className="flex gap-2 ml-auto">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          router.push(`/submit?edit=${submission.id}`);
                          onClose();
                        }}
                        data-testid="button-edit-submission"
                      >
                        <Pencil className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          router.push(`/submit?duplicate=${submission.id}`);
                          onClose();
                        }}
                        data-testid="button-duplicate-submission"
                      >
                        <Copy className="h-4 w-4 mr-1" />
                        Duplicate
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this submission?</AlertDialogTitle>
            <AlertDialogDescription>
              <span className="font-medium text-foreground">{submission?.activity}</span> will be permanently removed. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (submission && onDelete) {
                  onDelete(submission.id);
                  setConfirmDelete(false);
                  onClose();
                }
              }}
              data-testid="button-confirm-delete"
            >
              Yes, delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
