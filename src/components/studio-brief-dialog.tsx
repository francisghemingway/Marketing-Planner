"use client";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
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
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Palette, Send, ChevronDown } from "lucide-react";
import type { Submission } from "@shared/schema";

interface StudioBriefDialogProps {
  submission: Submission;
  departmentName: string;
  divisionName?: string;
}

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
        className="flex items-center justify-between w-full py-2 px-3 rounded-md bg-muted/60 hover:bg-muted text-sm font-semibold text-left"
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

function mapWorkType(wt: string): string {
  if (wt === "BAU") return "bau";
  if (wt === "New") return "new";
  return "";
}

function mapFunctionsToTeams(fns: string[]): string[] {
  const mapped: string[] = [];
  for (const fn of fns) {
    if (fn === "Studio") { mapped.push("Design"); }
    else if (fn === "Email") { mapped.push("Email"); }
    else if (fn === "Web") { mapped.push("Web"); }
  }
  return mapped;
}

export function StudioBriefDialog({ submission, departmentName, divisionName }: StudioBriefDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const [sections, setSections] = useState({
    basic: true,
    project: true,
    creative: true,
    website: false,
    email: false,
    other: false,
  });

  const toggle = (key: keyof typeof sections) => setSections((s) => ({ ...s, [key]: !s[key] }));

  const [activityLead, setActivityLead] = useState("");
  const [isMapped, setIsMapped] = useState("");
  const [notMappedReason, setNotMappedReason] = useState("");
  const [workTypeDetail, setWorkTypeDetail] = useState("");
  const [doneBefore, setDoneBefore] = useState("");
  const [creativeDeliveryDate, setCreativeDeliveryDate] = useState("");
  const [creativeDeliveryDate2, setCreativeDeliveryDate2] = useState("");
  const [launchDate, setLaunchDate] = useState("");
  const [dependencies, setDependencies] = useState("");
  const [knowWhatYouWant, setKnowWhatYouWant] = useState("");
  const [teamsNeeded, setTeamsNeeded] = useState<string[]>([]);

  const [whatIsIt, setWhatIsIt] = useState("");
  const [projectedOutcome, setProjectedOutcome] = useState("");
  const [audiences, setAudiences] = useState("");
  const [insight, setInsight] = useState("");
  const [strategicAims, setStrategicAims] = useState("");
  const [relevantLinks, setRelevantLinks] = useState("");
  const [stakeholders, setStakeholders] = useState("");

  const [needCreativeConcept, setNeedCreativeConcept] = useState("");
  const [assetsNeeded, setAssetsNeeded] = useState<string[]>([]);
  const [emailQuantityDetail, setEmailQuantityDetail] = useState("");
  const [existingCopy, setExistingCopy] = useState("");
  const [specificImages, setSpecificImages] = useState("");
  const [ctasMessaging, setCtasMessaging] = useState("");
  const [outsideBrand, setOutsideBrand] = useState("");

  const [webEdits, setWebEdits] = useState("");
  const [webRequestType, setWebRequestType] = useState("");

  const [emailType, setEmailType] = useState("");
  const [emailJourneyDetail, setEmailJourneyDetail] = useState("");
  const [emailTemplate, setEmailTemplate] = useState("");
  const [emailTemplateSpecify, setEmailTemplateSpecify] = useState("");
  const [abTesting, setAbTesting] = useState("");
  const [abElements, setAbElements] = useState("");
  const [emailAudience, setEmailAudience] = useState("");

  const [otherInfo, setOtherInfo] = useState("");

  const [priority, setPriority] = useState("medium");
  const [tshirtSize, setTshirtSize] = useState("");

  const resetForm = () => {
    const initialTeams = mapFunctionsToTeams(submission.functionsRequired);
    setActivityLead(submission.submittedBy || "");
    setIsMapped("");
    setNotMappedReason("");
    setWorkTypeDetail(mapWorkType(submission.workType));
    setDoneBefore("");
    setCreativeDeliveryDate(submission.deliveryDate || "");
    setCreativeDeliveryDate2("");
    setLaunchDate("");
    setDependencies("");
    setKnowWhatYouWant("");
    setTeamsNeeded(initialTeams);
    setWhatIsIt(submission.studioDetails || "");
    setProjectedOutcome("");
    setAudiences("");
    setInsight("");
    setStrategicAims("");
    setRelevantLinks("");
    setStakeholders("");
    setNeedCreativeConcept("");
    setAssetsNeeded([]);
    setEmailQuantityDetail("");
    setExistingCopy("");
    setSpecificImages("");
    setCtasMessaging("");
    setOutsideBrand("");
    setWebEdits("");
    setWebRequestType("");
    setEmailType("");
    setEmailJourneyDetail("");
    setEmailTemplate("");
    setEmailTemplateSpecify("");
    setAbTesting("");
    setAbElements("");
    setEmailAudience("");
    setOtherInfo(submission.generalNotes || "");
    setPriority("medium");
    setTshirtSize("");
    setSections({
      basic: true,
      project: true,
      creative: true,
      website: initialTeams.includes("Web"),
      email: initialTeams.includes("Email"),
      other: false,
    });
  };

  const compileBrief = (): string => {
    const lines: string[] = [];
    const add = (label: string, val: string) => { if (val.trim()) lines.push(`${label}: ${val.trim()}`); };
    const addSection = (title: string) => { lines.push(""); lines.push(`--- ${title} ---`); };

    addSection("BASIC INFORMATION");
    add("Project/Activity Lead", activityLead);
    add("Team", departmentName);
    add("Division", divisionName || "");
    add("Project/Activity Name", submission.activity);
    add("Mapped in schedule", isMapped);
    if (isMapped === "no" && notMappedReason) add("Reason not mapped", notMappedReason);
    add("Work type", workTypeDetail === "bau" ? "BAU work" : workTypeDetail === "redo" ? "Redo/update of existing" : workTypeDetail === "rebrand" ? "Needs redoing in new brand" : workTypeDetail === "new" ? "New project/piece of work" : "");
    add("Done before", doneBefore);
    add("Creative delivery date", creativeDeliveryDate);
    add("Creative delivery date (part 2)", creativeDeliveryDate2);
    add("Launch/go live date", launchDate);
    add("Dependencies", dependencies);
    add("Know what you want", knowWhatYouWant === "know" ? "I know what I want" : knowWhatYouWant === "idea" ? "I have an idea but would like advice" : knowWhatYouWant === "advise" ? "I don't know – please advise" : "");
    if (teamsNeeded.length) add("Teams needed", teamsNeeded.join(", "));

    addSection("PROJECT INFORMATION");
    add("What is it", whatIsIt);
    add("Projected outcome", projectedOutcome);
    add("Audience(s)", audiences);
    add("Insight", insight);
    add("Strategic aims", strategicAims);
    add("Relevant links", relevantLinks);
    add("Stakeholders/RACI", stakeholders);

    addSection("CREATIVE");
    add("Full creative concept needed", needCreativeConcept);
    if (assetsNeeded.length) add("Proposed assets", assetsNeeded.join(", "));
    add("Email quantity/detail", emailQuantityDetail);
    add("Existing/draft copy", existingCopy);
    add("Specific images", specificImages);
    add("CTAs/messaging", ctasMessaging);
    add("Outside brand/mindsets", outsideBrand);

    if (teamsNeeded.includes("Web")) {
      addSection("WEBSITE");
      add("Making edits yourself or need support", webEdits === "self" ? "Making edits myself (trained)" : webEdits === "support" ? "Need web team support" : "");
      add("Request type", webRequestType === "update" ? "Webpage update" : webRequestType === "new" ? "New webpage/section" : webRequestType === "structural" ? "Structural change" : webRequestType === "other" ? "Something else" : "");
    }

    if (teamsNeeded.includes("Email")) {
      addSection("EMAIL");
      add("Email type", emailType === "one-off-basic" ? "One-off email (basic)" : emailType === "one-off-dynamic" ? "One-off email (dynamic content)" : emailType === "journey" ? "Email journey/automation" : "");
      if (emailType === "journey") add("Journey detail", emailJourneyDetail);
      add("Template", emailTemplate === "standard" ? "Standard template" : emailTemplate === "newsletter" ? "Newsletter template" : emailTemplate === "unknown" ? "Unknown" : "");
      add("Specify template", emailTemplateSpecify);
      add("A/B testing", abTesting);
      if (abTesting === "yes") add("A/B elements to test", abElements);
      add("Audience/segments", emailAudience);
    }

    if (otherInfo.trim()) {
      addSection("OTHER INFORMATION");
      lines.push(otherInfo.trim());
    }

    return lines.join("\n").trim();
  };

  const sendBriefMutation = useMutation({
    mutationFn: async () => {
      const briefText = compileBrief();
      const projectData = {
        name: submission.activity,
        description: [
          `Department: ${departmentName}`,
          divisionName ? `Division: ${divisionName}` : "",
          `Lead: ${activityLead}`,
          `Delivery: ${creativeDeliveryDate}`,
          `Work Type: ${submission.workType}`,
          `Scope: ${submission.scope}`,
        ].filter(Boolean).join("\n"),
        brief: briefText || null,
        status: "not-started",
        priority,
        tshirtSize: tshirtSize || null,
        copyRequired: teamsNeeded.includes("Copy"),
        startDate: submission.startDate ? new Date(submission.startDate).toISOString() : null,
        dueDate: submission.endDate ? new Date(submission.endDate).toISOString() : null,
        clientName: departmentName,
      };
      const res = await apiRequest("POST", "/api/studio-brief", projectData);
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Brief sent", description: "The studio brief has been sent to the Studio Planner." });
      setOpen(false);
    },
    onError: (err: Error) => {
      toast({ title: "Failed to send brief", description: err.message, variant: "destructive" });
    },
  });

  const handleTeamsChange = (vals: string[]) => {
    setTeamsNeeded(vals);
    if (vals.includes("Web") && !teamsNeeded.includes("Web")) {
      setSections((s) => ({ ...s, website: true }));
    }
    if (vals.includes("Email") && !teamsNeeded.includes("Email")) {
      setSections((s) => ({ ...s, email: true }));
    }
  };

  const showWeb = teamsNeeded.includes("Web");
  const showEmail = teamsNeeded.includes("Email");

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => { resetForm(); setOpen(true); }}
        data-testid="button-brief-studio"
      >
        <Palette className="h-4 w-4 mr-1" />
        Brief Studio
      </Button>

      <Dialog open={open} onOpenChange={(o) => { if (!o) setOpen(false); }}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle data-testid="text-studio-brief-title">Briefing Form</DialogTitle>
            <DialogDescription>
              Marketing Services, Creative and Comms Support — {submission.activity}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 mt-2">

            <Collapsible open={sections.basic}>
              <SectionHeader title="Basic Information" open={sections.basic} onToggle={() => toggle("basic")} />
              <CollapsibleContent className="space-y-3 pt-3 px-1">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label>Project / Activity Lead</Label>
                    <Input value={activityLead} onChange={(e) => setActivityLead(e.target.value)} placeholder="Your name" data-testid="input-activity-lead" />
                  </div>
                  <div className="space-y-1">
                    <Label>Team</Label>
                    <Input value={departmentName} disabled className="bg-muted" data-testid="input-team" />
                  </div>
                  <div className="space-y-1">
                    <Label>Division</Label>
                    <Input value={divisionName || ""} disabled className="bg-muted" data-testid="input-division" />
                  </div>
                  <div className="space-y-1">
                    <Label>Project / Activity Name</Label>
                    <Input value={submission.activity} disabled className="bg-muted" data-testid="input-project-name" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label>Is it mapped in the schedule?</Label>
                    <Select value={isMapped} onValueChange={setIsMapped}>
                      <SelectTrigger data-testid="select-is-mapped">
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">Yes</SelectItem>
                        <SelectItem value="yes-moved">Yes, but timescale may move</SelectItem>
                        <SelectItem value="no">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {isMapped === "no" && (
                    <div className="space-y-1">
                      <Label>If no, why not?</Label>
                      <Select value={notMappedReason} onValueChange={setNotMappedReason}>
                        <SelectTrigger data-testid="select-not-mapped-reason">
                          <SelectValue placeholder="Select reason..." />
                        </SelectTrigger>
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
                    <Select value={workTypeDetail} onValueChange={setWorkTypeDetail}>
                      <SelectTrigger data-testid="select-work-type-detail">
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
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
                    <Input value={doneBefore} onChange={(e) => setDoneBefore(e.target.value)} placeholder="No, or paste link..." data-testid="input-done-before" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label>Creative delivery date</Label>
                    <Input value={creativeDeliveryDate} onChange={(e) => setCreativeDeliveryDate(e.target.value)} placeholder="e.g. Q1, June 2026..." data-testid="input-creative-delivery" />
                  </div>
                  <div className="space-y-1">
                    <Label>Delivery date (part 2, if staggered)</Label>
                    <Input value={creativeDeliveryDate2} onChange={(e) => setCreativeDeliveryDate2(e.target.value)} placeholder="e.g. Q2 for additional assets..." data-testid="input-creative-delivery-2" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label>Launch / go live date</Label>
                    <Input value={launchDate} onChange={(e) => setLaunchDate(e.target.value)} placeholder="e.g. September 2026..." data-testid="input-launch-date" />
                  </div>
                  <div className="space-y-1">
                    <Label>Do you know what you want?</Label>
                    <Select value={knowWhatYouWant} onValueChange={setKnowWhatYouWant}>
                      <SelectTrigger data-testid="select-know-what-you-want">
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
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
                  <Textarea value={dependencies} onChange={(e) => setDependencies(e.target.value)} placeholder="External event dates, internal dates, annual leave, partner feedback timings..." rows={2} className="resize-none" data-testid="input-dependencies" />
                </div>

                <div className="space-y-1">
                  <Label>Teams needed</Label>
                  <MultiCheckbox options={TEAMS_OPTIONS} selected={teamsNeeded} onChange={handleTeamsChange} testIdPrefix="check-team" />
                </div>
              </CollapsibleContent>
            </Collapsible>

            <Collapsible open={sections.project}>
              <SectionHeader title="Project Information" open={sections.project} onToggle={() => toggle("project")} />
              <CollapsibleContent className="space-y-3 pt-3 px-1">
                <div className="space-y-1">
                  <Label>What is it? (brief description)</Label>
                  <Textarea value={whatIsIt} onChange={(e) => setWhatIsIt(e.target.value)} placeholder="Describe the project, the need, context..." rows={3} className="resize-none" data-testid="input-what-is-it" />
                </div>
                <div className="space-y-1">
                  <Label>Projected outcome (ROI, CPA, objectives)</Label>
                  <Textarea value={projectedOutcome} onChange={(e) => setProjectedOutcome(e.target.value)} placeholder="Expected results, targets..." rows={2} className="resize-none" data-testid="input-projected-outcome" />
                </div>
                <div className="space-y-1">
                  <Label>Audience(s)</Label>
                  <Textarea value={audiences} onChange={(e) => setAudiences(e.target.value)} placeholder="Who are you trying to reach?" rows={2} className="resize-none" data-testid="input-audiences" />
                </div>
                <div className="space-y-1">
                  <Label>Insight to support the work</Label>
                  <Textarea value={insight} onChange={(e) => setInsight(e.target.value)} placeholder="Data, results, feedback from previous similar work..." rows={2} className="resize-none" data-testid="input-insight" />
                </div>
                <div className="space-y-1">
                  <Label>Strategic aims alignment</Label>
                  <Textarea value={strategicAims} onChange={(e) => setStrategicAims(e.target.value)} placeholder="Does this sit under one of the three strategic aims?" rows={2} className="resize-none" data-testid="input-strategic-aims" />
                </div>
                <div className="space-y-1">
                  <Label>Links to relevant documents</Label>
                  <Textarea value={relevantLinks} onChange={(e) => setRelevantLinks(e.target.value)} placeholder="Briefing documents, SharePoint links..." rows={2} className="resize-none" data-testid="input-relevant-links" />
                </div>
                <div className="space-y-1">
                  <Label>Stakeholders / RACI</Label>
                  <Textarea value={stakeholders} onChange={(e) => setStakeholders(e.target.value)} placeholder="Who are the stakeholders? Is there a RACI?" rows={2} className="resize-none" data-testid="input-stakeholders" />
                </div>
              </CollapsibleContent>
            </Collapsible>

            <Collapsible open={sections.creative}>
              <SectionHeader title="Creative" open={sections.creative} onToggle={() => toggle("creative")} />
              <CollapsibleContent className="space-y-3 pt-3 px-1">
                <div className="space-y-1">
                  <Label>Do you need a full creative concept?</Label>
                  <Textarea value={needCreativeConcept} onChange={(e) => setNeedCreativeConcept(e.target.value)} placeholder="Creative concepts are only for large or priority projects..." rows={2} className="resize-none" data-testid="input-creative-concept" />
                </div>
                <div className="space-y-1">
                  <Label>Proposed assets needed</Label>
                  <MultiCheckbox options={ASSETS_OPTIONS} selected={assetsNeeded} onChange={setAssetsNeeded} testIdPrefix="check-asset" />
                </div>
                <div className="space-y-1">
                  <Label>If multiple emails, list quantity and detail</Label>
                  <Input value={emailQuantityDetail} onChange={(e) => setEmailQuantityDetail(e.target.value)} placeholder="e.g. 3 emails for welcome journey..." data-testid="input-email-quantity" />
                </div>
                <div className="space-y-1">
                  <Label>Existing or draft copy?</Label>
                  <Textarea value={existingCopy} onChange={(e) => setExistingCopy(e.target.value)} placeholder="If yes, provide in a word doc. If no, who should we speak to?" rows={2} className="resize-none" data-testid="input-existing-copy" />
                </div>
                <div className="space-y-1">
                  <Label>Specific images to be used?</Label>
                  <Textarea value={specificImages} onChange={(e) => setSpecificImages(e.target.value)} placeholder="Do they have full consent? Need a photoshoot?" rows={2} className="resize-none" data-testid="input-specific-images" />
                </div>
                <div className="space-y-1">
                  <Label>CTAs / specific messaging</Label>
                  <Textarea value={ctasMessaging} onChange={(e) => setCtasMessaging(e.target.value)} placeholder="What are the calls to action?" rows={2} className="resize-none" data-testid="input-ctas" />
                </div>
                <div className="space-y-1">
                  <Label>Does this need to sit outside the brand?</Label>
                  <Textarea value={outsideBrand} onChange={(e) => setOutsideBrand(e.target.value)} placeholder="If so, what is the insight to support this?" rows={2} className="resize-none" data-testid="input-outside-brand" />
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
                      <Select value={webEdits} onValueChange={setWebEdits}>
                        <SelectTrigger data-testid="select-web-edits">
                          <SelectValue placeholder="Select..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="self">Making edits myself (trained)</SelectItem>
                          <SelectItem value="support">Need web team support</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1">
                      <Label>Type of request</Label>
                      <Select value={webRequestType} onValueChange={setWebRequestType}>
                        <SelectTrigger data-testid="select-web-request-type">
                          <SelectValue placeholder="Select..." />
                        </SelectTrigger>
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
                      <Select value={emailType} onValueChange={setEmailType}>
                        <SelectTrigger data-testid="select-email-type">
                          <SelectValue placeholder="Select..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="one-off-basic">One-off email (basic)</SelectItem>
                          <SelectItem value="one-off-dynamic">One-off email (dynamic content)</SelectItem>
                          <SelectItem value="journey">Email journey / automation</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {emailType === "journey" && (
                      <div className="space-y-1">
                        <Label>Number of emails & duration</Label>
                        <Input value={emailJourneyDetail} onChange={(e) => setEmailJourneyDetail(e.target.value)} placeholder="e.g. 3 emails over 1 month..." data-testid="input-email-journey-detail" />
                      </div>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label>Template selection</Label>
                      <Select value={emailTemplate} onValueChange={setEmailTemplate}>
                        <SelectTrigger data-testid="select-email-template">
                          <SelectValue placeholder="Select..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="standard">Standard template</SelectItem>
                          <SelectItem value="newsletter">Newsletter template</SelectItem>
                          <SelectItem value="unknown">Unknown / share an idea</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1">
                      <Label>Specify template (if known)</Label>
                      <Input value={emailTemplateSpecify} onChange={(e) => setEmailTemplateSpecify(e.target.value)} placeholder="Template name or reference..." data-testid="input-email-template-specify" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label>A/B testing required?</Label>
                      <Select value={abTesting} onValueChange={setAbTesting}>
                        <SelectTrigger data-testid="select-ab-testing">
                          <SelectValue placeholder="Select..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="yes">Yes</SelectItem>
                          <SelectItem value="no">No</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    {abTesting === "yes" && (
                      <div className="space-y-1">
                        <Label>Elements to test</Label>
                        <Input value={abElements} onChange={(e) => setAbElements(e.target.value)} placeholder="Subject lines, CTAs, images, headlines..." data-testid="input-ab-elements" />
                      </div>
                    )}
                  </div>
                  <div className="space-y-1">
                    <Label>Audience / segments for targeted messaging</Label>
                    <Textarea value={emailAudience} onChange={(e) => setEmailAudience(e.target.value)} placeholder="Identify specific audience and email segments..." rows={2} className="resize-none" data-testid="input-email-audience" />
                  </div>
                </CollapsibleContent>
              </Collapsible>
            )}

            <Collapsible open={sections.other}>
              <SectionHeader title="Any Other Information" open={sections.other} onToggle={() => toggle("other")} />
              <CollapsibleContent className="space-y-3 pt-3 px-1">
                <Textarea value={otherInfo} onChange={(e) => setOtherInfo(e.target.value)} placeholder="Any other information we may need to know..." rows={3} className="resize-none" data-testid="input-other-info" />
              </CollapsibleContent>
            </Collapsible>

            <div className="border-t pt-3 space-y-3">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Studio Planner Settings</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label>Priority</Label>
                  <Select value={priority} onValueChange={setPriority}>
                    <SelectTrigger data-testid="select-priority">
                      <SelectValue />
                    </SelectTrigger>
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
                  <Select value={tshirtSize} onValueChange={setTshirtSize}>
                    <SelectTrigger data-testid="select-tshirt-size">
                      <SelectValue placeholder="Estimate..." />
                    </SelectTrigger>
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
          </div>

          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setOpen(false)} data-testid="button-cancel-brief">
              Cancel
            </Button>
            <Button
              onClick={() => sendBriefMutation.mutate()}
              disabled={sendBriefMutation.isPending}
              data-testid="button-send-brief"
            >
              <Send className="h-4 w-4 mr-1" />
              {sendBriefMutation.isPending ? "Sending..." : "Send to Studio"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
