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
import { Plus, FileText, Palette, Mail, Globe, Trash2, Calendar, Copy } from "lucide-react";
import { Link } from "wouter";
import { useDepartment } from "@/lib/department-context";
import type { Submission, Department } from "@shared/schema";

export default function DepartmentHome() {
  const { selectedDeptId } = useDepartment();
  const [, navigate] = useLocation();
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const { toast } = useToast();

  const { data: allSubmissions, isLoading: subsLoading } = useQuery<Submission[]>({
    queryKey: ["/api/submissions"],
  });

  const { data: departments, isLoading: deptsLoading } = useQuery<Department[]>({
    queryKey: ["/api/departments"],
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
  const currentDept = departments?.find((d) => d.id === selectedDeptId);

  const submissions = allSubmissions
    ?.filter((s) => s.departmentId === selectedDeptId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    ?? [];

  const confirmedCount = submissions.filter((s) => s.status === "Confirmed").length;
  const tentativeCount = submissions.filter((s) => s.status === "Tentative").length;

  const functionIcon = (fn: string) => {
    if (fn === "Studio") return <Palette className="h-3 w-3" />;
    if (fn === "Email") return <Mail className="h-3 w-3" />;
    if (fn === "Web") return <Globe className="h-3 w-3" />;
    return null;
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-semibold font-heading" data-testid="text-dept-home-title">
            {currentDept?.name ?? "Your Department"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Your planning requests for Marketing Services
          </p>
        </div>
        <Link href="/submit">
          <Button data-testid="button-new-request">
            <Plus className="h-4 w-4 mr-2" />
            New Request
          </Button>
        </Link>
      </div>

      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="font-medium text-foreground" data-testid="text-dept-total">{submissions.length}</span>
          {submissions.length === 1 ? "request" : "requests"} submitted
        </div>
        {confirmedCount > 0 && (
          <Badge variant="default" className="text-xs" data-testid="text-dept-confirmed">
            {confirmedCount} confirmed
          </Badge>
        )}
        {tentativeCount > 0 && (
          <Badge variant="secondary" className="text-xs" data-testid="text-dept-tentative">
            {tentativeCount} tentative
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
                  <Skeleton className="h-6 w-20" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : submissions.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-40" />
            <h2 className="text-lg font-semibold font-heading mb-1">No requests yet</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Submit your first planning request to let Marketing Services know what support you need.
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
          {submissions.map((sub) => (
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

                {selectedSubmission.emailDetails && (
                  <DetailField label="Email Details" value={selectedSubmission.emailDetails} long />
                )}
                {selectedSubmission.webDetails && (
                  <DetailField label="Web Details" value={selectedSubmission.webDetails} long />
                )}
                {selectedSubmission.studioDetails && (
                  <DetailField label="Studio Details" value={selectedSubmission.studioDetails} long />
                )}
                {selectedSubmission.generalNotes && (
                  <DetailField label="General Notes" value={selectedSubmission.generalNotes} long />
                )}

                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      navigate(`/submit?duplicate=${selectedSubmission.id}`);
                      setSelectedSubmission(null);
                    }}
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
                        <AlertDialogTitle>Delete this submission?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will permanently remove this planning request. This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => deleteMutation.mutate(selectedSubmission.id)}
                          data-testid="button-confirm-delete"
                        >
                          Delete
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
