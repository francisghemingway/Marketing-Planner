"use client";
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
import { ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Palette, Mail, Globe, Settings2, AlertTriangle, Calendar as CalendarIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { SubmissionDetailDialog } from "@/components/submission-detail-dialog";
import type { Submission, Department } from "@shared/schema";

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const FULL_MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const SHORT_MONTH_NAMES = [
  "jan", "feb", "mar", "apr", "may", "jun",
  "jul", "aug", "sep", "oct", "nov", "dec",
];

const SHORT_MONTH_ALT: Record<string, number> = {
  sept: 8, augst: 7,
};

interface ParsedDateRange {
  startMonth: number;
  startYear: number;
  endMonth: number;
  endYear: number;
  exactStart?: Date;
  exactEnd?: Date;
}

function findMonth(str: string): number {
  const s = str.toLowerCase().replace(/[?.!,]/g, "");
  const fullIdx = FULL_MONTH_NAMES.findIndex(m => m.toLowerCase() === s);
  if (fullIdx !== -1) return fullIdx;
  const shortIdx = SHORT_MONTH_NAMES.findIndex(m => m === s);
  if (shortIdx !== -1) return shortIdx;
  if (s in SHORT_MONTH_ALT) return SHORT_MONTH_ALT[s];
  return -1;
}

function fyQuarterToMonths(q: number, fyStartYear: number): ParsedDateRange {
  const FY_Q_START = [3, 6, 9, 0];
  const sm = FY_Q_START[q - 1];
  const em = (sm + 2) % 12;
  const sy = q <= 3 ? fyStartYear : fyStartYear + 1;
  const ey = em < sm ? sy + 1 : sy;
  return { startMonth: sm, startYear: sy, endMonth: em, endYear: ey };
}

function fyQuarterRange(startQ: number, endQ: number, fyStartYear: number): ParsedDateRange {
  const start = fyQuarterToMonths(startQ, fyStartYear);
  const end = fyQuarterToMonths(endQ, endQ < startQ ? fyStartYear + 1 : fyStartYear);
  return { startMonth: start.startMonth, startYear: start.startYear, endMonth: end.endMonth, endYear: end.endYear };
}

function parseFYString(s: string): number | null {
  let m;
  m = s.match(/(\d{2})\/(\d{2})/);
  if (m) return 2000 + parseInt(m[1]);
  m = s.match(/(\d{4})[-–](\d{2,4})/);
  if (m) return parseInt(m[1]);
  m = s.match(/(\d{4})/);
  if (m) return parseInt(m[1]);
  return null;
}

function getCurrentFY(): number {
  const now = new Date();
  return now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1;
}

const DEFAULT_FY = getCurrentFY();

function parseDeliveryDate(dateStr: string): ParsedDateRange | null {
  let s = dateStr.trim();
  s = s.replace(/\?$/g, "");

  if (/^TBC$/i.test(s)) return null;
  if (/^Whenever\b/i.test(s)) return null;
  if (/^As required\b/i.test(s)) return null;
  if (/^To be decided\b/i.test(s)) return null;
  if (/^reviewing as part of/i.test(s)) return null;
  if (/^Studio to support/i.test(s)) return null;
  if (/^TBC - Anticipate/i.test(s)) return null;

  let m;

  m = s.match(/^(\w+)\s+(\d{1,2})(?:st|nd|rd|th)?\s+(\d{4})$/i);
  if (m) {
    const mi = findMonth(m[1]);
    if (mi !== -1) return { startMonth: mi, startYear: parseInt(m[3]), endMonth: mi, endYear: parseInt(m[3]) };
  }

  m = s.match(/^(\w+)\s+(\d{4})$/i);
  if (m) {
    const mi = findMonth(m[1]);
    if (mi !== -1) {
      const yr = parseInt(m[2]);
      return { startMonth: mi, startYear: yr, endMonth: mi, endYear: yr };
    }
  }

  m = s.match(/^(\w+)\s*(\d{2})\s*[-–]\s*(\w+)\s*(\d{2})$/i);
  if (m) {
    const sm = findMonth(m[1]);
    const em = findMonth(m[3]);
    if (sm !== -1 && em !== -1) {
      const sy = 2000 + parseInt(m[2]);
      const ey = 2000 + parseInt(m[4]);
      return { startMonth: sm, startYear: sy, endMonth: em, endYear: ey };
    }
  }

  m = s.match(/^(\w+)\s+(\d{4})\s*[-–]\s*(\w+)\s+(\d{4})$/i);
  if (m) {
    const sm = findMonth(m[1]);
    const em = findMonth(m[3]);
    if (sm !== -1 && em !== -1) {
      return { startMonth: sm, startYear: parseInt(m[2]), endMonth: em, endYear: parseInt(m[4]) };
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

  m = s.match(/^(\w+)\s*\/\s*(\w+)\s+(\d{4})$/i);
  if (m) {
    const sm = findMonth(m[1]);
    const em = findMonth(m[2]);
    if (sm !== -1 && em !== -1) {
      const yr = parseInt(m[3]);
      return { startMonth: sm, startYear: yr, endMonth: em, endYear: em < sm ? yr + 1 : yr };
    }
  }

  m = s.match(/^(\w+)\s*\/\s*(\w+)$/i);
  if (m) {
    const sm = findMonth(m[1]);
    const em = findMonth(m[2]);
    if (sm !== -1 && em !== -1) {
      return { startMonth: sm, startYear: DEFAULT_FY, endMonth: em, endYear: em < sm ? DEFAULT_FY + 1 : DEFAULT_FY };
    }
  }

  m = s.match(/^(\w+)\s*\d*(?:st|nd|rd|th)?\s+(\d{4})\s+and\s+\d+\s+(\w+)\s+(\d{4})/i);
  if (m) {
    const sm = findMonth(m[1]);
    const em = findMonth(m[3]);
    if (sm !== -1 && em !== -1) {
      return { startMonth: sm, startYear: parseInt(m[2]), endMonth: em, endYear: parseInt(m[4]) };
    }
  }

  m = s.match(/^(\w+)\s+and\s+(\w+)\s+(\d{2,4})$/i);
  if (m) {
    const sm = findMonth(m[1]);
    const em = findMonth(m[2]);
    if (sm !== -1 && em !== -1) {
      const yr = m[3].length === 2 ? 2000 + parseInt(m[3]) : parseInt(m[3]);
      return { startMonth: sm, startYear: yr, endMonth: em, endYear: yr };
    }
  }

  m = s.match(/^(?:Through\s+)?(\w+)\s*[-–]\s*(\w+)\s+(\d{4})$/i);
  if (m) {
    const sm = findMonth(m[1]);
    const em = findMonth(m[2]);
    if (sm !== -1 && em !== -1) {
      const yr = parseInt(m[3]);
      return { startMonth: sm, startYear: yr, endMonth: em, endYear: em < sm ? yr + 1 : yr };
    }
  }

  m = s.match(/^End\s+(\w+)\s+(\w+)\s+(\d{4})$/i);
  if (m) {
    const sm = findMonth(m[1]);
    const em = findMonth(m[2]);
    if (sm !== -1 && em !== -1) {
      const yr = parseInt(m[3]);
      return { startMonth: sm, startYear: yr, endMonth: em, endYear: em < sm ? yr + 1 : yr };
    }
  }

  m = s.match(/^FY\s+(\d{4})[-–](\d{2,4})\s+Q([1-4])(?:\s+(?:or|and)\s+Q([1-4]))?/i);
  if (m) {
    const fy = parseInt(m[1]);
    const q1 = parseInt(m[3]);
    const q2 = m[4] ? parseInt(m[4]) : q1;
    return fyQuarterRange(q1, q2, fy);
  }

  m = s.match(/^FY\s+(\d{4})[-–](\d{2,4})\s+Q([1-4])\s+(?:or beyond|and onwards|onwards)/i);
  if (m) {
    const fy = parseInt(m[1]);
    const q = parseInt(m[3]);
    return fyQuarterRange(q, 4, fy);
  }

  m = s.match(/^(\d{2})\/(\d{2})\s+(?:during the year|Q([1-4])(?:\s+(?:or|and)\s+Q([1-4]))?(?:\s+(?:latest|onwards))?)/i);
  if (m) {
    const fy = 2000 + parseInt(m[1]);
    if (m[3]) {
      const q1 = parseInt(m[3]);
      const q2 = m[4] ? parseInt(m[4]) : q1;
      return fyQuarterRange(q1, q2, fy);
    }
    return { startMonth: 3, startYear: fy, endMonth: 2, endYear: fy + 1 };
  }

  m = s.match(/^(\d{2})\/(\d{2})\s+Q([1-4])\s+(?:or\s+Q([1-4]))?/i);
  if (m) {
    const fy = 2000 + parseInt(m[1]);
    const q1 = parseInt(m[3]);
    const q2 = m[4] ? parseInt(m[4]) : q1;
    return fyQuarterRange(q1, q2, fy);
  }

  m = s.match(/^Q([1-4])\s+(\d{2})[-\/](\d{2})(?:\s+(?:to|[-–])\s+Q([1-4])\s+(\d{2})[-\/](\d{2}))?/i);
  if (m) {
    const fy1 = 2000 + parseInt(m[2]);
    const q1 = parseInt(m[1]);
    if (m[4]) {
      const fy2 = 2000 + parseInt(m[5]);
      const q2 = parseInt(m[4]);
      const start = fyQuarterToMonths(q1, fy1);
      const end = fyQuarterToMonths(q2, fy2);
      return { startMonth: start.startMonth, startYear: start.startYear, endMonth: end.endMonth, endYear: end.endYear };
    }
    return fyQuarterToMonths(q1, fy1);
  }

  m = s.match(/^Q([1-4])\s+(\d{4})[-–](\d{2,4})$/i);
  if (m) {
    const fy = parseInt(m[2]);
    return fyQuarterToMonths(parseInt(m[1]), fy);
  }

  m = s.match(/^Q([1-4])\s+(\d{4})$/i);
  if (m) {
    const fy = parseInt(m[2]);
    return fyQuarterToMonths(parseInt(m[1]), fy);
  }

  m = s.match(/^Q([1-4])(?:\s*[-–]\s*Q?([1-4]))?$/i);
  if (m) {
    const q1 = parseInt(m[1]);
    const q2 = m[2] ? parseInt(m[2]) : q1;
    return fyQuarterRange(q1, q2, DEFAULT_FY);
  }

  m = s.match(/^Q([1-4])\s*\/\s*Q?([1-4])$/i);
  if (m) {
    return fyQuarterRange(parseInt(m[1]), parseInt(m[2]), DEFAULT_FY);
  }

  m = s.match(/^Q([1-4])\s*into\s*Q([1-4])$/i);
  if (m) {
    return fyQuarterRange(parseInt(m[1]), parseInt(m[2]), DEFAULT_FY);
  }

  m = s.match(/^Q([1-4])\s+and\s+Q([1-4])$/i);
  if (m) {
    return fyQuarterRange(parseInt(m[1]), parseInt(m[2]), DEFAULT_FY);
  }

  m = s.match(/^Q([1-4])\s*[-–]\s*(\w+)\s+(\d{4})$/i);
  if (m) {
    const q = parseInt(m[1]);
    const em = findMonth(m[2]);
    if (em !== -1) {
      const start = fyQuarterToMonths(q, DEFAULT_FY);
      return { startMonth: start.startMonth, startYear: start.startYear, endMonth: em, endYear: parseInt(m[3]) };
    }
  }

  m = s.match(/^Q([1-4])\s*[-–]\s*(.+)$/i);
  if (m) {
    const q = parseInt(m[1]);
    const extra = m[2];
    const monthInExtra = extra.match(/(\w+)/);
    if (monthInExtra) {
      const mi = findMonth(monthInExtra[1]);
      if (mi !== -1) {
        const start = fyQuarterToMonths(q, DEFAULT_FY);
        return { startMonth: mi, startYear: start.startYear, endMonth: mi, endYear: start.startYear };
      }
    }
    return fyQuarterToMonths(q, DEFAULT_FY);
  }

  m = s.match(/^Q([1-4])\s+and\s+(?:FY\s+)?(\d{2})[-\/](\d{2})\s+Q([1-4])\s+onwards$/i);
  if (m) {
    const q1 = parseInt(m[1]);
    const fy2 = 2000 + parseInt(m[2]);
    const q2 = parseInt(m[4]);
    const start = fyQuarterToMonths(q1, DEFAULT_FY);
    const end = fyQuarterToMonths(q2, fy2);
    return { startMonth: start.startMonth, startYear: start.startYear, endMonth: end.endMonth, endYear: end.endYear };
  }

  m = s.match(/^(\d{2})\/(\d{2})\s+Q([1-4])\s+and\s+(\d{2})\/(\d{2})\s+Q([1-4])$/i);
  if (m) {
    const fy1 = 2000 + parseInt(m[1]);
    const fy2 = 2000 + parseInt(m[4]);
    return fyQuarterRange(parseInt(m[3]), parseInt(m[6]), fy1 < fy2 ? fy1 : fy2);
  }

  m = s.match(/^(\w+)$/i);
  if (m) {
    const mi = findMonth(m[1]);
    if (mi !== -1) {
      const yr = mi >= 3 ? DEFAULT_FY : DEFAULT_FY + 1;
      return { startMonth: mi, startYear: yr, endMonth: mi, endYear: yr };
    }
  }

  if (/^(\d{4})$/i.test(s)) {
    const yr = parseInt(s);
    return { startMonth: 0, startYear: yr, endMonth: 11, endYear: yr };
  }

  if (/always\s*on|year\s*round|ongoing/i.test(s)) {
    return { startMonth: 3, startYear: DEFAULT_FY, endMonth: 2, endYear: DEFAULT_FY + 1 };
  }

  if (/quarterly/i.test(s)) {
    return { startMonth: 3, startYear: DEFAULT_FY, endMonth: 2, endYear: DEFAULT_FY + 1 };
  }

  const monthsFound: { month: number; year: number }[] = [];
  const monthYearPattern = /(\w+)\s*(\d{4})/gi;
  let myr;
  while ((myr = monthYearPattern.exec(s)) !== null) {
    const mi = findMonth(myr[1]);
    if (mi !== -1) monthsFound.push({ month: mi, year: parseInt(myr[2]) });
  }
  if (monthsFound.length >= 2) {
    const first = monthsFound[0];
    const last = monthsFound[monthsFound.length - 1];
    return { startMonth: first.month, startYear: first.year, endMonth: last.month, endYear: last.year };
  }
  if (monthsFound.length === 1) {
    return { startMonth: monthsFound[0].month, startYear: monthsFound[0].year, endMonth: monthsFound[0].month, endYear: monthsFound[0].year };
  }

  const quarterInText = s.match(/Q([1-4])/i);
  if (quarterInText) {
    const fyStr = parseFYString(s);
    const fy = fyStr ?? DEFAULT_FY;
    return fyQuarterToMonths(parseInt(quarterInText[1]), fy);
  }

  const monthOnly = /\b(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\b/i;
  const monthMatch = s.match(monthOnly);
  if (monthMatch) {
    const mi = findMonth(monthMatch[1]);
    if (mi !== -1) {
      const yr = mi >= 3 ? DEFAULT_FY : DEFAULT_FY + 1;
      return { startMonth: mi, startYear: yr, endMonth: mi, endYear: yr };
    }
  }

  if (/summer/i.test(s)) {
    const yrMatch = s.match(/(\d{4})/);
    const yr = yrMatch ? parseInt(yrMatch[1]) : DEFAULT_FY;
    return { startMonth: 5, startYear: yr, endMonth: 7, endYear: yr };
  }

  return null;
}

interface WeekInfo {
  weekStart: Date;
  month: number;
  year: number;
  dayOfMonth: number;
}

interface MonthGroup {
  month: number;
  year: number;
  label: string;
  weekCount: number;
}

function getMonday(d: Date): Date {
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(d.getFullYear(), d.getMonth(), diff);
}

function generateWeeks(startMonth: number, startYear: number, numMonths: number): { weeks: WeekInfo[]; monthGroups: MonthGroup[] } {
  const weeks: WeekInfo[] = [];
  const monthGroups: MonthGroup[] = [];

  const rangeStart = new Date(startYear, startMonth, 1);
  const endMonth = (startMonth + numMonths) % 12;
  const endYear = startYear + Math.floor((startMonth + numMonths) / 12);
  const rangeEnd = new Date(endYear, endMonth, 1);

  const firstMonday = getMonday(rangeStart);

  let current = new Date(firstMonday);
  while (current < rangeEnd) {
    const targetMonth = current < rangeStart ? startMonth : current.getMonth();
    const targetYear = current < rangeStart ? startYear : current.getFullYear();
    weeks.push({
      weekStart: new Date(current),
      month: targetMonth,
      year: targetYear,
      dayOfMonth: current.getDate(),
    });
    current = new Date(current.getTime() + 7 * 24 * 60 * 60 * 1000);
  }

  let currentGroupMonth = -1;
  let currentGroupYear = -1;
  for (const week of weeks) {
    if (week.month !== currentGroupMonth || week.year !== currentGroupYear) {
      monthGroups.push({
        month: week.month,
        year: week.year,
        label: MONTH_NAMES[week.month],
        weekCount: 1,
      });
      currentGroupMonth = week.month;
      currentGroupYear = week.year;
    } else {
      monthGroups[monthGroups.length - 1].weekCount++;
    }
  }

  return { weeks, monthGroups };
}

function isInWeek(range: ParsedDateRange, weekStart: Date): boolean {
  const weekEnd = new Date(weekStart.getTime() + 6 * 24 * 60 * 60 * 1000);
  const rangeStartDate = range.exactStart || new Date(range.startYear, range.startMonth, 1);
  const rangeEndDate = range.exactEnd || new Date(range.endYear, range.endMonth + 1, 0);
  return weekStart <= rangeEndDate && weekEnd >= rangeStartDate;
}

function isInMonth(range: ParsedDateRange, month: number, year: number): boolean {
  const rangeStart = range.startYear * 12 + range.startMonth;
  const rangeEnd = range.endYear * 12 + range.endMonth;
  const check = year * 12 + month;
  return check >= rangeStart && check <= rangeEnd;
}

const DEPT_COLORS = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
];

interface ParsedSub {
  sub: Submission;
  range: ParsedDateRange | null;
}

interface DeptGroup {
  dept: Department;
  items: ParsedSub[];
  colorClass: string;
}

interface CapacitySettings {
  studio: number;
  email: number;
  web: number;
}

function getStoredCapacity(): CapacitySettings {
  try {
    const stored = localStorage.getItem("an-capacity-settings");
    if (stored) return JSON.parse(stored);
  } catch {}
  return { studio: 15, email: 10, web: 10 };
}

function saveCapacity(settings: CapacitySettings) {
  localStorage.setItem("an-capacity-settings", JSON.stringify(settings));
}

export default function Calendar() {
  const [filterFunction, setFilterFunction] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDept, setFilterDept] = useState("all");
  const [expandedDepts, setExpandedDepts] = useState<Set<string>>(new Set());
  const [capacity, setCapacity] = useState<CapacitySettings>(getStoredCapacity);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [activeQuarter, setActiveQuarter] = useState<string | null>(null);

  const now = new Date();
  const currentFYStart = now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1;
  const [viewStartYear, setViewStartYear] = useState(now.getFullYear());
  const [viewStartMonth, setViewStartMonth] = useState(now.getMonth());
  const [visibleMonths, setVisibleMonths] = useState(12);

  const VISIBLE_MONTHS = visibleMonths;

  const FY_QUARTERS = [
    { label: "Q1", months: [3, 4, 5], startMonth: 3 },
    { label: "Q2", months: [6, 7, 8], startMonth: 6 },
    { label: "Q3", months: [9, 10, 11], startMonth: 9 },
    { label: "Q4", months: [0, 1, 2], startMonth: 0 },
  ];

  function jumpToQuarter(q: typeof FY_QUARTERS[number], fyStart: number) {
    const year = q.label === "Q4" ? fyStart + 1 : fyStart;
    setViewStartMonth(q.startMonth);
    setViewStartYear(year);
    setVisibleMonths(3);
    setActiveQuarter(`${q.label}-${fyStart}`);
  }

  function jumpToFullYear(fyStart: number) {
    setViewStartMonth(3);
    setViewStartYear(fyStart);
    setVisibleMonths(12);
    setActiveQuarter(`FY-${fyStart}`);
  }

  function resetView() {
    setViewStartMonth(now.getMonth());
    setViewStartYear(now.getFullYear());
    setVisibleMonths(12);
    setActiveQuarter(null);
  }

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

  const { weeks, monthGroups } = generateWeeks(viewStartMonth, viewStartYear, VISIBLE_MONTHS);

  const months: { month: number; year: number }[] = [];
  for (let i = 0; i < VISIBLE_MONTHS; i++) {
    const m = (viewStartMonth + i) % 12;
    const y = viewStartYear + Math.floor((viewStartMonth + i) / 12);
    months.push({ month: m, year: y });
  }

  const parsedSubmissions: ParsedSub[] = filteredSubmissions.map((sub) => {
    let range: ParsedDateRange | null = null;
    if (sub.startDate || sub.endDate) {
      const start = sub.startDate ? new Date(sub.startDate + "T00:00:00") : null;
      const end = sub.endDate ? new Date(sub.endDate + "T00:00:00") : null;
      const s = start && !isNaN(start.getTime()) ? start : null;
      const e = end && !isNaN(end.getTime()) ? end : null;
      const validStart = s || e;
      const validEnd = e || s;
      if (validStart && validEnd) {
        range = {
          startMonth: validStart.getMonth(),
          startYear: validStart.getFullYear(),
          endMonth: validEnd.getMonth(),
          endYear: validEnd.getFullYear(),
          exactStart: validStart,
          exactEnd: validEnd,
        };
      } else {
        range = parseDeliveryDate(sub.deliveryDate);
      }
    } else {
      range = parseDeliveryDate(sub.deliveryDate);
    }
    return { sub, range };
  });

  const scheduled = parsedSubmissions.filter((p) => p.range !== null);
  const unscheduled = parsedSubmissions.filter((p) => p.range === null);

  const deptGroups: DeptGroup[] = [];
  const deptOrder = departments?.filter((d) => {
    return scheduled.some((p) => p.sub.departmentId === d.id);
  }).sort((a, b) => a.name.localeCompare(b.name)) ?? [];

  deptOrder.forEach((dept, idx) => {
    const items = scheduled.filter((p) => p.sub.departmentId === dept.id);
    if (items.length > 0) {
      deptGroups.push({
        dept,
        items,
        colorClass: DEPT_COLORS[idx % DEPT_COLORS.length],
      });
    }
  });

  function toggleDept(deptId: string) {
    setExpandedDepts((prev) => {
      const next = new Set(prev);
      if (next.has(deptId)) {
        next.delete(deptId);
      } else {
        next.add(deptId);
      }
      return next;
    });
  }

  function prevPeriod() {
    let nm = viewStartMonth - 3;
    let ny = viewStartYear;
    if (nm < 0) { nm += 12; ny -= 1; }
    setViewStartMonth(nm);
    setViewStartYear(ny);
    setActiveQuarter(null);
  }

  function nextPeriod() {
    let nm = viewStartMonth + 3;
    let ny = viewStartYear;
    if (nm >= 12) { nm -= 12; ny += 1; }
    setViewStartMonth(nm);
    setViewStartYear(ny);
    setActiveQuarter(null);
  }

  function functionIcon(fn: string) {
    if (fn === "Studio") return <Palette className="h-3 w-3" />;
    if (fn === "Email") return <Mail className="h-3 w-3" />;
    if (fn === "Web") return <Globe className="h-3 w-3" />;
    return null;
  }

  function countInWeek(items: ParsedSub[], weekStart: Date): number {
    return items.filter((p) => p.range && isInWeek(p.range, weekStart)).length;
  }

  function countByFunctionInMonth(month: number, year: number): { studio: number; email: number; web: number; total: number } {
    const inMonth = scheduled.filter((p) => p.range && isInMonth(p.range, month, year));
    const studio = inMonth.filter((p) => p.sub.functionsRequired.includes("Studio")).length;
    const email = inMonth.filter((p) => p.sub.functionsRequired.includes("Email")).length;
    const web = inMonth.filter((p) => p.sub.functionsRequired.includes("Web")).length;
    return { studio, email, web, total: inMonth.length };
  }

  function updateCapacity(key: keyof CapacitySettings, rawValue: string) {
    const parsed = parseInt(rawValue, 10);
    if (isNaN(parsed) || parsed < 1) return;
    const value = Math.min(parsed, 99);
    const next = { ...capacity, [key]: value };
    setCapacity(next);
    saveCapacity(next);
  }

  const totalWeeks = weeks.length;
  const lastMonth = months[VISIBLE_MONTHS - 1];
  const firstMonth = months[0];

  function isCurrentWeek(weekStart: Date): boolean {
    const weekEnd = new Date(weekStart.getTime() + 6 * 24 * 60 * 60 * 1000);
    return now >= weekStart && now <= weekEnd;
  }

  return (
    <div className="p-6 max-w-full mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold font-heading" data-testid="text-calendar-title">
          Planning Calendar
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Workload across departments by week - click a department to see individual projects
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
                {FULL_MONTH_NAMES[firstMonth.month]} {firstMonth.year} &ndash; {FULL_MONTH_NAMES[lastMonth.month]} {lastMonth.year}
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
            <div className="flex items-center gap-2 ml-auto flex-wrap">
              <span className="text-sm text-muted-foreground" data-testid="text-calendar-count">
                {scheduled.length} scheduled{unscheduled.length > 0 ? `, ${unscheduled.length} unscheduled` : ""}
              </span>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="icon" data-testid="button-capacity-settings">
                    <Settings2 className="h-4 w-4" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-64" align="end">
                  <div className="space-y-3">
                    <p className="text-sm font-medium">Monthly capacity limits</p>
                    <p className="text-xs text-muted-foreground">Set the max projects per function per month</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Palette className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                        <Label className="text-xs w-12">Studio</Label>
                        <Input
                          type="number"
                          min={1}
                          max={99}
                          value={capacity.studio}
                          onChange={(e) => updateCapacity("studio", e.target.value)}
                          className="h-8 w-16 text-xs"
                          data-testid="input-capacity-studio"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                        <Label className="text-xs w-12">Email</Label>
                        <Input
                          type="number"
                          min={1}
                          max={99}
                          value={capacity.email}
                          onChange={(e) => updateCapacity("email", e.target.value)}
                          className="h-8 w-16 text-xs"
                          data-testid="input-capacity-email"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                        <Label className="text-xs w-12">Web</Label>
                        <Input
                          type="number"
                          min={1}
                          max={99}
                          value={capacity.web}
                          onChange={(e) => updateCapacity("web", e.target.value)}
                          className="h-8 w-16 text-xs"
                          data-testid="input-capacity-web"
                        />
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t">
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground mr-1">Jump to:</span>
            {[currentFYStart, currentFYStart + 1].map((fyStart) => {
              const fyLabel = `${fyStart}/${(fyStart + 1).toString().slice(-2)}`;
              return (
                <div key={fyStart} className="flex items-center gap-1">
                  <span className="text-xs text-muted-foreground font-medium">{fyLabel}:</span>
                  {FY_QUARTERS.map((q) => (
                    <Button
                      key={`${q.label}-${fyStart}`}
                      variant={activeQuarter === `${q.label}-${fyStart}` ? "default" : "outline"}
                      size="sm"
                      className="text-xs h-7 px-2"
                      onClick={() => jumpToQuarter(q, fyStart)}
                      data-testid={`button-quarter-${q.label}-${fyStart}`}
                    >
                      {q.label}
                    </Button>
                  ))}
                  <Button
                    variant={activeQuarter === `FY-${fyStart}` ? "default" : "outline"}
                    size="sm"
                    className="text-xs h-7 px-2"
                    onClick={() => jumpToFullYear(fyStart)}
                    data-testid={`button-fy-${fyStart}`}
                  >
                    Full Year
                  </Button>
                  {fyStart < currentFYStart + 1 && (
                    <span className="text-muted-foreground mx-1">|</span>
                  )}
                </div>
              );
            })}
            {activeQuarter && (
              <Button
                variant="ghost"
                size="sm"
                className="text-xs h-7 px-2 ml-1"
                onClick={resetView}
                data-testid="button-reset-view"
              >
                Reset
              </Button>
            )}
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
              <div style={{ minWidth: `${200 + totalWeeks * 48}px` }}>
                <div className="grid border-b" style={{ gridTemplateColumns: `200px repeat(${totalWeeks}, 1fr)` }}>
                  <div className="p-2 text-xs font-medium text-muted-foreground border-r" style={{ gridRow: "span 2" }}>
                    Department
                  </div>
                  {monthGroups.map((mg, i) => {
                    const isCurrentMonth = mg.month === now.getMonth() && mg.year === now.getFullYear();
                    return (
                      <div
                        key={`mg-${i}`}
                        className={`px-1 py-1.5 text-xs font-medium text-center border-r last:border-r-0 border-b ${isCurrentMonth ? "bg-primary/5 text-primary font-semibold" : "text-muted-foreground"}`}
                        style={{ gridColumn: `span ${mg.weekCount}` }}
                        data-testid={`header-month-${mg.label}-${mg.year}`}
                      >
                        {mg.label} {mg.year !== viewStartYear || VISIBLE_MONTHS > 6 ? `'${mg.year.toString().slice(-2)}` : ""}
                      </div>
                    );
                  })}
                </div>

                <div className="grid border-b" style={{ gridTemplateColumns: `200px repeat(${totalWeeks}, 1fr)` }}>
                  <div className="p-2 text-[10px] text-muted-foreground border-r">
                    w/c
                  </div>
                  {weeks.map((w, i) => {
                    const isCurrent = isCurrentWeek(w.weekStart);
                    return (
                      <div
                        key={i}
                        className={`px-0.5 py-1.5 text-[10px] text-center border-r last:border-r-0 ${isCurrent ? "bg-primary/5 text-primary font-semibold" : "text-muted-foreground"}`}
                        data-testid={`header-week-${i}`}
                      >
                        {w.dayOfMonth}
                      </div>
                    );
                  })}
                </div>

                {deptGroups.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground text-sm">
                    No projects in this time range
                  </div>
                ) : (
                  <>
                  {deptGroups.map(({ dept, items, colorClass }) => {
                    const isExpanded = expandedDepts.has(dept.id);
                    return (
                      <div key={dept.id}>
                        <div
                          className="grid border-b cursor-pointer hover-elevate"
                          style={{ gridTemplateColumns: `200px repeat(${totalWeeks}, 1fr)` }}
                          onClick={() => toggleDept(dept.id)}
                          data-testid={`row-dept-${dept.id}`}
                        >
                          <div className="p-2 border-r flex items-center gap-2 min-h-[44px]">
                            {isExpanded ? <ChevronUp className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" /> : <ChevronDown className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />}
                            <div className="min-w-0">
                              <p className="text-xs font-medium truncate">{dept.name}</p>
                              <p className="text-[10px] text-muted-foreground">{items.length} project{items.length !== 1 ? "s" : ""}</p>
                            </div>
                          </div>
                          {weeks.map((w, wi) => {
                            const count = countInWeek(items, w.weekStart);
                            const isCurrent = isCurrentWeek(w.weekStart);
                            return (
                              <div
                                key={wi}
                                className={`border-r last:border-r-0 flex items-center justify-center min-h-[44px] ${isCurrent ? "bg-primary/5" : ""}`}
                              >
                                {count > 0 && (
                                  <div className={`h-7 w-full mx-px rounded-sm ${colorClass} flex items-center justify-center`} style={{ opacity: Math.min(0.3 + count * 0.15, 0.9) }}>
                                    <span className="text-[9px] font-semibold text-white">{count}</span>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {isExpanded && items.map(({ sub, range }) => (
                          <div
                            key={sub.id}
                            className="grid border-b bg-muted/20 hover-elevate cursor-pointer"
                            style={{ gridTemplateColumns: `200px repeat(${totalWeeks}, 1fr)` }}
                            onClick={() => setSelectedSubmission(sub)}
                            data-testid={`row-calendar-${sub.id}`}
                          >
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <div className="p-2 pl-8 border-r flex flex-col justify-center min-h-[40px]">
                                  <p className="text-[11px] truncate">{sub.activity}</p>
                                  <div className="flex items-center gap-1 mt-0.5 flex-wrap">
                                    {sub.status === "Tentative" && (
                                      <Badge variant="secondary" className="text-[10px] px-1 py-0">Tentative</Badge>
                                    )}
                                    <span className="text-[10px] text-muted-foreground">{sub.deliveryDate}</span>
                                  </div>
                                </div>
                              </TooltipTrigger>
                              <TooltipContent side="right" className="max-w-xs">
                                <p className="font-medium text-sm">{sub.activity}</p>
                                <p className="text-xs text-muted-foreground mt-1">{dept.name} &middot; {sub.deliveryDate}</p>
                                <div className="flex gap-1 mt-1">
                                  {sub.functionsRequired.map((fn) => (
                                    <Badge key={fn} variant="outline" className="text-xs gap-1">
                                      {functionIcon(fn)}
                                      {fn}
                                    </Badge>
                                  ))}
                                </div>
                                {sub.generalNotes && (
                                  <p className="text-xs text-muted-foreground mt-1 max-w-[250px] line-clamp-2">{sub.generalNotes}</p>
                                )}
                              </TooltipContent>
                            </Tooltip>

                            {weeks.map((w, wi) => {
                              const inRange = range ? isInWeek(range, w.weekStart) : false;
                              const isCurrent = isCurrentWeek(w.weekStart);
                              return (
                                <div
                                  key={wi}
                                  className={`border-r last:border-r-0 flex items-center min-h-[40px] ${isCurrent ? "bg-primary/5" : ""}`}
                                >
                                  {inRange && (
                                    <div
                                      className={`h-4 w-full ${colorClass} ${sub.status === "Tentative" ? "opacity-30" : "opacity-60"}`}
                                    />
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    );
                  })}

                  <div className="border-t-2">
                    {([
                      { key: "studio" as const, label: "Studio", icon: <Palette className="h-3 w-3" /> },
                      { key: "email" as const, label: "Email", icon: <Mail className="h-3 w-3" /> },
                      { key: "web" as const, label: "Web", icon: <Globe className="h-3 w-3" /> },
                    ]).map(({ key, label, icon }) => (
                      <div
                        key={key}
                        className="grid border-b last:border-b-0"
                        style={{ gridTemplateColumns: `200px repeat(${totalWeeks}, 1fr)` }}
                        data-testid={`row-capacity-${key}`}
                      >
                        <div className="p-2 border-r flex items-center gap-2 min-h-[40px] bg-muted/30">
                          {icon}
                          <span className="text-xs font-medium">{label}</span>
                          <span className="text-[10px] text-muted-foreground ml-auto">/{capacity[key]}/mo</span>
                        </div>
                        {weeks.map((w, wi) => {
                          const counts = countByFunctionInMonth(w.month, w.year);
                          const count = counts[key];
                          const cap = capacity[key];
                          const ratio = cap > 0 ? count / cap : 0;
                          const isOver = ratio >= 1;
                          const isNear = ratio >= 0.8 && !isOver;
                          const isCurrent = isCurrentWeek(w.weekStart);
                          const isFirstWeekOfMonth = wi === 0 || weeks[wi - 1].month !== w.month;
                          return (
                            <div
                              key={wi}
                              className={`border-r last:border-r-0 flex items-center justify-center min-h-[40px] ${isCurrent ? "bg-primary/5" : ""} ${isOver ? "bg-destructive/10" : isNear ? "bg-yellow-500/10" : "bg-muted/30"}`}
                            >
                              {isFirstWeekOfMonth && count > 0 && (
                                <div className="flex items-center gap-0.5">
                                  {isOver && <AlertTriangle className="h-3 w-3 text-destructive" />}
                                  <span className={`text-[10px] font-semibold ${isOver ? "text-destructive" : isNear ? "text-yellow-600 dark:text-yellow-400" : "text-muted-foreground"}`}>
                                    {count}
                                  </span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                  </>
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
              Unscheduled ({unscheduled.length})
            </h2>
            <p className="text-xs text-muted-foreground mb-3">
              These projects have dates we couldn't parse into the calendar.
            </p>
            <div className="space-y-2">
              {unscheduled.map(({ sub }) => {
                const dept = deptMap.get(sub.departmentId);
                return (
                  <div key={sub.id} className="flex items-center gap-3 p-2 rounded-md bg-muted/40 hover-elevate cursor-pointer" onClick={() => setSelectedSubmission(sub)} data-testid={`row-unscheduled-${sub.id}`}>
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

      <SubmissionDetailDialog
        submission={selectedSubmission}
        departmentName={selectedSubmission ? (deptMap.get(selectedSubmission.departmentId)?.name ?? "Unknown") : ""}
        onClose={() => setSelectedSubmission(null)}
      />
    </div>
  );
}
