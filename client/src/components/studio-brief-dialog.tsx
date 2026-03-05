import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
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
import { Calendar as CalendarWidget } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format, parse } from "date-fns";
import { Palette, CalendarIcon, Send } from "lucide-react";
import type { Submission } from "@shared/schema";

interface StudioBriefDialogProps {
  submission: Submission;
  departmentName: string;
}

export function StudioBriefDialog({ submission, departmentName }: StudioBriefDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const toDateStr = (val: string | null | undefined): string => {
    if (!val) return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(val)) return val;
    try {
      return format(new Date(val), "yyyy-MM-dd");
    } catch {
      return "";
    }
  };

  const [brief, setBrief] = useState(submission.studioDetails || "");
  const [priority, setPriority] = useState("medium");
  const [tshirtSize, setTshirtSize] = useState<string>("");
  const [copyRequired, setCopyRequired] = useState(false);
  const [startDate, setStartDate] = useState(toDateStr(submission.startDate));
  const [dueDate, setDueDate] = useState(toDateStr(submission.endDate));

  const resetForm = () => {
    setBrief(submission.studioDetails || "");
    setPriority("medium");
    setTshirtSize("");
    setCopyRequired(false);
    setStartDate(toDateStr(submission.startDate));
    setDueDate(toDateStr(submission.endDate));
  };

  const sendBriefMutation = useMutation({
    mutationFn: async () => {
      const projectData = {
        name: submission.activity,
        description: [
          `Department: ${departmentName}`,
          `Delivery: ${submission.deliveryDate}`,
          `Work Type: ${submission.workType}`,
          `Scope: ${submission.scope}`,
          submission.generalNotes ? `Notes: ${submission.generalNotes}` : "",
        ].filter(Boolean).join("\n"),
        brief: brief || null,
        status: "not-started",
        priority,
        tshirtSize: tshirtSize || null,
        copyRequired,
        startDate: startDate ? new Date(startDate).toISOString() : null,
        dueDate: dueDate ? new Date(dueDate).toISOString() : null,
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

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          resetForm();
          setOpen(true);
        }}
        data-testid="button-brief-studio"
      >
        <Palette className="h-4 w-4 mr-1" />
        Brief Studio
      </Button>

      <Dialog open={open} onOpenChange={(o) => { if (!o) setOpen(false); }}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle data-testid="text-studio-brief-title">Brief Studio</DialogTitle>
            <DialogDescription>
              Send this brief to the Studio Planner for {submission.activity}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-2">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Project</p>
                <p className="font-medium" data-testid="text-brief-project">{submission.activity}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Department</p>
                <p className="font-medium" data-testid="text-brief-dept">{departmentName}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Delivery</p>
                <p className="font-medium">{submission.deliveryDate}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Work Type</p>
                <p className="font-medium">{submission.workType}</p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="studio-brief">Studio Brief</Label>
              <Textarea
                id="studio-brief"
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="What does the studio team need to do? Include details about formats, sizes, copy, assets..."
                rows={4}
                className="resize-none"
                data-testid="input-studio-brief"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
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
              <div className="space-y-2">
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

            <div className="flex items-center justify-between">
              <Label htmlFor="copy-required">Copy required?</Label>
              <Switch
                id="copy-required"
                checked={copyRequired}
                onCheckedChange={setCopyRequired}
                data-testid="switch-copy-required"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={`w-full justify-start text-left font-normal ${!startDate ? "text-muted-foreground" : ""}`}
                      data-testid="input-brief-start-date"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate
                        ? format(parse(startDate, "yyyy-MM-dd", new Date()), "d MMM yyyy")
                        : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <CalendarWidget
                      mode="single"
                      selected={startDate ? parse(startDate, "yyyy-MM-dd", new Date()) : undefined}
                      onSelect={(date: Date | undefined) => setStartDate(date ? format(date, "yyyy-MM-dd") : "")}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label>Due Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={`w-full justify-start text-left font-normal ${!dueDate ? "text-muted-foreground" : ""}`}
                      data-testid="input-brief-due-date"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dueDate
                        ? format(parse(dueDate, "yyyy-MM-dd", new Date()), "d MMM yyyy")
                        : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <CalendarWidget
                      mode="single"
                      selected={dueDate ? parse(dueDate, "yyyy-MM-dd", new Date()) : undefined}
                      onSelect={(date: Date | undefined) => setDueDate(date ? format(date, "yyyy-MM-dd") : "")}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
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
