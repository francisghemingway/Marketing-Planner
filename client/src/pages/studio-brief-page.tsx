import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Palette, Send, ChevronDown, CheckCircle2, ArrowLeft } from "lucide-react";
import { useDepartment } from "@/lib/department-context";
import { useLocation } from "wouter";
import { ThemeToggle } from "@/components/theme-toggle";
import type { Department } from "@shared/schema";
import anthonyNolanLogo from "@assets/image_1773821307380.png";

const TEAMS_OPTIONS = [
  "Copy", "Design", "Web", "Email", "Social Media",
  "Paid Acquisition", "Celeb", "PR", "Storyteller", "Don't know / I'd like advice",
];

const ASSETS_OPTIONS = [
  "Animation", "Booklet", "Clothing or merchandise", "Digital paid ads",
  "Email header and/or asset", "Event stand", "Flyer", "Mailing (letter, envelopes etc)",
  "OOH", "Organic social media asset", "Poster", "PowerPoint presentation",
  "Pull up banner", "Report", "Webpage header and/or asset",
  "Video and/or editing", "Don't know / please advise",
];

function SectionHeader({ title, open, onToggle }: { title: string; open: boolean; onToggle: () => void }) {
  return (
    <CollapsibleTrigger asChild onClick={onToggle}>
      <button
        type="button"
        className="flex items-center justify-between w-full py-2 px-3 bg-muted/60 hover:bg-muted text-sm font-semibold text-left"
        data-testid={`section-${title.toLowerCase().replace(/\s+/g, "-")}`}
      >
        {title}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
    </CollapsibleTrigger>
  );
}

function MultiCheckbox({ options, selected, onChange, testIdPrefix }: {
  options: string[];
  selected: string[];
  onChange: (vals: string[]) => void;
  testIdPrefix: string;
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map((opt) => (
        <label key={opt} className="flex items-center gap-2 text-sm cursor-pointer">
          <Checkbox
            checked={selected.includes(opt)}
            onCheckedChange={(checked) => {
              onChange(checked ? [...selected, opt] : selected.filter((v) => v !== opt));
            }}
            data-testid={`${testIdPrefix}-${opt.toLowerCase().replace(/[\s/]+/g, "-")}`}
          />
          {opt}
        </label>
      ))}
    </div>
  );
}

function getInitialState() {
  return {
    projectName: "",
    activityLead: "",
    isMapped: "",
    notMappedReason: "",
    workTypeDetail: "",
    doneBefore: "",
    creativeDeliveryDate: "",
    creativeDeliveryDate2: "",
    launchDate: "",
    dependencies: "",
    knowWhatYouWant: "",
    teamsNeeded: [] as string[],
    whatIsIt: "",
    projectedOutcome: "",
    audiences: "",
    insight: "",
    strategicAims: "",
    relevantLinks: "",
    stakeholders: "",
    needCreativeConcept: "",
    assetsNeeded: [] as string[],
    emailQuantityDetail: "",
    existingCopy: "",
    specificImages: "",
    ctasMessaging: "",
    outsideBrand: "",
    webEdits: "",
    webRequestType: "",
    emailType: "",
    emailJourneyDetail: "",
    emailTemplate: "",
    emailTemplateSpecify: "",
    abTesting: "",
    abElements: "",
    emailAudience: "",
    otherInfo: "",
    priority: "medium",
    tshirtSize: "",
  };
}

