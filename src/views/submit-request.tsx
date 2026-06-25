"use client";
import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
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
import { ArrowLeft, ArrowRight, Send, Plus, Palette, Mail, Globe, Clock, Info, Check, CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format, parse } from "date-fns";
import { useDepartment } from "@/lib/department-context";
import type { Department, Submission, PlanningDeadline } from "@shared/schema";

const formSchema = z.object({
  departmentId: z.string().min(1, "Please select a department"),
  activity: z.string().min(5, "Please describe the activity (at least 5 characters)"),
  deliveryDate: z.string().min(1, "Please provide a delivery date or timeframe"),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  workType: z.string().min(1, "Please select the work type"),
  scope: z.string().min(1, "Please select the scope"),
  functionsRequired: z.array(z.string()).min(1, "Select at least one function"),
  status: z.string().min(1, "Please select the status"),
  emailDetails: z.string().optional(),
  webDetails: z.string().optional(),
  studioDetails: z.string().optional(),
  generalNotes: z.string().optional(),
  submittedBy: z.string().min(1, "Your name is required"),
});

type FormValues = z.infer<typeof formSchema>;

const functionIcons: Record<string, typeof Palette> = {
  Studio: Palette,
  Email: Mail,
  Web: Globe,
};

const functionDescriptions: Record<string, string> = {
  Studio: "Design, copy & creative",
  Email: "Email campaigns & automation",
  Web: "Website pages & updates",
};

function getCurrentQuarter(): { quarter: string; financialYear: string } {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  if (month >= 4 && month <= 6) return { quarter: "Q1", financialYear: `${year}/${year + 1}` };
  if (month >= 7 && month <= 9) return { quarter: "Q2", financialYear: `${year}/${year + 1}` };
  if (month >= 10 && month <= 12) return { quarter: "Q3", financialYear: `${year}/${year + 1}` };
  return { quarter: "Q4", financialYear: `${year - 1}/${year}` };
}

