import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Palette, Mail, Globe, CheckCircle, Clock } from "lucide-react";
import { useDepartment } from "@/lib/department-context";
import type { Submission, Department } from "@shared/schema";

export default function WorkMapping() {
  const { selectedDeptId, isAdmin } = useDepartment();
  const [filterDept, setFilterDept] = useState("all");
  const [filterFunction, setFilterFunction] = useState("all");

  const { data: allSubmissions, isLoading: subsLoading } = useQuery<Submission[]>({
    queryKey: ["/api/submissions"],
  });

  const { data: departments, isLoading: deptsLoading } = useQuery<Department[]>({
    queryKey: ["/api/departments"],
  });

  const isLoading = subsLoading || deptsLoading;
  const deptMap = new Map(departments?.map((d) => [d.id, d]) ?? []);

  const deptFiltered = allSubmissions?.filter((s) => {
    if (isAdmin || !selectedDeptId) return true;
    return s.departmentId === selectedDeptId;
  });

  const filtered = deptFiltered?.filter((sub) => {
    const matchesDept = filterDept === "all" || sub.departmentId === filterDept;
    const matchesFunction = filterFunction === "all" || sub.functionsRequired.includes(filterFunction);
    return matchesDept && matchesFunction;
  }) ?? [];

  const groupedByDept = filtered.reduce((acc, sub) => {
    const deptName = deptMap.get(sub.departmentId)?.name ?? "Unknown";
    if (!acc[deptName]) acc[deptName] = [];
    acc[deptName].push(sub);
    return acc;
  }, {} as Record<string, Submission[]>);

  const sortedDeptNames = Object.keys(groupedByDept).sort();

  const functionIcon = (fn: string) => {
    if (fn === "Studio") return <Palette className="h-3 w-3" />;
    if (fn === "Email") return <Mail className="h-3 w-3" />;
    if (fn === "Web") return <Globe className="h-3 w-3" />;
    return null;
  };

  return (
    <div className="p-6 max-w-full mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold font-heading" data-testid="text-mapping-title">Work Mapping</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Consolidated view of all service function requirements across departments
        </p>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-3">
            <Select value={filterDept} onValueChange={setFilterDept}>
              <SelectTrigger className="w-[200px]" data-testid="select-mapping-dept">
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
              <SelectTrigger className="w-[150px]" data-testid="select-mapping-function">
                <SelectValue placeholder="Function" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Functions</SelectItem>
                <SelectItem value="Studio">Studio</SelectItem>
                <SelectItem value="Email">Email</SelectItem>
                <SelectItem value="Web">Web</SelectItem>
              </SelectContent>
            </Select>
            <div className="ml-auto text-sm text-muted-foreground" data-testid="text-mapping-count">
              {filtered.length} project{filtered.length !== 1 ? "s" : ""} mapped
            </div>
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-4 space-y-3">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-32 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : sortedDeptNames.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No submissions to map</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {sortedDeptNames.map((deptName) => {
            const deptSubs = groupedByDept[deptName];
            const dept = departments?.find((d) => d.name === deptName);
            return (
              <Card key={deptName}>
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 p-4 border-b">
                    <h2 className="text-sm font-semibold" data-testid={`text-mapping-dept-${deptName}`}>{deptName}</h2>
                    {dept && (
                      <Badge variant="secondary" className="text-xs">{dept.division}</Badge>
                    )}
                    <span className="text-xs text-muted-foreground ml-auto">
                      {deptSubs.length} project{deptSubs.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="min-w-[250px]">Activity</TableHead>
                          <TableHead className="min-w-[120px]">Delivery</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Scope</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-center">Studio</TableHead>
                          <TableHead className="text-center">Email</TableHead>
                          <TableHead className="text-center">Web</TableHead>
                          <TableHead className="min-w-[200px]">Notes</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {deptSubs.map((sub) => (
                          <TableRow key={sub.id} data-testid={`row-mapping-${sub.id}`}>
                            <TableCell className="text-sm font-medium">{sub.activity}</TableCell>
                            <TableCell className="text-sm text-muted-foreground">{sub.deliveryDate}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs">{sub.workType}</Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs">{sub.scope}</Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1">
                                {sub.status === "Confirmed" ? (
                                  <CheckCircle className="h-3 w-3 text-green-600 dark:text-green-400" />
                                ) : (
                                  <Clock className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                                )}
                                <span className="text-xs">{sub.status}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-center">
                              {sub.functionsRequired.includes("Studio") && (
                                <Palette className="h-4 w-4 mx-auto text-primary" />
                              )}
                            </TableCell>
                            <TableCell className="text-center">
                              {sub.functionsRequired.includes("Email") && (
                                <Mail className="h-4 w-4 mx-auto text-primary" />
                              )}
                            </TableCell>
                            <TableCell className="text-center">
                              {sub.functionsRequired.includes("Web") && (
                                <Globe className="h-4 w-4 mx-auto text-primary" />
                              )}
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground max-w-[250px] truncate">
                              {sub.generalNotes || "---"}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
