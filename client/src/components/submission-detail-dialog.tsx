import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Palette, Mail, Globe, Pencil, Copy } from "lucide-react";
import { format, parse } from "date-fns";
import { useLocation } from "wouter";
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
  showActions?: boolean;
}

export function SubmissionDetailDialog({ submission, departmentName, onClose, showActions = true }: SubmissionDetailDialogProps) {
  const [, navigate] = useLocation();

  return (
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
                <div className="flex justify-end gap-2 pt-2 flex-wrap">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      navigate(`/submit?edit=${submission.id}`);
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
                      navigate(`/submit?duplicate=${submission.id}`);
                      onClose();
                    }}
                    data-testid="button-duplicate-submission"
                  >
                    <Copy className="h-4 w-4 mr-1" />
                    Duplicate
                  </Button>
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
