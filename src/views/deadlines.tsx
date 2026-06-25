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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { Plus, Calendar, Trash2, Pencil, Clock } from "lucide-react";
import { QUARTER_VALUES } from "@/lib/constants";
import type { PlanningDeadline } from "@shared/schema";

function getCurrentFY(): string {
  const now = new Date();
  const startYear = now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1;
  return `${startYear}/${(startYear + 1).toString().slice(-2)}`;
}

function getNextFY(): string {
  const now = new Date();
  const startYear = (now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1) + 1;
  return `${startYear}/${(startYear + 1).toString().slice(-2)}`;
}

const FY_OPTIONS = [getCurrentFY(), getNextFY()];

export default function Deadlines() {
  const { toast } = useToast();
  const [showDialog, setShowDialog] = useState(false);
  const [editingDeadline, setEditingDeadline] = useState<PlanningDeadline | null>(null);
  const [formQuarter, setFormQuarter] = useState("");
  const [formFY, setFormFY] = useState(getCurrentFY());
  const [formDate, setFormDate] = useState("");
  const [formDescription, setFormDescription] = useState("");

  const { data: deadlines, isLoading } = useQuery<PlanningDeadline[]>({
    queryKey: ["/api/deadlines"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: { quarter: string; financialYear: string; deadlineDate: string; description: string; isActive: boolean }) => {
      const res = await apiRequest("POST", "/api/deadlines", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/deadlines"] });
      queryClient.invalidateQueries({ queryKey: ["/api/deadlines/active"] });
      toast({ title: "Deadline created", description: "The planning deadline has been set." });
      closeDialog();
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const res = await apiRequest("PATCH", `/api/deadlines/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/deadlines"] });
      queryClient.invalidateQueries({ queryKey: ["/api/deadlines/active"] });
      toast({ title: "Updated", description: "The deadline has been updated." });
      closeDialog();
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/deadlines/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/deadlines"] });
      queryClient.invalidateQueries({ queryKey: ["/api/deadlines/active"] });
      toast({ title: "Deleted", description: "The deadline has been removed." });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  function closeDialog() {
    setShowDialog(false);
    setEditingDeadline(null);
    setFormQuarter("");
    setFormFY(getCurrentFY());
    setFormDate("");
    setFormDescription("");
  }

  function openEdit(d: PlanningDeadline) {
    setEditingDeadline(d);
    setFormQuarter(d.quarter);
    setFormFY(d.financialYear);
    setFormDate(new Date(d.deadlineDate).toISOString().split("T")[0]);
    setFormDescription(d.description || "");
    setShowDialog(true);
  }

  function handleSave() {
    if (!formQuarter || !formDate) {
      toast({ title: "Missing fields", description: "Please fill in the quarter and deadline date.", variant: "destructive" });
      return;
    }
    const payload = {
      quarter: formQuarter,
      financialYear: formFY,
      deadlineDate: new Date(formDate).toISOString(),
      description: formDescription || null,
      isActive: true,
    };
    if (editingDeadline) {
      updateMutation.mutate({ id: editingDeadline.id, data: payload });
    } else {
      createMutation.mutate(payload as any);
    }
  }

  const now = new Date();
  const activeDeadlines = deadlines?.filter((d) => d.isActive) ?? [];
  const inactiveDeadlines = deadlines?.filter((d) => !d.isActive) ?? [];

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-semibold font-heading" data-testid="text-deadlines-title">
            Submission Deadlines
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Set quarterly deadlines for departments to submit their planning requests. Requests submitted after the deadline will need your approval.
          </p>
        </div>
        <Button
          onClick={() => { setEditingDeadline(null); setFormQuarter(""); setFormFY(getCurrentFY()); setFormDate(""); setFormDescription(""); setShowDialog(true); }}
          data-testid="button-add-deadline"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Deadline
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}><CardContent className="p-4"><Skeleton className="h-16 w-full" /></CardContent></Card>
          ))}
        </div>
      ) : activeDeadlines.length === 0 && inactiveDeadlines.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-40" />
            <h2 className="text-lg font-semibold font-heading mb-2">No deadlines set yet</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Set quarterly deadlines so departments know when to submit their plans. Without deadlines, all submissions go straight into the plan.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {activeDeadlines.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Active Deadlines</h2>
              {activeDeadlines
                .sort((a, b) => new Date(a.deadlineDate).getTime() - new Date(b.deadlineDate).getTime())
                .map((d) => {
                  const isPast = new Date(d.deadlineDate) < now;
                  return (
                    <Card key={d.id} data-testid={`card-deadline-${d.id}`}>
                      <CardContent className="p-4 flex items-center gap-4 flex-wrap">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-md flex-shrink-0 ${isPast ? "bg-muted" : "bg-primary/10"}`}>
                          <Clock className={`h-5 w-5 ${isPast ? "text-muted-foreground" : "text-primary"}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="text-sm font-medium">{d.quarter} {d.financialYear}</p>
                            {isPast ? (
                              <Badge variant="secondary" className="text-xs">Past</Badge>
                            ) : (
                              <Badge variant="default" className="text-xs">Upcoming</Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            Deadline: {new Date(d.deadlineDate).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                          </p>
                          {d.description && (
                            <p className="text-xs text-muted-foreground mt-1">{d.description}</p>
                          )}
                        </div>
                        <div className="flex gap-1 flex-shrink-0">
                          <Button variant="ghost" size="icon" onClick={() => openEdit(d)} data-testid={`button-edit-deadline-${d.id}`}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon" data-testid={`button-delete-deadline-${d.id}`}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete this deadline?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This will remove the {d.quarter} {d.financialYear} deadline. Departments will be able to submit freely without needing approval.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Keep it</AlertDialogCancel>
                                <AlertDialogAction onClick={() => deleteMutation.mutate(d.id)}>Delete</AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
            </div>
          )}
        </div>
      )}

      <Dialog open={showDialog} onOpenChange={(open) => { if (!open) closeDialog(); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingDeadline ? "Edit Deadline" : "Add Submission Deadline"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Quarter</label>
                <Select value={formQuarter} onValueChange={setFormQuarter}>
                  <SelectTrigger data-testid="select-deadline-quarter">
                    <SelectValue placeholder="Select quarter" />
                  </SelectTrigger>
                  <SelectContent>
                    {QUARTER_VALUES.map((q) => (
                      <SelectItem key={q} value={q}>{q}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Financial Year</label>
                <Select value={formFY} onValueChange={setFormFY}>
                  <SelectTrigger data-testid="select-deadline-fy">
                    <SelectValue placeholder="Select FY" />
                  </SelectTrigger>
                  <SelectContent>
                    {FY_OPTIONS.map((fy) => (
                      <SelectItem key={fy} value={fy}>{fy}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Submission deadline date</label>
              <Input
                type="date"
                value={formDate}
                onChange={(e) => setFormDate(e.target.value)}
                data-testid="input-deadline-date"
              />
              <p className="text-xs text-muted-foreground">Requests submitted after this date will need your approval</p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description (optional)</label>
              <Textarea
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                placeholder="e.g. Submit all Q2 project requests by this date for guaranteed scheduling"
                rows={2}
                className="resize-none"
                data-testid="input-deadline-description"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={closeDialog}>Cancel</Button>
            <Button
              onClick={handleSave}
              disabled={createMutation.isPending || updateMutation.isPending}
              data-testid="button-save-deadline"
            >
              {(createMutation.isPending || updateMutation.isPending) ? "Saving..." : editingDeadline ? "Save Changes" : "Create Deadline"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
