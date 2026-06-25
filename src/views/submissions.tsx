"use client";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Calendar as CalendarWidget } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format, parse } from "date-fns";
import { Search, FileText, Palette, Mail, Globe, Trash2, Calendar, Building2, Copy, Pencil, CalendarIcon, CheckCircle2, XCircle, Ban } from "lucide-react";
// import { StudioBriefDialog } from "@/components/studio-brief-dialog"; // BRIEFING — re-enable to restore
import { useRouter } from "next/navigation";
import type { Submission, Department } from "@shared/schema";

export default function Submissions() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterFunction, setFilterFunction] = useState("all");
  const [filterApproval, setFilterApproval] = useState("all");
  const [groupBy, setGroupBy] = useState("none");
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [actionMode, setActionMode] = useState<"none" | "send_back" | "deny">("none");
  const [feedbackNotes, setFeedbackNotes] = useState("");
  const [editingDates, setEditingDates] = useState(false);
  const [editStartDate, setEditStartDate] = useState("");
  const [editEndDate, setEditEndDate] = useState("");
  const { toast } = useToast();

  const { data: submissions, isLoading: subsLoading } = useQuery<Submission[]>({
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

  const updateDatesMutation = useMutation({
    mutationFn: async ({ id, startDate, endDate }: { id: string; startDate: string | null; endDate: string | null }) => {
      const res = await apiRequest("PATCH", `/api/submissions/${id}`, { startDate, endDate });
      return res.json();
    },
    onSuccess: (data: Submission) => {
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
      toast({ title: "Dates updated", description: "The dates have been saved." });
      setSelectedSubmission(data);
      setEditingDates(false);
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const approveMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await apiRequest("PATCH", `/api/submissions/${id}/approve`, {});
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
      toast({ title: "Approved", description: "The request has been approved." });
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

  const isLoading = subsLoading || deptsLoading;
  const deptMap = new Map(departments?.map((d) => [d.id, d]) ?? []);

  const filtered = submissions?.filter((sub) => {
    const matchesSearch = sub.activity.toLowerCase().includes(search.toLowerCase()) ||
      (sub.submittedBy?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchesDept = filterDept === "all" || sub.departmentId === filterDept;
    const matchesStatus = filterStatus === "all" || sub.status === filterStatus;
    const matchesFunction = filterFunction === "all" || sub.functionsRequired.includes(filterFunction);
    const matchesApproval = filterApproval === "all" || sub.approvalStatus === filterApproval;
    return matchesSearch && matchesDept && matchesStatus && matchesFunction && matchesApproval;
  }) ?? [];

  const sorted = filtered.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const functionIcon = (fn: string) => {
    if (fn === "Studio") return <Palette className="h-3 w-3" />;
    if (fn === "Email") return <Mail className="h-3 w-3" />;
    if (fn === "Web") return <Globe className="h-3 w-3" />;
    return null;
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold font-heading" data-testid="text-submissions-title">All Submissions</h1>
        <p className="text-sm text-muted-foreground mt-1">
          View and filter all planning requests across departments
        </p>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search activities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
                data-testid="input-search"
              />
            </div>
            <Select value={filterDept} onValueChange={setFilterDept}>
              <SelectTrigger className="w-[180px]" data-testid="select-filter-dept">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments?.map((d) => (
                  <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]" data-testid="select-filter-status">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="Confirmed">Confirmed</SelectItem>
                <SelectItem value="Tentative">Tentative</SelectItem>
                <SelectItem value="Denied">Denied</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterFunction} onValueChange={setFilterFunction}>
              <SelectTrigger className="w-[150px]" data-testid="select-filter-function">
                <SelectValue placeholder="Function" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Functions</SelectItem>
                <SelectItem value="Studio">Studio</SelectItem>
                <SelectItem value="Email">Email</SelectItem>
                <SelectItem value="Web">Web</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterApproval} onValueChange={setFilterApproval}>
              <SelectTrigger className="w-[150px]" data-testid="select-filter-approval">
                <SelectValue placeholder="Approval" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Approvals</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="sent_back">Sent Back</SelectItem>
                <SelectItem value="denied">Denied</SelectItem>
              </SelectContent>
            </Select>
            <Select value={groupBy} onValueChange={setGroupBy}>
              <SelectTrigger className="w-[150px]" data-testid="select-group-by">
                <SelectValue placeholder="Group by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No grouping</SelectItem>
                <SelectItem value="department">By Department</SelectItem>
                <SelectItem value="function">By Function</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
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
      ) : sorted.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="h-10 w-10 mx-auto mb-3 text-muted-foreground opacity-50" />
            <p className="text-muted-foreground">No submissions match your filters</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground" data-testid="text-result-count">
            {sorted.length} result{sorted.length !== 1 ? "s" : ""}
          </p>
          {groupBy === "none" ? (
            sorted.map((sub) => (
              <SubmissionCard key={sub.id} sub={sub} deptMap={deptMap} functionIcon={functionIcon} onClick={() => setSelectedSubmission(sub)} />
            ))
          ) : (
            (() => {
              const groups: Record<string, Submission[]> = {};
              for (const sub of sorted) {
                if (groupBy === "department") {
                  const name = deptMap.get(sub.departmentId)?.name ?? "Unknown";
                  if (!groups[name]) groups[name] = [];
                  groups[name].push(sub);
                } else if (groupBy === "function") {
                  for (const fn of sub.functionsRequired) {
                    if (!groups[fn]) groups[fn] = [];
                    groups[fn].push(sub);
                  }
                }
              }
              return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b)).map(([groupName, subs]) => (
                <div key={groupName} className="space-y-2">
                  <div className="flex items-center gap-2 pt-3">
                    <h2 className="text-sm font-semibold" data-testid={`text-group-${groupName}`}>{groupName}</h2>
                    <Badge variant="secondary" className="text-xs">{subs.length}</Badge>
                  </div>
                  {subs.map((sub) => (
                    <SubmissionCard key={sub.id} sub={sub} deptMap={deptMap} functionIcon={functionIcon} onClick={() => setSelectedSubmission(sub)} />
                  ))}
                </div>
              ));
            })()
          )}
        </div>
      )}

      <Dialog open={!!selectedSubmission} onOpenChange={(open) => {
        if (!open) {
          setSelectedSubmission(null);
          setActionMode("none");
          setFeedbackNotes("");
          setEditingDates(false);
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {selectedSubmission && (
            <>
              <DialogHeader>
                <DialogTitle data-testid="text-detail-title">{selectedSubmission.activity}</DialogTitle>
                <DialogDescription>
                  {deptMap.get(selectedSubmission.departmentId)?.name ?? "Unknown"} &middot; Submitted by {selectedSubmission.submittedBy || "Unknown"} &middot;{" "}
                  {new Date(selectedSubmission.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div className="grid grid-cols-2 gap-4">
                  <DetailField label="Department" value={deptMap.get(selectedSubmission.departmentId)?.name ?? "Unknown"} />
                  <DetailField label="Delivery Date" value={selectedSubmission.deliveryDate} />
                  <DetailField label="Work Type" value={selectedSubmission.workType} />
                  <DetailField label="Scope" value={selectedSubmission.scope} />
                  <DetailField label="Status" value={selectedSubmission.status} />
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Functions</p>
                    <div className="flex gap-1 flex-wrap">
                      {selectedSubmission.functionsRequired.map((fn) => (
                        <Badge key={fn} variant="outline" className="text-xs gap-1">
                          {functionIcon(fn)}
                          {fn}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  {selectedSubmission.approvalStatus && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Approval Status</p>
                      <Badge
                        variant={selectedSubmission.approvalStatus === "approved" ? "default" : selectedSubmission.approvalStatus === "pending" ? "secondary" : "destructive"}
                        className="text-xs"
                      >
                        {selectedSubmission.approvalStatus === "approved" ? "Approved" :
                         selectedSubmission.approvalStatus === "pending" ? "Pending Approval" :
                         selectedSubmission.approvalStatus === "sent_back" ? "Sent Back" :
                         selectedSubmission.approvalStatus === "denied" ? "Denied" : selectedSubmission.approvalStatus}
                      </Badge>
                    </div>
                  )}
                </div>

                {editingDates ? (
                  <div className="space-y-3 border rounded-md p-3">
                    <p className="text-sm font-medium">Edit dates</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1">
                        <p className="text-xs text-muted-foreground">Start date</p>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={`justify-start text-left font-normal ${!editStartDate ? "text-muted-foreground" : ""}`}
                              data-testid="input-edit-start-date"
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {editStartDate
                                ? format(parse(editStartDate, "yyyy-MM-dd", new Date()), "d MMM yyyy")
                                : "Pick a date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <CalendarWidget
                              mode="single"
                              selected={editStartDate ? parse(editStartDate, "yyyy-MM-dd", new Date()) : undefined}
                              onSelect={(date: Date | undefined) => setEditStartDate(date ? format(date, "yyyy-MM-dd") : "")}
                              initialFocus
                            />
                            {editStartDate && (
                              <div className="p-2 border-t">
                                <Button variant="ghost" size="sm" className="w-full" onClick={() => setEditStartDate("")}>
                                  Clear
                                </Button>
                              </div>
                            )}
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div className="flex flex-col gap-1">
                        <p className="text-xs text-muted-foreground">End date</p>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={`justify-start text-left font-normal ${!editEndDate ? "text-muted-foreground" : ""}`}
                              data-testid="input-edit-end-date"
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {editEndDate
                                ? format(parse(editEndDate, "yyyy-MM-dd", new Date()), "d MMM yyyy")
                                : "Pick a date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <CalendarWidget
                              mode="single"
                              selected={editEndDate ? parse(editEndDate, "yyyy-MM-dd", new Date()) : undefined}
                              onSelect={(date: Date | undefined) => setEditEndDate(date ? format(date, "yyyy-MM-dd") : "")}
                              initialFocus
                            />
                            {editEndDate && (
                              <div className="p-2 border-t">
                                <Button variant="ghost" size="sm" className="w-full" onClick={() => setEditEndDate("")}>
                                  Clear
                                </Button>
                              </div>
                            )}
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => setEditingDates(false)}>
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        disabled={updateDatesMutation.isPending}
                        onClick={() => {
                          if (editStartDate && editEndDate && editEndDate < editStartDate) {
                            toast({ title: "Invalid dates", description: "End date must be on or after start date", variant: "destructive" });
                            return;
                          }
                          updateDatesMutation.mutate({
                            id: selectedSubmission.id,
                            startDate: editStartDate || null,
                            endDate: editEndDate || null,
                          });
                        }}
                        data-testid="button-save-dates"
                      >
                        {updateDatesMutation.isPending ? "Saving..." : "Save Dates"}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="border rounded-md p-3">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p className="text-xs text-muted-foreground">Specific Dates</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditStartDate(selectedSubmission.startDate ?? "");
                          setEditEndDate(selectedSubmission.endDate ?? "");
                          setEditingDates(true);
                        }}
                        data-testid="button-edit-dates"
                      >
                        <Pencil className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                    </div>
                    {selectedSubmission.startDate || selectedSubmission.endDate ? (
                      <p className="text-sm font-medium">
                        {[
                          selectedSubmission.startDate ? format(parse(selectedSubmission.startDate, "yyyy-MM-dd", new Date()), "d MMM yyyy") : "",
                          selectedSubmission.endDate ? format(parse(selectedSubmission.endDate, "yyyy-MM-dd", new Date()), "d MMM yyyy") : "",
                        ].filter(Boolean).join(" \u2013 ")}
                      </p>
                    ) : (
                      <p className="text-sm text-muted-foreground">No specific dates set</p>
                    )}
                  </div>
                )}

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
                {selectedSubmission.adminNotes && (
                  <DetailField label="Admin Notes" value={selectedSubmission.adminNotes} long />
                )}

                {actionMode !== "none" ? (
                  <div className="space-y-3 pt-2 border-t">
                    <p className="text-sm font-medium">
                      {actionMode === "send_back" ? "What changes do you need?" : "Why is this request being denied?"}
                    </p>
                    <Textarea
                      value={feedbackNotes}
                      onChange={(e) => setFeedbackNotes(e.target.value)}
                      placeholder={actionMode === "send_back"
                        ? "Let the team know what needs updating..."
                        : "Provide a reason for denying this request..."
                      }
                      rows={3}
                      className="resize-none"
                      data-testid="input-action-notes"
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
                  <div className="flex justify-between gap-2 pt-2 border-t flex-wrap">
                    <div className="flex gap-2 flex-wrap">
                      {selectedSubmission.approvalStatus !== "denied" && (
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setActionMode("deny")}
                          data-testid="button-deny"
                        >
                          <Ban className="h-4 w-4 mr-1" />
                          Deny
                        </Button>
                      )}
                      {selectedSubmission.approvalStatus !== "sent_back" && selectedSubmission.approvalStatus !== "denied" && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setActionMode("send_back")}
                          data-testid="button-send-back"
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Send Back
                        </Button>
                      )}
                      {selectedSubmission.approvalStatus !== "approved" && (
                        <Button
                          size="sm"
                          onClick={() => approveMutation.mutate(selectedSubmission.id)}
                          disabled={approveMutation.isPending}
                          data-testid="button-approve"
                        >
                          <CheckCircle2 className="h-4 w-4 mr-1" />
                          {approveMutation.isPending ? "Approving..." : "Approve"}
                        </Button>
                      )}
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {/* BRIEFING — re-enable StudioBriefDialog here:
                      {selectedSubmission.functionsRequired.includes("Studio") && (
                        <StudioBriefDialog
                          submission={selectedSubmission}
                          departmentName={deptMap.get(selectedSubmission.departmentId)?.name ?? "Unknown"}
                          divisionName={deptMap.get(selectedSubmission.departmentId)?.division ?? ""}
                        />
                      )} */}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          router.push(`/submit?edit=${selectedSubmission.id}`);
                          setSelectedSubmission(null);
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
                          router.push(`/submit?duplicate=${selectedSubmission.id}`);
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
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function SubmissionCard({ sub, deptMap, functionIcon, onClick }: {
  sub: Submission;
  deptMap: Map<string, Department>;
  functionIcon: (fn: string) => JSX.Element | null;
  onClick: () => void;
}) {
  const dept = deptMap.get(sub.departmentId);
  return (
    <Card
      className="hover-elevate cursor-pointer"
      onClick={onClick}
      data-testid={`card-submission-${sub.id}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium">{sub.activity}</p>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Building2 className="h-3 w-3" />
                <span>{dept?.name ?? "Unknown"}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>{sub.deliveryDate}</span>
              </div>
              <Badge variant={sub.status === "Confirmed" ? "default" : sub.status === "Denied" ? "destructive" : "secondary"} className="text-xs">
                {sub.status}
              </Badge>
              <Badge variant={sub.workType === "BAU" ? "outline" : "secondary"} className="text-xs">
                {sub.workType}
              </Badge>
              {sub.approvalStatus === "pending" && (
                <Badge variant="secondary" className="text-xs">Pending Approval</Badge>
              )}
              {sub.approvalStatus === "sent_back" && (
                <Badge variant="destructive" className="text-xs">Sent Back</Badge>
              )}
              {sub.approvalStatus === "denied" && (
                <Badge variant="destructive" className="text-xs">Denied</Badge>
              )}
            </div>
          </div>
          <div className="flex gap-1">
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
