import { useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { WORK_TYPES, SCOPE_OPTIONS, FUNCTIONS, STATUS_OPTIONS } from "@/lib/constants";
import { ArrowLeft, Send, Plus, Palette, Mail, Globe, Clock, Info } from "lucide-react";
import { useDepartment } from "@/lib/department-context";
import type { Department, Submission, PlanningDeadline } from "@shared/schema";

const formSchema = z.object({
  departmentId: z.string().min(1, "Please select a department"),
  activity: z.string().min(5, "Please describe the activity (at least 5 characters)"),
  deliveryDate: z.string().min(1, "Please provide a delivery date or timeframe"),
  workType: z.string().min(1, "Please select the work type"),
  scope: z.string().min(1, "Please select the scope"),
  functionsRequired: z.array(z.string()).min(1, "Select at least one function"),
  status: z.string().min(1, "Please select the status"),
  emailDetails: z.string().optional(),
  webDetails: z.string().optional(),
  studioDetails: z.string().optional(),
  generalNotes: z.string().optional(),
  submittedBy: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const functionIcons: Record<string, typeof Palette> = {
  Studio: Palette,
  Email: Mail,
  Web: Globe,
};

function getCurrentQuarter(): { quarter: string; financialYear: string } {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  if (month >= 4 && month <= 6) {
    return { quarter: "Q1", financialYear: `${year}/${year + 1}` };
  } else if (month >= 7 && month <= 9) {
    return { quarter: "Q2", financialYear: `${year}/${year + 1}` };
  } else if (month >= 10 && month <= 12) {
    return { quarter: "Q3", financialYear: `${year}/${year + 1}` };
  } else {
    return { quarter: "Q4", financialYear: `${year - 1}/${year}` };
  }
}

function getCurrentQuarterDeadline(deadlines: PlanningDeadline[]): PlanningDeadline | null {
  const { quarter, financialYear } = getCurrentQuarter();
  return deadlines.find(
    (d) => d.isActive && d.quarter === quarter && d.financialYear === financialYear
  ) ?? null;
}

function isWithinDeadline(deadlines: PlanningDeadline[]): boolean {
  const now = new Date();
  const currentDeadline = getCurrentQuarterDeadline(deadlines);
  if (!currentDeadline) return true;
  return new Date(currentDeadline.deadlineDate) > now;
}

function getNextDeadline(deadlines: PlanningDeadline[]): PlanningDeadline | null {
  const now = new Date();
  const upcoming = deadlines
    .filter((d) => new Date(d.deadlineDate) > now && d.isActive)
    .sort((a, b) => new Date(a.deadlineDate).getTime() - new Date(b.deadlineDate).getTime());
  return upcoming[0] || null;
}

export default function SubmitRequest() {
  const { toast } = useToast();
  const [location, navigate] = useLocation();
  const { selectedDeptId, isAdmin } = useDepartment();

  const params = new URLSearchParams(window.location.search);
  const duplicateId = params.get("duplicate");
  const editId = params.get("edit");
  const isEditMode = !!editId;

  const { data: departments, isLoading: deptsLoading } = useQuery<Department[]>({
    queryKey: ["/api/departments"],
  });

  const { data: deadlines } = useQuery<PlanningDeadline[]>({
    queryKey: ["/api/deadlines/active"],
  });

  const { data: duplicateSource } = useQuery<Submission>({
    queryKey: ["/api/submissions", duplicateId],
    enabled: !!duplicateId,
  });

  const { data: editSource } = useQuery<Submission>({
    queryKey: ["/api/submissions", editId],
    enabled: isEditMode,
  });

  const withinDeadline = deadlines ? isWithinDeadline(deadlines) : true;
  const nextDeadline = deadlines ? getNextDeadline(deadlines) : null;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      departmentId: selectedDeptId ?? "",
      activity: "",
      deliveryDate: "",
      workType: "",
      scope: "",
      functionsRequired: [],
      status: "",
      emailDetails: "",
      webDetails: "",
      studioDetails: "",
      generalNotes: "",
      submittedBy: "",
    },
  });

  const hasPrefilled = useRef(false);
  const prefillSource = editSource || duplicateSource;
  useEffect(() => {
    if (prefillSource && !hasPrefilled.current) {
      hasPrefilled.current = true;
      form.reset({
        departmentId: selectedDeptId && !isAdmin ? selectedDeptId : prefillSource.departmentId,
        activity: prefillSource.activity,
        deliveryDate: prefillSource.deliveryDate,
        workType: prefillSource.workType,
        scope: prefillSource.scope,
        functionsRequired: prefillSource.functionsRequired,
        status: prefillSource.status,
        emailDetails: prefillSource.emailDetails ?? "",
        webDetails: prefillSource.webDetails ?? "",
        studioDetails: prefillSource.studioDetails ?? "",
        generalNotes: prefillSource.generalNotes ?? "",
        submittedBy: prefillSource.submittedBy ?? "",
      });
    }
  }, [prefillSource]);

  const selectedFunctions = form.watch("functionsRequired");
  const addAnotherRef = useRef(false);
  const submitCountRef = useRef(0);

  const mutation = useMutation({
    mutationFn: async (values: FormValues) => {
      const approvalStatus = isAdmin ? "approved" : (withinDeadline ? "approved" : "pending");
      const payload = { ...values, approvalStatus };

      if (isEditMode) {
        if (!isAdmin && editSource?.approvalStatus === "sent_back") {
          (payload as any).approvalStatus = "pending";
        }
        const res = await apiRequest("PATCH", `/api/submissions/${editId}`, payload);
        return res.json();
      }
      const res = await apiRequest("POST", "/api/submissions", payload);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
      if (isEditMode) {
        const msg = !isAdmin && !withinDeadline
          ? "Your changes have been resubmitted for approval."
          : "The planning request has been updated.";
        toast({ title: "Updated", description: msg });
        navigate(isAdmin ? "/submissions" : "/");
        return;
      }
      submitCountRef.current += 1;
      const pendingMsg = !isAdmin && !withinDeadline
        ? " (submitted after the deadline - awaiting approval)"
        : "";
      if (addAnotherRef.current) {
        const keepDept = form.getValues("departmentId");
        const keepName = form.getValues("submittedBy");
        form.reset({
          departmentId: keepDept,
          activity: "",
          deliveryDate: "",
          workType: "",
          scope: "",
          functionsRequired: [],
          status: "",
          emailDetails: "",
          webDetails: "",
          studioDetails: "",
          generalNotes: "",
          submittedBy: keepName,
        });
        addAnotherRef.current = false;
        toast({
          title: "Request submitted",
          description: `Saved! (${submitCountRef.current} submitted this session)${pendingMsg} - form ready for your next request.`,
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        toast({ title: "Request submitted", description: `Your planning request has been saved.${pendingMsg}` });
        navigate(isAdmin ? "/submissions" : "/");
      }
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      addAnotherRef.current = false;
    },
  });

  function onSubmit(values: FormValues) {
    mutation.mutate(values);
  }

  function onSubmitAndAddAnother() {
    addAnotherRef.current = true;
    form.handleSubmit(onSubmit)();
  }

  if (deptsLoading) {
    return (
      <div className="p-6 max-w-3xl mx-auto space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-96" />
        <Card><CardContent className="p-6 space-y-4">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
        </CardContent></Card>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate(isAdmin ? "/submissions" : "/")} className="mb-3 -ml-2" data-testid="button-back">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </Button>
        <h1 className="text-2xl font-semibold font-heading" data-testid="text-submit-title">
          {isEditMode ? "Edit Your Request" : duplicateId ? "Duplicate Request" : "Tell us what you need"}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {isEditMode
            ? "Update the details below and save your changes."
            : duplicateId
            ? "We've pre-filled this from an existing request. Tweak anything you need and submit."
            : "Fill in the details below so the Marketing Services team can plan your work. The more context you can give us, the better we can support you."
          }
        </p>
      </div>

      {!isAdmin && !withinDeadline && !isEditMode && (
        <Card className="mb-6 border-amber-500/30 bg-amber-500/5">
          <CardContent className="p-4 flex items-start gap-3">
            <Info className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium">Heads up - the submission window has closed</p>
              <p className="text-xs text-muted-foreground mt-1">
                You can still submit your request, but it will need to be reviewed and approved by the Marketing Services team before it's scheduled.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {!isAdmin && withinDeadline && nextDeadline && !isEditMode && (
        <Card className="mb-6 border-primary/20 bg-primary/5">
          <CardContent className="p-4 flex items-start gap-3">
            <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium">
                {nextDeadline.quarter} {nextDeadline.financialYear} deadline: {new Date(nextDeadline.deadlineDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Submit before this date and your request will go straight into the plan.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-5">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">About your project</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="departmentId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your department</FormLabel>
                      {selectedDeptId && !isAdmin ? (
                        <>
                          <FormControl>
                            <Input
                              value={departments?.find(d => d.id === selectedDeptId)?.name ?? ""}
                              disabled
                              data-testid="select-department"
                            />
                          </FormControl>
                        </>
                      ) : (
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-department">
                              <SelectValue placeholder="Select department" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {departments?.map((dept) => (
                              <SelectItem key={dept.id} value={dept.id}>
                                {dept.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="submittedBy"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your name (optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Jane Smith" {...field} data-testid="input-submitted-by" />
                      </FormControl>
                      <FormDescription>So we know who to come back to with questions</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="activity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What do you need?</FormLabel>
                    <FormDescription>Give us a brief summary of the project or campaign (1-2 sentences is perfect)</FormDescription>
                    <FormControl>
                      <Textarea
                        placeholder="e.g. We're running our annual recruitment campaign and need new creative assets, email templates, and a landing page..."
                        className="resize-none"
                        rows={3}
                        {...field}
                        data-testid="input-activity"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="deliveryDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>When do you need it?</FormLabel>
                      <FormDescription>A month, quarter, or specific date</FormDescription>
                      <FormControl>
                        <Input placeholder="e.g. July 2026, Q2, or 15 September 2026" {...field} data-testid="input-delivery-date" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>How certain is this?</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-status">
                            <SelectValue placeholder="Confirmed or Tentative" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {STATUS_OPTIONS.map((s) => (
                            <SelectItem key={s} value={s}>{s}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormDescription>Tentative is fine - we just want a heads up</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="workType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Type of work</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-work-type">
                            <SelectValue placeholder="BAU or New" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="BAU">BAU - Business as usual</SelectItem>
                          <SelectItem value="New">New - Something we haven't done before</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="scope"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Scope</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-scope">
                            <SelectValue placeholder="New, Update, or Unsure" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="New">Brand new - starting from scratch</SelectItem>
                          <SelectItem value="Update/Refresh">Update/Refresh - building on existing work</SelectItem>
                          <SelectItem value="Unsure">Not sure yet - we can work it out together</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="functionsRequired"
                render={() => (
                  <FormItem>
                    <FormLabel>Which teams do you need?</FormLabel>
                    <FormDescription>Pick all the Marketing Services functions you'll need help from</FormDescription>
                    <div className="flex flex-wrap gap-3 mt-2">
                      {FUNCTIONS.map((fn) => {
                        const Icon = functionIcons[fn];
                        const isChecked = selectedFunctions.includes(fn);
                        const descriptions: Record<string, string> = {
                          Studio: "Design, copy & creative",
                          Email: "Email campaigns & automation",
                          Web: "Website pages & updates",
                        };
                        return (
                          <FormField
                            key={fn}
                            control={form.control}
                            name="functionsRequired"
                            render={({ field }) => (
                              <FormItem>
                                <label
                                  className={`flex items-center gap-3 px-4 py-3 rounded-md border cursor-pointer transition-colors ${
                                    isChecked
                                      ? "bg-primary/10 border-primary/30"
                                      : "bg-card border-border"
                                  }`}
                                  data-testid={`checkbox-function-${fn.toLowerCase()}`}
                                >
                                  <FormControl>
                                    <Checkbox
                                      checked={isChecked}
                                      onCheckedChange={(checked) => {
                                        const current = field.value as string[];
                                        if (checked) {
                                          field.onChange([...current, fn]);
                                        } else {
                                          field.onChange(current.filter((v) => v !== fn));
                                        }
                                      }}
                                    />
                                  </FormControl>
                                  <Icon className="h-4 w-4" />
                                  <div>
                                    <span className="text-sm font-medium">{fn}</span>
                                    <p className="text-xs text-muted-foreground">{descriptions[fn]}</p>
                                  </div>
                                </label>
                              </FormItem>
                            )}
                          />
                        );
                      })}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {selectedFunctions.includes("Email") && (
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Email Details</h2>
                </div>
                <FormField
                  control={form.control}
                  name="emailDetails"
                  render={({ field }) => (
                    <FormItem>
                      <FormDescription>
                        Help us understand: Do you need advice on approach? How many emails are we talking about? Is this a one-off send or an automated journey? Will your team or the email team be building it?
                      </FormDescription>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us about your email requirements..."
                          className="resize-none"
                          rows={4}
                          {...field}
                          data-testid="input-email-details"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          )}

          {selectedFunctions.includes("Web") && (
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Web Details</h2>
                </div>
                <FormField
                  control={form.control}
                  name="webDetails"
                  render={({ field }) => (
                    <FormItem>
                      <FormDescription>
                        Help us understand: Do you need new pages or updates to existing ones? Do you need advice from the web team on the best approach? Will your team or the web team handle the build?
                      </FormDescription>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us about your web requirements..."
                          className="resize-none"
                          rows={4}
                          {...field}
                          data-testid="input-web-details"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          )}

          {selectedFunctions.includes("Studio") && (
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Palette className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Studio Details</h2>
                </div>
                <FormField
                  control={form.control}
                  name="studioDetails"
                  render={({ field }) => (
                    <FormItem>
                      <FormDescription>
                        Help us understand: Do you need copy, design, or both? What assets do you need (leaflets, posters, social graphics, etc.)? Has any of this been done before that we could update?
                      </FormDescription>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us about your creative requirements..."
                          className="resize-none"
                          rows={4}
                          {...field}
                          data-testid="input-studio-details"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          )}

          <Card>
            <CardContent className="p-6 space-y-4">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Anything else?</h2>
              <FormField
                control={form.control}
                name="generalNotes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Additional notes</FormLabel>
                    <FormDescription>
                      Anything we should know - event dates, external partners, printing requirements, dependencies on other projects, etc.
                    </FormDescription>
                    <FormControl>
                      <Textarea
                        placeholder="Any extra context that would help us plan..."
                        className="resize-none"
                        rows={3}
                        {...field}
                        data-testid="input-general-notes"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <div className="flex justify-end gap-3 flex-wrap">
            <Button type="button" variant="outline" onClick={() => navigate(isAdmin ? "/submissions" : "/")} data-testid="button-cancel">
              Cancel
            </Button>
            {!isEditMode && (
              <Button
                type="button"
                variant="secondary"
                disabled={mutation.isPending}
                onClick={onSubmitAndAddAnother}
                data-testid="button-submit-another"
              >
                {mutation.isPending && addAnotherRef.current ? (
                  "Submitting..."
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-1" />
                    Submit & Add Another
                  </>
                )}
              </Button>
            )}
            <Button
              type="submit"
              disabled={mutation.isPending}
              data-testid="button-submit"
            >
              {mutation.isPending && !addAnotherRef.current ? (
                "Submitting..."
              ) : (
                <>
                  <Send className="h-4 w-4 mr-1" />
                  {isEditMode ? "Save Changes" : "Submit Request"}
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
