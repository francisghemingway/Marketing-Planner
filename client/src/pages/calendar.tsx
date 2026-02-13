import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ChevronLeft, ChevronRight, Palette, Mail, Globe } from "lucide-react";
import type { Submission, Department } from "@shared/schema";

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const FULL_MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

interface ParsedDateRange {
  startMonth: number;
  startYear: number;
  endMonth: number;
  endYear: number;
}

function parseDeliveryDate(dateStr: string): ParsedDateRange | null {
  const s = dateStr.trim();

  for (let i = 0; i < FULL_MONTH_NAMES.length; i++) {
    const monthRegex = new RegExp(`^${FULL_MONTH_NAMES[i]}\\s+(\\d{4})$`, "i");
    const match = s.match(monthRegex);
    if (match) {
      return { startMonth: i, startYear: parseInt(match[1]), endMonth: i, endYear: parseInt(match[1]) };
    }
  }

  for (let i = 0; i < FULL_MONTH_NAMES.length; i++) {
    for (let j = 0; j < FULL_MONTH_NAMES.length; j++) {
      const rangeRegex = new RegExp(
        `^${FULL_MONTH_NAMES[i]}\\s*[-–]\\s*${FULL_MONTH_NAMES[j]}\\s+(\\d{4})$`, "i"
      );
      const match = s.match(rangeRegex);
      if (match) {
        const year = parseInt(match[1]);
        return { startMonth: i, startYear: year, endMonth: j, endYear: j < i ? year + 1 : year };
      }
    }
  }

  const monthYearRangeRegex = /^(\w+)\s+(\d{4})\s*[-–]\s*(\w+)\s+(\d{4})$/i;
  const myrMatch = s.match(monthYearRangeRegex);
  if (myrMatch) {
    const sm = FULL_MONTH_NAMES.findIndex(m => m.toLowerCase() === myrMatch[1].toLowerCase());
    const em = FULL_MONTH_NAMES.findIndex(m => m.toLowerCase() === myrMatch[3].toLowerCase());
    if (sm !== -1 && em !== -1) {
      return { startMonth: sm, startYear: parseInt(myrMatch[2]), endMonth: em, endYear: parseInt(myrMatch[4]) };
    }
  }

  const quarterMatch = s.match(/^Q([1-4])\s+(\d{4})(?:\s*[-–]\s*\d{2,4})?$/i);
  if (quarterMatch) {
    const q = parseInt(quarterMatch[1]);
    const year = parseInt(quarterMatch[2]);
    const startMonth = (q - 1) * 3;
    return { startMonth, startYear: year, endMonth: startMonth + 2, endYear: year };
  }

  const quarterAltMatch = s.match(/^Q([1-4])\s+(\d{4})-(\d{2,4})$/i);
  if (quarterAltMatch) {
    const q = parseInt(quarterAltMatch[1]);
    let year = parseInt(quarterAltMatch[2]);
    if (q >= 1 && q <= 2) {
      year = parseInt(quarterAltMatch[3].length === 2 ? quarterAltMatch[2].substring(0, 2) + quarterAltMatch[3] : quarterAltMatch[3]);
    }
    const startMonth = (q - 1) * 3 + 3;
    const sm = startMonth % 12;
    const sy = q >= 3 ? parseInt(quarterAltMatch[2]) : year;
    return { startMonth: sm, startYear: sy, endMonth: (sm + 2) % 12, endYear: (sm + 2) >= 12 ? sy + 1 : sy };
  }

  if (/year\s*round/i.test(s) || /ongoing/i.test(s)) {
    const now = new Date();
    return { startMonth: now.getMonth(), startYear: now.getFullYear(), endMonth: (now.getMonth() + 11) % 12, endYear: now.getFullYear() + 1 };
  }

  if (/quarterly/i.test(s)) {
    const now = new Date();
    return { startMonth: now.getMonth(), startYear: now.getFullYear(), endMonth: (now.getMonth() + 11) % 12, endYear: now.getFullYear() + 1 };
  }

  const septMatch = s.match(/^(\w+)\s+(\d{4})$/i);
  if (septMatch) {
    const mi = FULL_MONTH_NAMES.findIndex(m => m.toLowerCase() === septMatch[1].toLowerCase());
    if (mi !== -1) {
      return { startMonth: mi, startYear: parseInt(septMatch[2]), endMonth: mi, endYear: parseInt(septMatch[2]) };
    }
  }

  return null;
}