function getCurrentQuarterDeadline(deadlines: PlanningDeadline[]): PlanningDeadline | null {
  const { quarter, financialYear } = getCurrentQuarter();
  return deadlines.find((d) => d.isActive && d.quarter === quarter && d.financialYear === financialYear) ?? null;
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

const STEPS = [
  { label: "The basics", description: "What and when" },
  { label: "The details", description: "How we can help" },
  { label: "Review", description: "Check & submit" },
];

export default function SubmitRequest() {
  const { toast } = useToast();
  const router = useRouter();
  const { selectedDeptId, isAdmin } = useDepartment();
  const [step, setStep] = useState(0);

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
      startDate: "",
      endDate: "",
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
        startDate: prefillSource.startDate ?? "",
        endDate: prefillSource.endDate ?? "",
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
      const payload = {
        ...values,
        approvalStatus,
        startDate: values.startDate || null,
        endDate: values.endDate || null,
      };
      if (isEditMode) {
        if (!isAdmin) {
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
        const msg = !isAdmin
          ? "Your changes have been resubmitted for approval."
          : "The planning request has been updated.";
        toast({ title: "Updated", description: msg });
        router.push(isAdmin ? "/submissions" : "/");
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
          startDate: "",
          endDate: "",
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
        setStep(0);
        toast({
          title: "Request submitted",
          description: `Saved! (${submitCountRef.current} submitted this session)${pendingMsg} - form ready for your next request.`,
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        toast({ title: "Request submitted", description: `Your planning request has been saved.${pendingMsg}` });
        router.push(isAdmin ? "/submissions" : "/");
      }
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      addAnotherRef.current = false;
    },
  });

  async function validateStep(stepIndex: number): Promise<boolean> {
    if (stepIndex === 0) {
      const result = await form.trigger(["activity", "deliveryDate", "departmentId", "submittedBy"]);
      return result;
    }
    if (stepIndex === 1) {
      const result = await form.trigger(["functionsRequired", "workType", "scope", "status"]);
      return result;
    }
    return true;
  }

  async function handleNext() {
    const valid = await validateStep(step);
    if (valid) {
      setStep((s) => Math.min(s + 1, STEPS.length - 1));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleBack() {
    setStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function onSubmit(values: FormValues) {
    if (values.startDate && values.endDate && values.endDate < values.startDate) {
      toast({ title: "Invalid dates", description: "End date must be on or after start date", variant: "destructive" });
      return;
    }
    mutation.mutate(values);
  }

  function onSubmitAndAddAnother() {
    addAnotherRef.current = true;
    form.handleSubmit(onSubmit)();
  }

  const values = form.watch();
  const deptName = departments?.find((d) => d.id === values.departmentId)?.name ?? "";

  if (deptsLoading) {
    return (
      <div className="p-6 max-w-2xl mx-auto space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-96" />
        <Card><CardContent className="p-6 space-y-4">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
        </CardContent></Card>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => router.push(isAdmin ? "/submissions" : "/")} className="mb-3 -ml-2" data-testid="button-back">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </Button>
        <h1 className="text-2xl font-semibold font-heading" data-testid="text-submit-title">
          {isEditMode ? "Edit Request" : duplicateId ? "Duplicate Request" : "New Request"}
        </h1>
      </div>

      {!isAdmin && !withinDeadline && !isEditMode && step === 0 && (
        <Card className="mb-6 border-amber-500/30 bg-amber-500/5">
          <CardContent className="p-4 flex items-start gap-3">
            <Info className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium">The submission window has closed</p>
              <p className="text-xs text-muted-foreground mt-1">
                You can still submit, but it will need approval from the Marketing Services team.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {!isAdmin && withinDeadline && nextDeadline && !isEditMode && step === 0 && (
        <Card className="mb-6 border-primary/20 bg-primary/5">
          <CardContent className="p-4 flex items-start gap-3">
            <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium">
                Deadline: {new Date(nextDeadline.deadlineDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Submit before then and it goes straight into the plan.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center gap-2 mb-6" data-testid="progress-steps">
        {STEPS.map((s, i) => (
          <div key={i} className="flex items-center gap-2 flex-1">
            <div className={`flex items-center justify-center h-7 w-7 rounded-full text-xs font-medium flex-shrink-0 transition-colors ${
              i < step ? "bg-primary text-primary-foreground" :
              i === step ? "bg-primary text-primary-foreground" :
              "bg-muted text-muted-foreground"
            }`}>
              {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </div>
            <div className="min-w-0 hidden sm:block">
              <p className={`text-xs font-medium truncate ${i === step ? "" : "text-muted-foreground"}`}>{s.label}</p>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-px ${i < step ? "bg-primary" : "bg-border"}`} />
            )}
          </div>
        ))}
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {step === 0 && (
            <Card>
              <CardContent className="p-6 space-y-5">
                <div>
                  <h2 className="text-lg font-semibold font-heading">What do you need?</h2>
                  <p className="text-sm text-muted-foreground mt-1">Just the essentials to start with.</p>
                </div>

                <FormField
                  control={form.control}
                  name="activity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Describe your project <span className="text-destructive">*</span></FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g. Annual recruitment campaign - need creative assets, email templates, and a landing page"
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

                <FormField
                  control={form.control}
                  name="deliveryDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>When do you need it? <span className="text-destructive">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. July 2026, Q2, or a specific date" {...field} data-testid="input-delivery-date" />
                      </FormControl>
                      <FormDescription>
                        A general timeframe for this work
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="startDate"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Start date <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant="outline"
                                className={`justify-start text-left font-normal ${!field.value ? "text-muted-foreground" : ""}`}
                                data-testid="input-start-date"
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {field.value
                                  ? format(parse(field.value, "yyyy-MM-dd", new Date()), "d MMM yyyy")
                                  : "Pick a date"}
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value ? parse(field.value, "yyyy-MM-dd", new Date()) : undefined}
                              onSelect={(date: Date | undefined) => field.onChange(date ? format(date, "yyyy-MM-dd") : "")}
                              initialFocus
                            />
                            {field.value && (
                              <div className="p-2 border-t">
                                <Button variant="ghost" size="sm" className="w-full" onClick={() => field.onChange("")}>
                                  Clear
                                </Button>
                              </div>
                            )}
                          </PopoverContent>
                        </Popover>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="endDate"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>End date <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant="outline"
                                className={`justify-start text-left font-normal ${!field.value ? "text-muted-foreground" : ""}`}
                                data-testid="input-end-date"
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {field.value
                                  ? format(parse(field.value, "yyyy-MM-dd", new Date()), "d MMM yyyy")
                                  : "Pick a date"}
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value ? parse(field.value, "yyyy-MM-dd", new Date()) : undefined}
                              onSelect={(date: Date | undefined) => field.onChange(date ? format(date, "yyyy-MM-dd") : "")}
                              initialFocus
                            />
                            {field.value && (
                              <div className="p-2 border-t">
                                <Button variant="ghost" size="sm" className="w-full" onClick={() => field.onChange("")}>
                                  Clear
                                </Button>
                              </div>
                            )}
                          </PopoverContent>
                        </Popover>
                      </FormItem>
                    )}
                  />
                </div>

                {isAdmin && (
                  <FormField
                    control={form.control}
                    name="departmentId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Department</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-department">
                              <SelectValue placeholder="Select department" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {departments?.map((dept) => (
                              <SelectItem key={dept.id} value={dept.id}>{dept.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                <FormField
                  control={form.control}
                  name="submittedBy"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your name <span className="text-destructive">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="So we know who to contact" {...field} data-testid="input-submitted-by" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <Card>
                <CardContent className="p-6 space-y-5">
                  <div>
                    <h2 className="text-lg font-semibold font-heading">Which teams do you need? <span className="text-destructive text-base font-normal">*</span></h2>
                    <p className="text-sm text-muted-foreground mt-1">Pick all that apply.</p>
                  </div>

                  <FormField
                    control={form.control}
                    name="functionsRequired"
                    render={() => (
                      <FormItem>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {(["Studio", "Email", "Web"] as const).map((fn) => {
                            const Icon = functionIcons[fn];
                            const isChecked = selectedFunctions.includes(fn);
                            return (
                              <FormField
                                key={fn}
                                control={form.control}
                                name="functionsRequired"
                                render={({ field }) => (
                                  <FormItem>
                                    <label
                                      className={`flex flex-col items-center gap-2 p-4 rounded-md border cursor-pointer text-center transition-colors ${
                                        isChecked ? "bg-primary/10 border-primary/30" : "bg-card border-border"
                                      }`}
                                      data-testid={`checkbox-function-${fn.toLowerCase()}`}
                                    >
                                      <FormControl>
                                        <Checkbox
                                          checked={isChecked}
                                          className="sr-only"
                                          onCheckedChange={(checked) => {
                                            const current = field.value as string[];
                                            field.onChange(checked ? [...current, fn] : current.filter((v) => v !== fn));
                                          }}
                                        />
                                      </FormControl>
                                      <Icon className={`h-6 w-6 ${isChecked ? "text-primary" : "text-muted-foreground"}`} />
                                      <span className="text-sm font-medium">{fn}</span>
                                      <span className="text-xs text-muted-foreground">{functionDescriptions[fn]}</span>
                                      {isChecked && <Check className="h-4 w-4 text-primary" />}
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

              {selectedFunctions.includes("Studio") && (
                <Card>
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <Palette className="h-4 w-4 text-primary" />
                      <h3 className="text-sm font-medium">Studio brief</h3>
                    </div>
                    <FormField
                      control={form.control}
                      name="studioDetails"
                      render={({ field }) => (
                        <FormItem>
                          <FormDescription>What do you need from the studio team? (copy, design, assets, etc.)</FormDescription>
                          <FormControl>
                            <Textarea placeholder="e.g. Need poster design and social graphics for campaign launch..." className="resize-none" rows={3} {...field} data-testid="input-studio-details" />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>
              )}

              {selectedFunctions.includes("Email") && (
                <Card>
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-primary" />
                      <h3 className="text-sm font-medium">Email brief</h3>
                    </div>
                    <FormField
                      control={form.control}
                      name="emailDetails"
                      render={({ field }) => (
                        <FormItem>
                          <FormDescription>How many emails? One-off or automated journey? Who's building it?</FormDescription>
                          <FormControl>
                            <Textarea placeholder="e.g. Series of 3 welcome emails for new sign-ups..." className="resize-none" rows={3} {...field} data-testid="input-email-details" />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>
              )}

              {selectedFunctions.includes("Web") && (
                <Card>
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-primary" />
                      <h3 className="text-sm font-medium">Web brief</h3>
                    </div>
                    <FormField
                      control={form.control}
                      name="webDetails"
                      render={({ field }) => (
                        <FormItem>
                          <FormDescription>New pages or updates? Need advice on approach?</FormDescription>
                          <FormControl>
                            <Textarea placeholder="e.g. Need a new landing page for the campaign..." className="resize-none" rows={3} {...field} data-testid="input-web-details" />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardContent className="p-5 space-y-4">
                  <h3 className="text-sm font-medium">A few more details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <FormField
                      control={form.control}
                      name="workType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Type <span className="text-destructive">*</span></FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-work-type">
                                <SelectValue placeholder="Select..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="BAU">BAU</SelectItem>
                              <SelectItem value="New">New</SelectItem>
                              <SelectItem value="Canva template">Canva template</SelectItem>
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
                          <FormLabel>Scope <span className="text-destructive">*</span></FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-scope">
                                <SelectValue placeholder="Select..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="New">New</SelectItem>
                              <SelectItem value="Update/Refresh">Update</SelectItem>
                              <SelectItem value="Unsure">Unsure</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="status"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Certainty <span className="text-destructive">*</span></FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-status">
                                <SelectValue placeholder="Select..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Confirmed">Confirmed</SelectItem>
                              <SelectItem value="Tentative">Tentative</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="generalNotes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Anything else? <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
                        <FormControl>
                          <Textarea placeholder="Event dates, dependencies, printing needs..." className="resize-none" rows={2} {...field} data-testid="input-general-notes" />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            </div>
          )}

          {step === 2 && (
            <Card>
              <CardContent className="p-6 space-y-5">
                <div>
                  <h2 className="text-lg font-semibold font-heading">Review your request</h2>
                  <p className="text-sm text-muted-foreground mt-1">Check everything looks right before submitting.</p>
                </div>

                <div className="space-y-4">
                  <ReviewRow label="Department" value={deptName} />
                  <ReviewRow label="Project" value={values.activity} />
                  <ReviewRow label="Delivery" value={values.deliveryDate} />
                  {(values.startDate || values.endDate) && (
                    <ReviewRow
                      label="Specific dates"
                      value={[
                        values.startDate ? format(parse(values.startDate, "yyyy-MM-dd", new Date()), "d MMM yyyy") : "",
                        values.endDate ? format(parse(values.endDate, "yyyy-MM-dd", new Date()), "d MMM yyyy") : "",
                      ].filter(Boolean).join(" \u2013 ")}
                    />
                  )}
                  <ReviewRow label="Submitted by" value={values.submittedBy || "Not specified"} />

                  <div className="border-t pt-4">
                    <p className="text-xs text-muted-foreground mb-2">Teams needed</p>
                    <div className="flex gap-2 flex-wrap">
                      {values.functionsRequired.map((fn) => {
                        const Icon = functionIcons[fn];
                        return (
                          <Badge key={fn} variant="secondary" className="gap-1">
                            <Icon className="h-3 w-3" />
                            {fn}
                          </Badge>
                        );
                      })}
                    </div>
                  </div>

                  {values.studioDetails && <ReviewRow label="Studio brief" value={values.studioDetails} />}
                  {values.emailDetails && <ReviewRow label="Email brief" value={values.emailDetails} />}
                  {values.webDetails && <ReviewRow label="Web brief" value={values.webDetails} />}

                  <div className="border-t pt-4 grid grid-cols-3 gap-3">
                    <ReviewRow label="Type" value={values.workType} />
                    <ReviewRow label="Scope" value={values.scope} />
                    <ReviewRow label="Certainty" value={values.status} />
                  </div>

                  {values.generalNotes && <ReviewRow label="Notes" value={values.generalNotes} />}
                </div>

                {!isAdmin && !withinDeadline && (
                  <div className="flex items-start gap-2 rounded-md bg-amber-500/5 border border-amber-500/20 p-3">
                    <Info className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-muted-foreground">
                      This will be submitted for approval as it's outside the deadline window.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          <div className="flex justify-between gap-3 mt-6 flex-wrap">
            {step > 0 ? (
              <Button type="button" variant="outline" onClick={handleBack} data-testid="button-step-back">
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back
              </Button>
            ) : (
              <Button type="button" variant="outline" onClick={() => router.push(isAdmin ? "/submissions" : "/")} data-testid="button-cancel">
                Cancel
              </Button>
            )}

            <div className="flex gap-3 flex-wrap">
              {step < STEPS.length - 1 && (
                <Button type="button" onClick={handleNext} data-testid="button-step-next">
                  Next
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              )}

              {step === STEPS.length - 1 && (
                <>
                  {!isEditMode && (
                    <Button
                      type="button"
                      variant="secondary"
                      disabled={mutation.isPending}
                      onClick={onSubmitAndAddAnother}
                      data-testid="button-submit-another"
                    >
                      {mutation.isPending && addAnotherRef.current ? "Submitting..." : (
                        <><Plus className="h-4 w-4 mr-1" />Submit & Add Another</>
                      )}
                    </Button>
                  )}
                  <Button
                    type="submit"
                    disabled={mutation.isPending}
                    data-testid="button-submit"
                  >
                    {mutation.isPending && !addAnotherRef.current ? "Submitting..." : (
                      <><Send className="h-4 w-4 mr-1" />{isEditMode ? "Save Changes" : "Submit Request"}</>
                    )}
                  </Button>
                </>
              )}
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
      <p className="text-sm whitespace-pre-wrap">{value}</p>
    </div>
  );
}
