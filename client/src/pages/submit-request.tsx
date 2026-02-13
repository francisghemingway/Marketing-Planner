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
import { ArrowLeft, Send, Plus, Palette, Mail, Globe } from "lucide-react";
import { useDepartment } from "@/lib/department-context";
import type { Department, Submission } from "@shared/schema";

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

  const { data: duplicateSource } = useQuery<Submission>({
    queryKey: ["/api/submissions", duplicateId],
    enabled: !!duplicateId,
  });

  const { data: editSource } = useQuery<Submission>({
    queryKey: ["/api/submissions", editId],
    enabled: isEditMode,
  });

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
      if (isEditMode) {
        const res = await apiRequest("PATCH", `/api/submissions/${editId}`, values);
        return res.json();
      }
      const res = await apiRequest("POST", "/api/submissions", values);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/submissions"] });
      if (isEditMode) {
        toast({ title: "Updated", description: "The planning request has been updated." });
        navigate(isAdmin ? "/submissions" : "/");
        return;
      }
      submitCountRef.current += 1;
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
          description: `Saved! (${submitCountRef.current} submitted this session) - form ready for your next request.`,
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        toast({ title: "Request submitted", description: "Your planning request has been saved." });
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
        <Button variant="ghost" onClick={() => navigate("/")} className="mb-3 -ml-2" data-testid="button-back">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </Button>
        <h1 className="text-2xl font-semibold font-heading" data-testid="text-submit-title">
          {isEditMode ? "Edit Planning Request" : duplicateId ? "Duplicate Planning Request" : "New Planning Request"}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {isEditMode
            ? "Update the details below and save your changes."
            : duplicateId
            ? "This form has been pre-filled from an existing request. Make any changes and submit."
            : "Submit your project requirements for Marketing Services support"}
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-5">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Project Details</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="departmentId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Department</FormLabel>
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
                      <FormLabel>Your Name (optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Jane Smith" {...field} data-testid="input-submitted-by" />
                      </FormControl>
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
                    <FormLabel>Activity / Project</FormLabel>
                    <FormDescription>Provide a summary of the project (1-2 sentences)</FormDescription>
                    <FormControl>
                      <Textarea
                        placeholder="e.g. Annual regular giving recruitment via Face to Face campaign"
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
                      <FormLabel>Delivery / Launch Date</FormLabel>
                      <FormDescription>Month/year, quarter, or specific date</FormDescription>
                      <FormControl>
                        <Input placeholder="e.g. July 2026 or Q2 2026-27" {...field} data-testid="input-delivery-date" />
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
                      <FormLabel>Status</FormLabel>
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
                      <FormLabel>Work Type</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-work-type">
                            <SelectValue placeholder="BAU or New" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {WORK_TYPES.map((t) => (
                            <SelectItem key={t} value={t}>{t}</SelectItem>
                          ))}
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
                          {SCOPE_OPTIONS.map((s) => (
                            <SelectItem key={s} value={s}>{s}</SelectItem>
                          ))}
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
                    <FormLabel>Functions Required</FormLabel>
                    <FormDescription>Select which Marketing Services functions you need</FormDescription>
                    <div className="flex flex-wrap gap-3 mt-2">
                      {FUNCTIONS.map((fn) => {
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
                                  className={`flex items-center gap-2 px-4 py-2.5 rounded-md border cursor-pointer transition-colors ${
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
                                  <span className="text-sm font-medium">{fn}</span>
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
                        Please share: Do you need advice from the email team? How many emails? One-off or automated journey? Will you or the email team build it?
                      </FormDescription>
                      <FormControl>
                        <Textarea
                          placeholder="Describe your email requirements..."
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
                        Please share: Do you need advice from the web team? New pages, amends, or both? Will you or the web team handle this?
                      </FormDescription>
                      <FormControl>
                        <Textarea
                          placeholder="Describe your web requirements..."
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
                        Please share: Do you need copy or design support? List assets needed. Have assets been developed before? If so, are they suitable for updating?
                      </FormDescription>
                      <FormControl>
                        <Textarea
                          placeholder="Describe your studio/creative requirements..."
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
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Additional Information</h2>
              <FormField
                control={form.control}
                name="generalNotes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>General Notes</FormLabel>
                    <FormDescription>
                      Include dependencies such as external event dates, partners, printing requirements, etc.
                    </FormDescription>
                    <FormControl>
                      <Textarea
                        placeholder="Any additional notes or dependencies..."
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
                    <Plus className="h-4 w-4 mr-2" />
                    Submit & Add Another
                  </>
                )}
              </Button>
            )}
            <Button type="submit" disabled={mutation.isPending} data-testid="button-submit">
              {mutation.isPending ? (
                isEditMode ? "Saving..." : "Submitting..."
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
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
