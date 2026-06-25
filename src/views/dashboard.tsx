"use client";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Search, FileText, CheckCircle, Clock, Palette, Mail, Globe, AlertCircle, X } from "lucide-react";
import { SubmissionDetailDialog } from "@/components/submission-detail-dialog";
import type { Submission, Department } from "@shared/schema";

export default function Dashboard() {
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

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

  const { data: submissions, isLoading: subsLoading } = useQuery<Submission[]>({
    queryKey: ["/api/submissions"],
  });

  const { data: departments, isLoading: deptsLoading } = useQuery<Department[]>({
    queryKey: ["/api/departments"],
  });

  const isLoading = subsLoading || deptsLoading;

  const totalSubmissions = submissions?.length ?? 0;
  const confirmedCount = submissions?.filter((s) => s.status === "Confirmed").length ?? 0;
  const tentativeCount = submissions?.filter((s) => s.status === "Tentative").length ?? 0;
  const pendingApprovalCount = submissions?.filter((s) => s.approvalStatus === "pending").length ?? 0;

  const functionCounts = {
    Studio: submissions?.filter((s) => s.functionsRequired.includes("Studio")).length ?? 0,
    Email: submissions?.filter((s) => s.functionsRequired.includes("Email")).length ?? 0,
    Web: submissions?.filter((s) => s.functionsRequired.includes("Web")).length ?? 0,
  };

  const deptMap = new Map(departments?.map((d) => [d.id, d]) ?? []);

  const query = searchQuery.trim().toLowerCase();
  const searchResults = query.length >= 2
    ? submissions?.filter((s) => {
        const dept = deptMap.get(s.departmentId);
        return (
          s.activity.toLowerCase().includes(query) ||
          (dept?.name ?? "").toLowerCase().includes(query) ||
          s.deliveryDate.toLowerCase().includes(query) ||
          s.functionsRequired.some((fn) => fn.toLowerCase().includes(query)) ||
          (s.generalNotes ?? "").toLowerCase().includes(query) ||
          (s.submittedBy ?? "").toLowerCase().includes(query) ||
          s.status.toLowerCase().includes(query) ||
          s.workType.toLowerCase().includes(query) ||
          s.scope.toLowerCase().includes(query)
        );
      }) ?? []
    : [];

  const recentSubmissions = submissions
    ?.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const deptSubmissionCounts = departments?.map((dept) => ({
    dept,
    count: submissions?.filter((s) => s.departmentId === dept.id).length ?? 0,
  })).sort((a, b) => b.count - a.count) ?? [];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-semibold font-heading" data-testid="text-dashboard-title">Planning Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Overview of all department requests for Studio, Email & Web
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search submissions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-9"
            data-testid="input-dashboard-search"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
              onClick={() => setSearchQuery("")}
              data-testid="button-clear-search"
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-5">
                <Skeleton className="h-4 w-24 mb-3" />
                <Skeleton className="h-8 w-16" />
              </CardContent>
            </Card>
          ))
        ) : (
          <>
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <FileText className="h-4 w-4" />
                  <span className="text-sm font-medium">Total Requests</span>
                </div>
                <p className="text-3xl font-bold" data-testid="text-total-requests">{totalSubmissions}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm font-medium">Confirmed</span>
                </div>
                <p className="text-3xl font-bold" data-testid="text-confirmed-count">{confirmedCount}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm font-medium">Tentative</span>
                </div>
                <p className="text-3xl font-bold" data-testid="text-tentative-count">{tentativeCount}</p>
              </CardContent>
            </Card>
            <Link href="/approvals">
              <Card className={pendingApprovalCount > 0 ? "hover-elevate cursor-pointer border-amber-500/30" : ""}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <AlertCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">Pending Approval</span>
                  </div>
                  <p className={`text-3xl font-bold ${pendingApprovalCount > 0 ? "text-amber-600 dark:text-amber-400" : ""}`} data-testid="text-pending-count">{pendingApprovalCount}</p>
                </CardContent>
              </Card>
            </Link>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
              <Palette className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Studio</p>
              <p className="text-xl font-bold" data-testid="text-studio-count">{functionCounts.Studio}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="text-xl font-bold" data-testid="text-email-count">{functionCounts.Email}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
              <Globe className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Web</p>
              <p className="text-xl font-bold" data-testid="text-web-count">{functionCounts.Web}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {query.length >= 2 && (
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <h2 className="text-base font-semibold font-heading" data-testid="text-search-results-heading">
                Search Results
              </h2>
              <span className="text-sm text-muted-foreground" data-testid="text-search-count">
                {searchResults.length} {searchResults.length === 1 ? "result" : "results"} for "{searchQuery.trim()}"
              </span>
            </div>
            {searchResults.length > 0 ? (
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {searchResults.map((sub) => {
                  const dept = deptMap.get(sub.departmentId);
                  return (
                    <div
                      key={sub.id}
                      className="flex items-start gap-3 p-3 rounded-md bg-muted/40 hover-elevate cursor-pointer"
                      onClick={() => setSelectedSubmission(sub)}
                      data-testid={`card-search-result-${sub.id}`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{sub.activity}</p>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <span className="text-xs text-muted-foreground">{dept?.name}</span>
                          <Badge variant="secondary" className="text-xs">{sub.status}</Badge>
                          {sub.approvalStatus && sub.approvalStatus !== "approved" && (
                            <Badge
                              variant={sub.approvalStatus === "denied" ? "destructive" : "outline"}
                              className="text-xs"
                            >
                              {sub.approvalStatus === "pending" ? "Pending Approval" : sub.approvalStatus === "sent_back" ? "Sent Back" : "Denied"}
                            </Badge>
                          )}
                          {sub.functionsRequired.map((fn) => (
                            <Badge key={fn} variant="outline" className="text-xs">{fn}</Badge>
                          ))}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">{sub.deliveryDate}</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No submissions match your search</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-5">
            <h2 className="text-base font-semibold mb-4 font-heading" data-testid="text-recent-heading">Recent Submissions</h2>
            {isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Skeleton className="h-10 w-10 rounded-md" />
                    <div className="flex-1 space-y-1">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : recentSubmissions && recentSubmissions.length > 0 ? (
              <div className="space-y-3">
                {recentSubmissions.map((sub) => {
                  const dept = deptMap.get(sub.departmentId);
                  return (
                    <div
                      key={sub.id}
                      className="flex items-start gap-3 p-3 rounded-md bg-muted/40 hover-elevate cursor-pointer"
                      onClick={() => setSelectedSubmission(sub)}
                      data-testid={`card-submission-${sub.id}`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{sub.activity}</p>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <span className="text-xs text-muted-foreground">{dept?.name}</span>
                          <Badge variant="secondary" className="text-xs">
                            {sub.status}
                          </Badge>
                          {sub.functionsRequired.map((fn) => (
                            <Badge key={fn} variant="outline" className="text-xs">
                              {fn}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {sub.deliveryDate}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No submissions yet</p>
                <Link href="/submit">
                  <Button variant="outline" className="mt-3" data-testid="button-first-request">
                    Submit your first request
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <h2 className="text-base font-semibold mb-4 font-heading" data-testid="text-dept-breakdown-heading">By Department</h2>
            {isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-8 w-full" />
                ))}
              </div>
            ) : deptSubmissionCounts.length > 0 ? (
              <div className="space-y-2">
                {deptSubmissionCounts.map(({ dept, count }) => {
                  const maxCount = deptSubmissionCounts[0]?.count || 1;
                  const percentage = maxCount > 0 ? (count / maxCount) * 100 : 0;
                  return (
                    <div key={dept.id} className="flex items-center gap-3" data-testid={`row-dept-${dept.id}`}>
                      <span className="text-sm w-36 truncate text-muted-foreground">{dept.name}</span>
                      <div className="flex-1 h-6 bg-muted/40 rounded-md overflow-visible relative">
                        <div
                          className="h-full bg-primary/20 rounded-md transition-all duration-500"
                          style={{ width: `${Math.max(percentage, 2)}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium w-8 text-right tabular-nums">{count}</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-8">
                No department data available
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <SubmissionDetailDialog
        submission={selectedSubmission}
        departmentName={selectedSubmission ? (deptMap.get(selectedSubmission.departmentId)?.name ?? "Unknown") : ""}
        onClose={() => setSelectedSubmission(null)}
        onDelete={(id) => deleteMutation.mutate(id)}
      />
    </div>
  );
}
