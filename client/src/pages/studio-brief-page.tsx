import { useState, useRef } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Palette, Send, CheckCircle2, ArrowLeft, User, FolderOpen,
  Paintbrush, Globe, Mail, StickyNote, Settings2, ChevronRight,
} from "lucide-react";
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

function PillSelect({ options, selected, onChange, testIdPrefix, cols = 3 }: {
  options: string[];
  selected: string[];
  onChange: (vals: string[]) => void;
  testIdPrefix: string;
  cols?: number;
}) {
  return (
    <div className={`flex flex-wrap gap-2`}>
      {options.map((opt) => {
        const active = selected.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(active ? selected.filter((v) => v !== opt) : [...selected, opt])}
            data-testid={`${testIdPrefix}-${opt.toLowerCase().replace(/[\s/]+/g, "-")}`}
            className={`px-3 py-1.5 text-sm border-2 transition-all duration-100 font-medium select-none
              ${active
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:border-primary/50"
              }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function ButtonGroup({ options, value, onChange, testIdPrefix }: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  testIdPrefix: string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(value === opt.value ? "" : opt.value)}
          data-testid={`${testIdPrefix}-${opt.value}`}
          className={`px-4 py-2 text-sm border-2 transition-all duration-100 font-medium
            ${value === opt.value
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground hover:border-primary/50"
            }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function FieldHint({ children }: { children: React.ReactNode }) {
  return <p className="text-xs text-muted-foreground mt-1">{children}</p>;
}

function SectionCard({ number, icon: Icon, title, color, children }: {
  number: number;
  icon: React.ElementType;
  title: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-border bg-card overflow-hidden" id={`section-${number}`}>
      <div className={`flex items-center gap-3 px-5 py-4 border-b border-border ${color}`}>
        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-white/20 text-white font-bold text-sm flex-shrink-0">
          {number}
        </div>
        <Icon className="h-5 w-5 text-white flex-shrink-0" />
        <h2 className="font-semibold font-heading text-white text-base">{title}</h2>
      </div>
      <div className="p-5 space-y-5">
        {children}
      </div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      {children}
      {hint && <FieldHint>{hint}</FieldHint>}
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

  const [form, setForm] = useState(getInitialState());
  const set = <K extends keyof typeof form>(key: K, val: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: val }));

  const handleTeamsChange = (vals: string[]) => {
    set("teamsNeeded", vals);
  };

  const showWeb = form.teamsNeeded.includes("Web");
  const showEmail = form.teamsNeeded.includes("Email");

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
      setSubmitted(true);
    },
    onError: (err: Error) => {
      toast({ title: "Failed to send brief", description: err.message, variant: "destructive" });
    },
  });

  const handleReset = () => {
    setForm(getInitialState());
    setSubmitted(false);
  };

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
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 p-6">
          <div className="flex items-center justify-center h-24 w-24 rounded-full bg-primary/10">
            <CheckCircle2 className="h-12 w-12 text-primary" data-testid="icon-success" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold font-heading">Brief sent!</h1>
            <p className="text-muted-foreground mt-2 max-w-sm">Your studio brief has been sent to the Studio Planner. The team will review it and be in touch.</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={handleReset} data-testid="button-submit-another">
              Submit another brief
            </Button>
            <Button variant="outline" onClick={() => navigate("/")} data-testid="button-go-home">
              Back to home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen">
      {standaloneHeader}
      <div className="flex-1 overflow-auto bg-background">
        <div className="max-w-3xl mx-auto px-6 py-8">

          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <Palette className="h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold font-heading" data-testid="text-page-title">Studio Brief</h1>
            </div>
            <p className="text-muted-foreground">
              Tell us about your project. The more detail you give us, the faster we can get started.
            </p>
          </div>

          {isAdmin && (
            <div className="mb-6 p-4 border-2 border-primary/30 bg-primary/5">
              <Label className="text-sm font-semibold mb-2 block">Submitting on behalf of</Label>
              <Select value={adminDeptId} onValueChange={setAdminDeptId}>
                <SelectTrigger data-testid="select-admin-dept" className="max-w-xs">
                  <SelectValue placeholder="Select department..." />
                </SelectTrigger>
                <SelectContent>
                  {departments?.map((d) => (
                    <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-4">

            <SectionCard number={1} icon={User} title="The basics" color="bg-[#184918]">
              <div className="grid grid-cols-2 gap-4">
                <Field label="Your name">
                  <Input value={form.activityLead} onChange={(e) => set("activityLead", e.target.value)} placeholder="Who's leading this?" data-testid="input-activity-lead" />
                </Field>
                <Field label="Project / activity name">
                  <Input value={form.projectName} onChange={(e) => set("projectName", e.target.value)} placeholder="e.g. Annual Report 2026" data-testid="input-project-name" />
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Team">
                  <Input value={departmentName} disabled className="bg-muted" data-testid="input-team" />
                </Field>
                <Field label="Division">
                  <Input value={divisionName} disabled className="bg-muted" data-testid="input-division" />
                </Field>
              </div>

              <Field label="Is this mapped in the schedule?">
                <ButtonGroup
                  options={[
                    { value: "yes", label: "Yes" },
                    { value: "yes-moved", label: "Yes, but may move" },
                    { value: "no", label: "Not yet" },
                  ]}
                  value={form.isMapped}
                  onChange={(v) => set("isMapped", v)}
                  testIdPrefix="btn-mapped"
                />
              </Field>

              {form.isMapped === "no" && (
                <Field label="Why isn't it mapped?">
                  <ButtonGroup
                    options={[
                      { value: "reactive", label: "Reactive opportunity" },
                      { value: "new-opportunity", label: "New opportunity" },
                      { value: "planned-not-submitted", label: "Planned but not submitted" },
                      { value: "other", label: "Other" },
                    ]}
                    value={form.notMappedReason}
                    onChange={(v) => set("notMappedReason", v)}
                    testIdPrefix="btn-not-mapped"
                  />
                </Field>
              )}

              <Field label="What type of work is this?">
                <ButtonGroup
                  options={[
                    { value: "bau", label: "BAU" },
                    { value: "redo", label: "Redo / update" },
                    { value: "rebrand", label: "New brand" },
                    { value: "new", label: "New work" },
                  ]}
                  value={form.workTypeDetail}
                  onChange={(v) => set("workTypeDetail", v)}
                  testIdPrefix="btn-work-type"
                />
              </Field>

              <Field label="Has this been done before?" hint="Paste a link to previous assets if you have them">
                <Input value={form.doneBefore} onChange={(e) => set("doneBefore", e.target.value)} placeholder="No, or paste a link..." data-testid="input-done-before" />
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Creative delivery date" hint="Can be approximate e.g. Q1, June 2026">
                  <Input value={form.creativeDeliveryDate} onChange={(e) => set("creativeDeliveryDate", e.target.value)} placeholder="e.g. June 2026" data-testid="input-creative-delivery" />
                </Field>
                <Field label="Part 2 delivery (if staggered)">
                  <Input value={form.creativeDeliveryDate2} onChange={(e) => set("creativeDeliveryDate2", e.target.value)} placeholder="e.g. Q2 for extra assets" data-testid="input-creative-delivery-2" />
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Launch / go live date">
                  <Input value={form.launchDate} onChange={(e) => set("launchDate", e.target.value)} placeholder="e.g. September 2026" data-testid="input-launch-date" />
                </Field>
              </div>

              <Field label="Any dependencies?" hint="e.g. External events, partner timelines, annual leave">
                <Textarea value={form.dependencies} onChange={(e) => set("dependencies", e.target.value)} placeholder="Anything we need to know about that could affect timing..." rows={2} className="resize-none" data-testid="input-dependencies" />
              </Field>

              <Field label="How clear is your vision for this?">
                <ButtonGroup
                  options={[
                    { value: "know", label: "I know exactly what I want" },
                    { value: "idea", label: "I have an idea, would like advice" },
                    { value: "advise", label: "Please advise!" },
                  ]}
                  value={form.knowWhatYouWant}
                  onChange={(v) => set("knowWhatYouWant", v)}
                  testIdPrefix="btn-know-what"
                />
              </Field>

              <Field label="Which teams do you need?" hint="Select all that apply — this will unlock extra sections below">
                <PillSelect options={TEAMS_OPTIONS} selected={form.teamsNeeded} onChange={handleTeamsChange} testIdPrefix="pill-team" />
              </Field>
            </SectionCard>

            <SectionCard number={2} icon={FolderOpen} title="About the project" color="bg-[#1a5c1a]">
              <Field label="What is it?" hint="Give us the context — what's the project, why does it exist?">
                <Textarea value={form.whatIsIt} onChange={(e) => set("whatIsIt", e.target.value)} placeholder="Describe the project, the need, the context..." rows={3} className="resize-none" data-testid="input-what-is-it" />
              </Field>
              <Field label="What does success look like?" hint="ROI, CPA, sign-ups, awareness — whatever your measure is">
                <Textarea value={form.projectedOutcome} onChange={(e) => set("projectedOutcome", e.target.value)} placeholder="Expected results, targets, key metrics..." rows={2} className="resize-none" data-testid="input-projected-outcome" />
              </Field>
              <Field label="Who's the audience?">
                <Textarea value={form.audiences} onChange={(e) => set("audiences", e.target.value)} placeholder="Describe who you're trying to reach and what motivates them..." rows={2} className="resize-none" data-testid="input-audiences" />
              </Field>
              <Field label="Any insight to support the work?" hint="Data, research, feedback from previous campaigns">
                <Textarea value={form.insight} onChange={(e) => set("insight", e.target.value)} placeholder="What do we know that should shape the creative?" rows={2} className="resize-none" data-testid="input-insight" />
              </Field>
              <Field label="Strategic aims" hint="Which of the three strategic aims does this sit under?">
                <Textarea value={form.strategicAims} onChange={(e) => set("strategicAims", e.target.value)} placeholder="Reference the relevant strategic aim(s)..." rows={2} className="resize-none" data-testid="input-strategic-aims" />
              </Field>
              <Field label="Relevant documents or links">
                <Textarea value={form.relevantLinks} onChange={(e) => set("relevantLinks", e.target.value)} placeholder="Briefing docs, SharePoint links, research..." rows={2} className="resize-none" data-testid="input-relevant-links" />
              </Field>
              <Field label="Stakeholders / RACI">
                <Textarea value={form.stakeholders} onChange={(e) => set("stakeholders", e.target.value)} placeholder="Who needs to sign off? Is there a RACI?" rows={2} className="resize-none" data-testid="input-stakeholders" />
              </Field>
            </SectionCard>

            <SectionCard number={3} icon={Paintbrush} title="Creative" color="bg-[#1e6e1e]">
              <Field label="Do you need a full creative concept?" hint="Creative concepts are reserved for large or priority projects">
                <ButtonGroup
                  options={[
                    { value: "yes", label: "Yes please" },
                    { value: "no", label: "No, just assets" },
                    { value: "unsure", label: "Not sure" },
                  ]}
                  value={form.needCreativeConcept}
                  onChange={(v) => set("needCreativeConcept", v)}
                  testIdPrefix="btn-creative-concept"
                />
              </Field>
              <Field label="What assets do you need?" hint="Select everything you think you'll need">
                <PillSelect options={ASSETS_OPTIONS} selected={form.assetsNeeded} onChange={(v) => set("assetsNeeded", v)} testIdPrefix="pill-asset" />
              </Field>
              <Field label="If multiple emails — how many and what kind?">
                <Input value={form.emailQuantityDetail} onChange={(e) => set("emailQuantityDetail", e.target.value)} placeholder="e.g. 3 emails for welcome journey..." data-testid="input-email-quantity" />
              </Field>
              <Field label="Do you have existing or draft copy?">
                <Textarea value={form.existingCopy} onChange={(e) => set("existingCopy", e.target.value)} placeholder="Paste copy here or link to a doc..." rows={2} className="resize-none" data-testid="input-existing-copy" />
              </Field>
              <Field label="Any specific images in mind?">
                <Textarea value={form.specificImages} onChange={(e) => set("specificImages", e.target.value)} placeholder="Describe the imagery, or link to references..." rows={2} className="resize-none" data-testid="input-specific-images" />
              </Field>
              <Field label="Key CTAs and messaging">
                <Textarea value={form.ctasMessaging} onChange={(e) => set("ctasMessaging", e.target.value)} placeholder="What do you want people to do or feel?" rows={2} className="resize-none" data-testid="input-ctas" />
              </Field>
              <Field label="Anything outside brand guidelines or mindsets?">
                <Textarea value={form.outsideBrand} onChange={(e) => set("outsideBrand", e.target.value)} placeholder="Flag anything that might need special consideration..." rows={2} className="resize-none" data-testid="input-outside-brand" />
              </Field>
            </SectionCard>

            {showWeb && (
              <SectionCard number={4} icon={Globe} title="Website" color="bg-[#246b6b]">
                <Field label="Are you making edits yourself or do you need the web team?">
                  <ButtonGroup
                    options={[
                      { value: "self", label: "I'm trained — doing it myself" },
                      { value: "support", label: "I need web team support" },
                    ]}
                    value={form.webEdits}
                    onChange={(v) => set("webEdits", v)}
                    testIdPrefix="btn-web-edits"
                  />
                </Field>
                <Field label="What type of web request is this?">
                  <ButtonGroup
                    options={[
                      { value: "update", label: "Webpage update" },
                      { value: "new", label: "New page / section" },
                      { value: "structural", label: "Structural change" },
                      { value: "other", label: "Something else" },
                    ]}
                    value={form.webRequestType}
                    onChange={(v) => set("webRequestType", v)}
                    testIdPrefix="btn-web-type"
                  />
                </Field>
              </SectionCard>
            )}

            {showEmail && (
              <SectionCard number={showWeb ? 5 : 4} icon={Mail} title="Email" color="bg-[#4a3a6e]">
                <Field label="What type of email is this?">
                  <ButtonGroup
                    options={[
                      { value: "one-off-basic", label: "One-off (basic)" },
                      { value: "one-off-dynamic", label: "One-off (dynamic content)" },
                      { value: "journey", label: "Journey / automation" },
                    ]}
                    value={form.emailType}
                    onChange={(v) => set("emailType", v)}
                    testIdPrefix="btn-email-type"
                  />
                </Field>
                {form.emailType === "journey" && (
                  <Field label="Tell us about the journey">
                    <Textarea value={form.emailJourneyDetail} onChange={(e) => set("emailJourneyDetail", e.target.value)} placeholder="How many emails, what triggers them, what's the flow?" rows={2} className="resize-none" data-testid="input-journey-detail" />
                  </Field>
                )}
                <Field label="Which template?">
                  <ButtonGroup
                    options={[
                      { value: "standard", label: "Standard" },
                      { value: "newsletter", label: "Newsletter" },
                      { value: "unknown", label: "I'm not sure" },
                    ]}
                    value={form.emailTemplate}
                    onChange={(v) => set("emailTemplate", v)}
                    testIdPrefix="btn-email-template"
                  />
                </Field>
                {form.emailTemplate && form.emailTemplate !== "unknown" && (
                  <Field label="Specify the template">
                    <Input value={form.emailTemplateSpecify} onChange={(e) => set("emailTemplateSpecify", e.target.value)} placeholder="Template name or reference..." data-testid="input-template-specify" />
                  </Field>
                )}
                <Field label="A/B testing?">
                  <ButtonGroup
                    options={[
                      { value: "yes", label: "Yes" },
                      { value: "no", label: "No" },
                    ]}
                    value={form.abTesting}
                    onChange={(v) => set("abTesting", v)}
                    testIdPrefix="btn-ab-testing"
                  />
                </Field>
                {form.abTesting === "yes" && (
                  <Field label="What elements do you want to test?">
                    <Input value={form.abElements} onChange={(e) => set("abElements", e.target.value)} placeholder="e.g. Subject line, CTA, imagery..." data-testid="input-ab-elements" />
                  </Field>
                )}
                <Field label="Audience / segments">
                  <Textarea value={form.emailAudience} onChange={(e) => set("emailAudience", e.target.value)} placeholder="Who's receiving this and which segments?" rows={2} className="resize-none" data-testid="input-email-audience" />
                </Field>
              </SectionCard>
            )}

            <SectionCard number={showWeb && showEmail ? 6 : showWeb || showEmail ? 5 : 4} icon={StickyNote} title="Anything else?" color="bg-[#4a4a4a]">
              <Field label="Any other information?" hint="Anything we haven't covered that would help us">
                <Textarea value={form.otherInfo} onChange={(e) => set("otherInfo", e.target.value)} placeholder="Constraints, sensitivities, key stakeholder preferences, inspiration..." rows={4} className="resize-none" data-testid="input-other-info" />
              </Field>
            </SectionCard>

            <div className="border border-border bg-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <Settings2 className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Studio Settings</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Priority">
                  <ButtonGroup
                    options={[
                      { value: "low", label: "Low" },
                      { value: "medium", label: "Medium" },
                      { value: "high", label: "High" },
                      { value: "urgent", label: "Urgent" },
                    ]}
                    value={form.priority}
                    onChange={(v) => set("priority", v || "medium")}
                    testIdPrefix="btn-priority"
                  />
                </Field>
                <Field label="Estimated size (T-shirt sizing)">
                  <ButtonGroup
                    options={[
                      { value: "XS", label: "XS" },
                      { value: "S", label: "S" },
                      { value: "M", label: "M" },
                      { value: "L", label: "L" },
                      { value: "XL", label: "XL" },
                    ]}
                    value={form.tshirtSize}
                    onChange={(v) => set("tshirtSize", v)}
                    testIdPrefix="btn-tshirt"
                  />
                </Field>
              </div>
            </div>

            {isAdmin && !adminDeptId && (
              <p className="text-sm text-muted-foreground text-right" data-testid="text-admin-dept-required">
                Select a department above before sending.
              </p>
            )}

            <div className="flex justify-end pb-8">
              <Button
                onClick={() => sendBriefMutation.mutate()}
                disabled={sendBriefMutation.isPending || !departmentName}
                data-testid="button-send-brief"
                size="lg"
                className="gap-2 px-8"
              >
                <Send className="h-4 w-4" />
                {sendBriefMutation.isPending ? "Sending..." : "Send to Studio"}
              </Button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