export default function StudioBriefPage() {
  const { toast } = useToast();
  const { selectedDeptId, isAdmin } = useDepartment();
  const [, navigate] = useLocation();
  const [submitted, setSubmitted] = useState(false);
  const [adminDeptId, setAdminDeptId] = useState("");

  const { data: departments } = useQuery<Department[]>({
    queryKey: ["/api/departments"],
  });

  const effectiveDeptId = isAdmin ? adminDeptId : (selectedDeptId ?? "");
  const currentDept = departments?.find((d) => d.id === effectiveDeptId);
  const departmentName = currentDept?.name ?? "";
  const divisionName = currentDept?.division ?? "";

  const [sections, setSections] = useState({
    basic: true, project: true, creative: true, website: false, email: false, other: false,
  });
  const toggle = (key: keyof typeof sections) => setSections((s) => ({ ...s, [key]: !s[key] }));

  const [form, setForm] = useState(getInitialState());
  const set = <K extends keyof typeof form>(key: K, val: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: val }));

  const handleTeamsChange = (vals: string[]) => {
    set("teamsNeeded", vals);
    if (vals.includes("Web") && !form.teamsNeeded.includes("Web")) {
      setSections((s) => ({ ...s, website: true }));
    }
    if (vals.includes("Email") && !form.teamsNeeded.includes("Email")) {
      setSections((s) => ({ ...s, email: true }));
    }
  };

  const compileBrief = (): string => {
    const lines: string[] = [];
    const add = (label: string, val: string) => { if (val.trim()) lines.push(`${label}: ${val.trim()}`); };
    const addSection = (title: string) => { lines.push(""); lines.push(`--- ${title} ---`); };

    addSection("BASIC INFORMATION");
    add("Project/Activity Lead", form.activityLead);
    add("Team", departmentName);
    add("Division", divisionName);
    add("Project/Activity Name", form.projectName);
    add("Mapped in schedule", form.isMapped);
    if (form.isMapped === "no" && form.notMappedReason) add("Reason not mapped", form.notMappedReason);
    add("Work type", form.workTypeDetail === "bau" ? "BAU work" : form.workTypeDetail === "redo" ? "Redo/update of existing" : form.workTypeDetail === "rebrand" ? "Needs redoing in new brand" : form.workTypeDetail === "new" ? "New project/piece of work" : "");
    add("Done before", form.doneBefore);
    add("Creative delivery date", form.creativeDeliveryDate);
    add("Creative delivery date (part 2)", form.creativeDeliveryDate2);
    add("Launch/go live date", form.launchDate);
    add("Dependencies", form.dependencies);
    add("Know what you want", form.knowWhatYouWant === "know" ? "I know what I want" : form.knowWhatYouWant === "idea" ? "I have an idea but would like advice" : form.knowWhatYouWant === "advise" ? "I don't know – please advise" : "");
    if (form.teamsNeeded.length) add("Teams needed", form.teamsNeeded.join(", "));

    addSection("PROJECT INFORMATION");
    add("What is it", form.whatIsIt);
    add("Projected outcome", form.projectedOutcome);
    add("Audience(s)", form.audiences);
    add("Insight", form.insight);
    add("Strategic aims", form.strategicAims);
    add("Relevant links", form.relevantLinks);
    add("Stakeholders/RACI", form.stakeholders);

    addSection("CREATIVE");
    add("Full creative concept needed", form.needCreativeConcept);
    if (form.assetsNeeded.length) add("Proposed assets", form.assetsNeeded.join(", "));
    add("Email quantity/detail", form.emailQuantityDetail);
    add("Existing/draft copy", form.existingCopy);
    add("Specific images", form.specificImages);
    add("CTAs/messaging", form.ctasMessaging);
    add("Outside brand/mindsets", form.outsideBrand);

    if (form.teamsNeeded.includes("Web")) {
      addSection("WEBSITE");
      add("Making edits yourself or need support", form.webEdits === "self" ? "Making edits myself (trained)" : form.webEdits === "support" ? "Need web team support" : "");
      add("Request type", form.webRequestType === "update" ? "Webpage update" : form.webRequestType === "new" ? "New webpage/section" : form.webRequestType === "structural" ? "Structural change" : form.webRequestType === "other" ? "Something else" : "");
    }

    if (form.teamsNeeded.includes("Email")) {
      addSection("EMAIL");
      add("Email type", form.emailType === "one-off-basic" ? "One-off email (basic)" : form.emailType === "one-off-dynamic" ? "One-off email (dynamic content)" : form.emailType === "journey" ? "Email journey/automation" : "");
      if (form.emailType === "journey") add("Journey detail", form.emailJourneyDetail);
      add("Template", form.emailTemplate === "standard" ? "Standard template" : form.emailTemplate === "newsletter" ? "Newsletter template" : form.emailTemplate === "unknown" ? "Unknown" : "");
      add("Specify template", form.emailTemplateSpecify);
      add("A/B testing", form.abTesting);
      if (form.abTesting === "yes") add("A/B elements to test", form.abElements);
      add("Audience/segments", form.emailAudience);
    }

    if (form.otherInfo.trim()) {
      addSection("OTHER INFORMATION");
      lines.push(form.otherInfo.trim());
    }

    return lines.join("\n").trim();
  };

  const sendBriefMutation = useMutation({
    mutationFn: async () => {
      const briefText = compileBrief();
      const projectData = {
        name: form.projectName || `Brief from ${departmentName}`,
        description: [
          `Department: ${departmentName}`,
          divisionName ? `Division: ${divisionName}` : "",
          `Lead: ${form.activityLead}`,
          `Delivery: ${form.creativeDeliveryDate}`,
        ].filter(Boolean).join("\n"),
        brief: briefText || null,
        status: "not-started",
        priority: form.priority,
        tshirtSize: form.tshirtSize || null,
        copyRequired: form.teamsNeeded.includes("Copy"),
        startDate: null,
        dueDate: null,
        clientName: departmentName,
      };
      const res = await apiRequest("POST", "/api/studio-brief", projectData);
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Brief sent!", description: "Your brief has been sent to the Studio Planner." });
      setForm(getInitialState());
      setSections({ basic: true, project: true, creative: true, website: false, email: false, other: false });
      setSubmitted(true);
    },
    onError: (err: Error) => {
      toast({ title: "Failed to send brief", description: err.message, variant: "destructive" });
    },
  });

  const handleReset = () => {
    setForm(getInitialState());
    setSections({ basic: true, project: true, creative: true, website: false, email: false, other: false });
    setSubmitted(false);
  };

  const showWeb = form.teamsNeeded.includes("Web");
  const showEmail = form.teamsNeeded.includes("Email");

  const standaloneHeader = (
    <header className="flex items-center justify-between gap-3 px-4 py-3 border-b bg-background sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/")}
          data-testid="button-back-home"
          className="gap-1.5"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <div className="h-5 w-px bg-border" />
        <div className="flex items-center gap-2">
          <img src={anthonyNolanLogo} alt="Anthony Nolan" className="h-6 w-6 rounded object-cover" />
          <span className="text-sm font-semibold font-heading">Brief Studio</span>
        </div>
      </div>
      <ThemeToggle />
    </header>
  );

  if (submitted) {
    return (
      <div className="flex flex-col h-screen">
        {standaloneHeader}
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 p-6">
          <CheckCircle2 className="h-16 w-16 text-primary" data-testid="icon-success" />
          <h1 className="text-2xl font-semibold font-heading">Brief sent!</h1>
          <p className="text-muted-foreground">Your studio brief has been sent to the Studio Planner. The team will be in touch.</p>
          <Button onClick={handleReset} data-testid="button-submit-another">
            Submit another brief
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen">
      {standaloneHeader}
      <div className="flex-1 overflow-auto">
      <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Palette className="h-5 w-5 text-primary" />
          <h1 className="text-2xl font-semibold font-heading" data-testid="text-page-title">Brief Studio</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Submit a creative brief directly to the Studio team. Fill in as much detail as you can.
        </p>
      </div>

      {isAdmin && (
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="space-y-1">
              <Label>Submitting on behalf of</Label>
              <Select value={adminDeptId} onValueChange={setAdminDeptId}>
                <SelectTrigger data-testid="select-admin-dept">
                  <SelectValue placeholder="Select department..." />
                </SelectTrigger>
                <SelectContent>
                  {departments?.map((d) => (
                    <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">

        <Collapsible open={sections.basic}>
          <SectionHeader title="Basic Information" open={sections.basic} onToggle={() => toggle("basic")} />
          <CollapsibleContent className="space-y-3 pt-3 px-1">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Project / Activity Lead</Label>
                <Input value={form.activityLead} onChange={(e) => set("activityLead", e.target.value)} placeholder="Your name" data-testid="input-activity-lead" />
              </div>
              <div className="space-y-1">
                <Label>Team</Label>
                <Input value={departmentName} disabled className="bg-muted" data-testid="input-team" />
              </div>
              <div className="space-y-1">
                <Label>Division</Label>
                <Input value={divisionName} disabled className="bg-muted" data-testid="input-division" />
              </div>
              <div className="space-y-1">
                <Label>Project / Activity Name</Label>
                <Input value={form.projectName} onChange={(e) => set("projectName", e.target.value)} placeholder="e.g. Annual Report 2026" data-testid="input-project-name" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Is it mapped in the schedule?</Label>
                <Select value={form.isMapped} onValueChange={(v) => set("isMapped", v)}>
                  <SelectTrigger data-testid="select-is-mapped"><SelectValue placeholder="Select..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="yes-moved">Yes, but timescale may move</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {form.isMapped === "no" && (
                <div className="space-y-1">
                  <Label>If no, why not?</Label>
                  <Select value={form.notMappedReason} onValueChange={(v) => set("notMappedReason", v)}>
                    <SelectTrigger data-testid="select-not-mapped-reason"><SelectValue placeholder="Select reason..." /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="reactive">Reactive opportunity</SelectItem>
                      <SelectItem value="new-opportunity">New opportunity</SelectItem>
                      <SelectItem value="planned-not-submitted">Planned but not submitted</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Is this...</Label>
                <Select value={form.workTypeDetail} onValueChange={(v) => set("workTypeDetail", v)}>
                  <SelectTrigger data-testid="select-work-type-detail"><SelectValue placeholder="Select..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bau">BAU work</SelectItem>
                    <SelectItem value="redo">Redo / update of existing work</SelectItem>
                    <SelectItem value="rebrand">Needs redoing in new brand</SelectItem>
                    <SelectItem value="new">New project / piece of work</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label>Done before? (link to previous assets)</Label>
                <Input value={form.doneBefore} onChange={(e) => set("doneBefore", e.target.value)} placeholder="No, or paste link..." data-testid="input-done-before" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Creative delivery date</Label>
                <Input value={form.creativeDeliveryDate} onChange={(e) => set("creativeDeliveryDate", e.target.value)} placeholder="e.g. Q1, June 2026..." data-testid="input-creative-delivery" />
              </div>
              <div className="space-y-1">
                <Label>Delivery date (part 2, if staggered)</Label>
                <Input value={form.creativeDeliveryDate2} onChange={(e) => set("creativeDeliveryDate2", e.target.value)} placeholder="e.g. Q2 for additional assets..." data-testid="input-creative-delivery-2" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Launch / go live date</Label>
                <Input value={form.launchDate} onChange={(e) => set("launchDate", e.target.value)} placeholder="e.g. September 2026..." data-testid="input-launch-date" />
              </div>
              <div className="space-y-1">
                <Label>Do you know what you want?</Label>
                <Select value={form.knowWhatYouWant} onValueChange={(v) => set("knowWhatYouWant", v)}>
                  <SelectTrigger data-testid="select-know-what-you-want"><SelectValue placeholder="Select..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="know">I know what I want</SelectItem>
                    <SelectItem value="idea">I have an idea but would like advice</SelectItem>
                    <SelectItem value="advise">I don't know – please advise</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1">
              <Label>Dependencies</Label>
              <Textarea value={form.dependencies} onChange={(e) => set("dependencies", e.target.value)} placeholder="External event dates, internal dates, annual leave, partner feedback timings..." rows={2} className="resize-none" data-testid="input-dependencies" />
            </div>

            <div className="space-y-1">
              <Label>Teams needed</Label>
              <MultiCheckbox options={TEAMS_OPTIONS} selected={form.teamsNeeded} onChange={handleTeamsChange} testIdPrefix="check-team" />
            </div>
          </CollapsibleContent>
        </Collapsible>

        <Collapsible open={sections.project}>
          <SectionHeader title="Project Information" open={sections.project} onToggle={() => toggle("project")} />
          <CollapsibleContent className="space-y-3 pt-3 px-1">
            <div className="space-y-1">
              <Label>What is it? (brief description)</Label>
              <Textarea value={form.whatIsIt} onChange={(e) => set("whatIsIt", e.target.value)} placeholder="Describe the project, the need, context..." rows={3} className="resize-none" data-testid="input-what-is-it" />
            </div>
            <div className="space-y-1">
              <Label>Projected outcome (ROI, CPA, objectives)</Label>
              <Textarea value={form.projectedOutcome} onChange={(e) => set("projectedOutcome", e.target.value)} placeholder="Expected results, targets..." rows={2} className="resize-none" data-testid="input-projected-outcome" />
            </div>
            <div className="space-y-1">
              <Label>Audience(s)</Label>
              <Textarea value={form.audiences} onChange={(e) => set("audiences", e.target.value)} placeholder="Who are you trying to reach?" rows={2} className="resize-none" data-testid="input-audiences" />
            </div>
            <div className="space-y-1">
              <Label>Insight to support the work</Label>
              <Textarea value={form.insight} onChange={(e) => set("insight", e.target.value)} placeholder="Data, results, feedback from previous similar work..." rows={2} className="resize-none" data-testid="input-insight" />
            </div>
            <div className="space-y-1">
              <Label>Strategic aims alignment</Label>
              <Textarea value={form.strategicAims} onChange={(e) => set("strategicAims", e.target.value)} placeholder="Does this sit under one of the three strategic aims?" rows={2} className="resize-none" data-testid="input-strategic-aims" />
            </div>
            <div className="space-y-1">
              <Label>Links to relevant documents</Label>
              <Textarea value={form.relevantLinks} onChange={(e) => set("relevantLinks", e.target.value)} placeholder="Briefing documents, SharePoint links..." rows={2} className="resize-none" data-testid="input-relevant-links" />
            </div>
            <div className="space-y-1">
              <Label>Stakeholders / RACI</Label>
              <Textarea value={form.stakeholders} onChange={(e) => set("stakeholders", e.target.value)} placeholder="Who are the stakeholders? Is there a RACI?" rows={2} className="resize-none" data-testid="input-stakeholders" />
            </div>
          </CollapsibleContent>
        </Collapsible>

        <Collapsible open={sections.creative}>
          <SectionHeader title="Creative" open={sections.creative} onToggle={() => toggle("creative")} />
          <CollapsibleContent className="space-y-3 pt-3 px-1">
            <div className="space-y-1">
              <Label>Do you need a full creative concept?</Label>
              <Textarea value={form.needCreativeConcept} onChange={(e) => set("needCreativeConcept", e.target.value)} placeholder="Creative concepts are only for large or priority projects..." rows={2} className="resize-none" data-testid="input-creative-concept" />
            </div>
            <div className="space-y-1">
              <Label>Proposed assets needed</Label>
              <MultiCheckbox options={ASSETS_OPTIONS} selected={form.assetsNeeded} onChange={(v) => set("assetsNeeded", v)} testIdPrefix="check-asset" />
            </div>
            <div className="space-y-1">
              <Label>If multiple emails, list quantity and detail</Label>
              <Input value={form.emailQuantityDetail} onChange={(e) => set("emailQuantityDetail", e.target.value)} placeholder="e.g. 3 emails for welcome journey..." data-testid="input-email-quantity" />
            </div>
            <div className="space-y-1">
              <Label>Existing or draft copy?</Label>
              <Textarea value={form.existingCopy} onChange={(e) => set("existingCopy", e.target.value)} placeholder="If yes, provide in a word doc. If no, who should we speak to?" rows={2} className="resize-none" data-testid="input-existing-copy" />
            </div>
            <div className="space-y-1">
              <Label>Specific images to be used?</Label>
              <Textarea value={form.specificImages} onChange={(e) => set("specificImages", e.target.value)} placeholder="Do they have full consent? Need a photoshoot?" rows={2} className="resize-none" data-testid="input-specific-images" />
            </div>
            <div className="space-y-1">
              <Label>CTAs / specific messaging</Label>
              <Textarea value={form.ctasMessaging} onChange={(e) => set("ctasMessaging", e.target.value)} placeholder="What are the calls to action?" rows={2} className="resize-none" data-testid="input-ctas" />
            </div>
            <div className="space-y-1">
              <Label>Does this need to sit outside the brand?</Label>
              <Textarea value={form.outsideBrand} onChange={(e) => set("outsideBrand", e.target.value)} placeholder="If so, what is the insight to support this?" rows={2} className="resize-none" data-testid="input-outside-brand" />
            </div>
          </CollapsibleContent>
        </Collapsible>

        {showWeb && (
          <Collapsible open={sections.website}>
            <SectionHeader title="Website" open={sections.website} onToggle={() => toggle("website")} />
            <CollapsibleContent className="space-y-3 pt-3 px-1">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label>Making edits yourself or need support?</Label>
                  <Select value={form.webEdits} onValueChange={(v) => set("webEdits", v)}>
                    <SelectTrigger data-testid="select-web-edits"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="self">Making edits myself (trained)</SelectItem>
                      <SelectItem value="support">Need web team support</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <Label>Type of request</Label>
                  <Select value={form.webRequestType} onValueChange={(v) => set("webRequestType", v)}>
                    <SelectTrigger data-testid="select-web-request-type"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="update">Webpage update</SelectItem>
                      <SelectItem value="new">New webpage / section</SelectItem>
                      <SelectItem value="structural">Structural change</SelectItem>
                      <SelectItem value="other">Something else</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        )}

        {showEmail && (
          <Collapsible open={sections.email}>
            <SectionHeader title="Email" open={sections.email} onToggle={() => toggle("email")} />
            <CollapsibleContent className="space-y-3 pt-3 px-1">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label>Email type</Label>
                  <Select value={form.emailType} onValueChange={(v) => set("emailType", v)}>
                    <SelectTrigger data-testid="select-email-type"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="one-off-basic">One-off email (basic)</SelectItem>
                      <SelectItem value="one-off-dynamic">One-off email (dynamic content)</SelectItem>
                      <SelectItem value="journey">Email journey / automation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {form.emailType === "journey" && (
                  <div className="space-y-1">
                    <Label>Number of emails & duration</Label>
                    <Input value={form.emailJourneyDetail} onChange={(e) => set("emailJourneyDetail", e.target.value)} placeholder="e.g. 3 emails over 1 month..." data-testid="input-email-journey-detail" />
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label>Template selection</Label>
                  <Select value={form.emailTemplate} onValueChange={(v) => set("emailTemplate", v)}>
                    <SelectTrigger data-testid="select-email-template"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard template</SelectItem>
                      <SelectItem value="newsletter">Newsletter template</SelectItem>
                      <SelectItem value="unknown">Unknown / share an idea</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <Label>Specify template (if known)</Label>
                  <Input value={form.emailTemplateSpecify} onChange={(e) => set("emailTemplateSpecify", e.target.value)} placeholder="Template name or reference..." data-testid="input-email-template-specify" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label>A/B testing required?</Label>
                  <Select value={form.abTesting} onValueChange={(v) => set("abTesting", v)}>
                    <SelectTrigger data-testid="select-ab-testing"><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {form.abTesting === "yes" && (
                  <div className="space-y-1">
                    <Label>Elements to test</Label>
                    <Input value={form.abElements} onChange={(e) => set("abElements", e.target.value)} placeholder="Subject lines, CTAs, images, headlines..." data-testid="input-ab-elements" />
                  </div>
                )}
              </div>
              <div className="space-y-1">
                <Label>Audience / segments for targeted messaging</Label>
                <Textarea value={form.emailAudience} onChange={(e) => set("emailAudience", e.target.value)} placeholder="Identify specific audience and email segments..." rows={2} className="resize-none" data-testid="input-email-audience" />
              </div>
            </CollapsibleContent>
          </Collapsible>
        )}

        <Collapsible open={sections.other}>
          <SectionHeader title="Any Other Information" open={sections.other} onToggle={() => toggle("other")} />
          <CollapsibleContent className="space-y-3 pt-3 px-1">
            <Textarea value={form.otherInfo} onChange={(e) => set("otherInfo", e.target.value)} placeholder="Any other information we may need to know..." rows={3} className="resize-none" data-testid="input-other-info" />
          </CollapsibleContent>
        </Collapsible>

        <div className="border-t pt-4 space-y-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Studio Planner Settings</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label>Priority</Label>
              <Select value={form.priority} onValueChange={(v) => set("priority", v)}>
                <SelectTrigger data-testid="select-priority"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>T-Shirt Size</Label>
              <Select value={form.tshirtSize} onValueChange={(v) => set("tshirtSize", v)}>
                <SelectTrigger data-testid="select-tshirt-size"><SelectValue placeholder="Estimate..." /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="S">S - Small</SelectItem>
                  <SelectItem value="M">M - Medium</SelectItem>
                  <SelectItem value="L">L - Large</SelectItem>
                  <SelectItem value="XL">XL - Extra Large</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {isAdmin && !adminDeptId && (
          <p className="text-sm text-muted-foreground text-right pr-1" data-testid="text-admin-dept-required">
            Select a department above before sending.
          </p>
        )}
        <div className="flex justify-end pt-2 pb-6">
          <Button
            onClick={() => sendBriefMutation.mutate()}
            disabled={sendBriefMutation.isPending || !departmentName}
            data-testid="button-send-brief"
            size="lg"
          >
            <Send className="h-4 w-4 mr-2" />
            {sendBriefMutation.isPending ? "Sending..." : "Send to Studio"}
          </Button>
        </div>
      </div>
      </div>
      </div>
    </div>
  );
}