function isInMonth(range: ParsedDateRange, month: number, year: number): boolean {
  const rangeStart = range.startYear * 12 + range.startMonth;
  const rangeEnd = range.endYear * 12 + range.endMonth;
  const check = year * 12 + month;
  return check >= rangeStart && check <= rangeEnd;
}

function getBarPosition(range: ParsedDateRange, month: number, year: number): "start" | "middle" | "end" | "single" {
  const rangeStart = range.startYear * 12 + range.startMonth;
  const rangeEnd = range.endYear * 12 + range.endMonth;
  const check = year * 12 + month;
  if (rangeStart === rangeEnd) return "single";
  if (check === rangeStart) return "start";
  if (check === rangeEnd) return "end";
  return "middle";
}

const BAR_COLORS = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
];

export default function Calendar() {
  const [filterFunction, setFilterFunction] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDept, setFilterDept] = useState("all");

  const now = new Date();
  const [viewStartYear, setViewStartYear] = useState(now.getFullYear());
  const [viewStartMonth, setViewStartMonth] = useState(now.getMonth());

  const VISIBLE_MONTHS = 12;

  const { data: submissions, isLoading: subsLoading } = useQuery<Submission[]>({
    queryKey: ["/api/submissions"],
  });

  const { data: departments, isLoading: deptsLoading } = useQuery<Department[]>({
    queryKey: ["/api/departments"],
  });

  const isLoading = subsLoading || deptsLoading;
  const deptMap = new Map(departments?.map((d) => [d.id, d]) ?? []);

  const filteredSubmissions = submissions?.filter((sub) => {
    if (filterDept !== "all" && sub.departmentId !== filterDept) return false;
    if (filterFunction !== "all" && !sub.functionsRequired.includes(filterFunction)) return false;
    if (filterStatus !== "all" && sub.status !== filterStatus) return false;
    return true;
  }) ?? [];

  const months: { month: number; year: number }[] = [];
  for (let i = 0; i < VISIBLE_MONTHS; i++) {
    const m = (viewStartMonth + i) % 12;
    const y = viewStartYear + Math.floor((viewStartMonth + i) / 12);
    months.push({ month: m, year: y });
  }

  const parsedSubmissions = filteredSubmissions.map((sub) => ({
    sub,
    range: parseDeliveryDate(sub.deliveryDate),
  }));

  const scheduled = parsedSubmissions.filter((p) => p.range !== null);
  const unscheduled = parsedSubmissions.filter((p) => p.range === null);

  function prevPeriod() {
    let nm = viewStartMonth - 3;
    let ny = viewStartYear;
    if (nm < 0) { nm += 12; ny -= 1; }
    setViewStartMonth(nm);
    setViewStartYear(ny);
  }

  function nextPeriod() {
    let nm = viewStartMonth + 3;
    let ny = viewStartYear;
    if (nm >= 12) { nm -= 12; ny += 1; }
    setViewStartMonth(nm);
    setViewStartYear(ny);
  }

  function functionIcon(fn: string) {
    if (fn === "Studio") return <Palette className="h-3 w-3" />;
    if (fn === "Email") return <Mail className="h-3 w-3" />;
    if (fn === "Web") return <Globe className="h-3 w-3" />;
    return null;
  }

  return (
    <div className="p-6 max-w-full mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold font-heading" data-testid="text-calendar-title">
          Planning Calendar
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Visual timeline of projects across the planning period
        </p>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1">
              <Button variant="outline" size="icon" onClick={prevPeriod} data-testid="button-calendar-prev">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium min-w-[160px] text-center" data-testid="text-calendar-range">
                {FULL_MONTH_NAMES[months[0].month]} {months[0].year} &ndash; {FULL_MONTH_NAMES[months[VISIBLE_MONTHS - 1].month]} {months[VISIBLE_MONTHS - 1].year}
              </span>
              <Button variant="outline" size="icon" onClick={nextPeriod} data-testid="button-calendar-next">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Select value={filterDept} onValueChange={setFilterDept}>
              <SelectTrigger className="w-[180px]" data-testid="select-calendar-dept">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments?.map((d) => (
                  <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterFunction} onValueChange={setFilterFunction}>
              <SelectTrigger className="w-[150px]" data-testid="select-calendar-function">
                <SelectValue placeholder="Function" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Functions</SelectItem>
                <SelectItem value="Studio">Studio</SelectItem>
                <SelectItem value="Email">Email</SelectItem>
                <SelectItem value="Web">Web</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]" data-testid="select-calendar-status">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="Confirmed">Confirmed</SelectItem>
                <SelectItem value="Tentative">Tentative</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-sm text-muted-foreground ml-auto" data-testid="text-calendar-count">
              {scheduled.length} scheduled, {unscheduled.length} unscheduled
            </span>
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <Card>
          <CardContent className="p-6">
            <Skeleton className="h-64 w-full" />
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <div className="min-w-[900px]">
                <div className="grid border-b" style={{ gridTemplateColumns: `200px repeat(${VISIBLE_MONTHS}, 1fr)` }}>
                  <div className="p-3 text-xs font-medium text-muted-foreground border-r">
                    Project
                  </div>
                  {months.map(({ month, year }, i) => {
                    const isCurrentMonth = month === now.getMonth() && year === now.getFullYear();
                    return (
                      <div
                        key={i}
                        className={`p-3 text-xs font-medium text-center border-r last:border-r-0 ${isCurrentMonth ? "bg-primary/5 text-primary font-semibold" : "text-muted-foreground"}`}
                      >
                        {MONTH_NAMES[month]} {year}
                      </div>
                    );
                  })}
                </div>

                {scheduled.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground text-sm">
                    No projects in this time range
                  </div>
                ) : (
                  scheduled.map(({ sub, range }, idx) => {
                    const dept = deptMap.get(sub.departmentId);
                    const colorClass = BAR_COLORS[idx % BAR_COLORS.length];
                    return (
                      <div
                        key={sub.id}
                        className="grid border-b last:border-b-0"
                        style={{ gridTemplateColumns: `200px repeat(${VISIBLE_MONTHS}, 1fr)` }}
                        data-testid={`row-calendar-${sub.id}`}
                      >
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="p-2 border-r flex flex-col justify-center min-h-[48px]">
                              <p className="text-xs font-medium truncate">{sub.activity}</p>
                              <div className="flex items-center gap-1 mt-0.5 flex-wrap">
                                <span className="text-[10px] text-muted-foreground">{dept?.name}</span>
                                {sub.status === "Tentative" && (
                                  <Badge variant="secondary" className="text-[10px] px-1 py-0">
                                    Tentative
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </TooltipTrigger>
                          <TooltipContent side="right" className="max-w-xs">
                            <p className="font-medium text-sm">{sub.activity}</p>
                            <p className="text-xs text-muted-foreground mt-1">{dept?.name} &middot; {sub.deliveryDate}</p>
                            <div className="flex gap-1 mt-1">
                              {sub.functionsRequired.map((fn) => (
                                <Badge key={fn} variant="outline" className="text-xs gap-1">
                                  {functionIcon(fn)}
                                  {fn}
                                </Badge>
                              ))}
                            </div>
                          </TooltipContent>
                        </Tooltip>

                        {months.map(({ month, year }, mi) => {
                          const inRange = range ? isInMonth(range, month, year) : false;
                          const pos = range ? getBarPosition(range, month, year) : null;
                          const isCurrentMonth = month === now.getMonth() && year === now.getFullYear();

                          return (
                            <div
                              key={mi}
                              className={`border-r last:border-r-0 flex items-center min-h-[48px] ${isCurrentMonth ? "bg-primary/5" : ""}`}
                            >
                              {inRange && (
                                <div
                                  className={`h-6 w-full ${colorClass} ${sub.status === "Tentative" ? "opacity-40" : "opacity-70"} ${
                                    pos === "start" ? "rounded-l-md ml-1" :
                                    pos === "end" ? "rounded-r-md mr-1" :
                                    pos === "single" ? "rounded-md mx-1" : ""
                                  }`}
                                />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {unscheduled.length > 0 && (
        <Card>
          <CardContent className="p-5">
            <h2 className="text-sm font-semibold font-heading mb-3" data-testid="text-unscheduled-heading">
              Unscheduled Projects
            </h2>
            <div className="space-y-2">
              {unscheduled.map(({ sub }) => {
                const dept = deptMap.get(sub.departmentId);
                return (
                  <div key={sub.id} className="flex items-center gap-3 p-2 rounded-md bg-muted/40" data-testid={`row-unscheduled-${sub.id}`}>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{sub.activity}</p>
                      <span className="text-xs text-muted-foreground">{dept?.name} &middot; {sub.deliveryDate}</span>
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
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
