import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDepartment } from "@/lib/department-context";
import { useLocation } from "wouter";
import { ArrowRight, Shield, Sparkles, Calendar, ClipboardList } from "lucide-react";
import type { Department } from "@shared/schema";

export default function DepartmentSelect() {
  const { selectDepartment, setAdminMode } = useDepartment();
  const [, navigate] = useLocation();

  const { data: departments, isLoading } = useQuery<Department[]>({
    queryKey: ["/api/departments"],
  });

  function handleSelectDepartment(deptId: string) {
    selectDepartment(deptId);
    setAdminMode(false);
    navigate("/");
  }

  function handleAdminMode() {
    setAdminMode(true);
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold text-xl font-heading">
              AN
            </div>
          </div>
          <h1 className="text-3xl font-semibold font-heading" data-testid="text-select-title">
            Marketing Services Planning Hub
          </h1>
          <p className="text-base text-muted-foreground mt-3 max-w-lg mx-auto">
            Welcome! Tell us which team you're from and we'll get you set up to share your upcoming plans with the Marketing Services team.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="flex flex-col items-center text-center gap-2 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
              <ClipboardList className="h-5 w-5 text-primary" />
            </div>
            <p className="text-sm font-medium">Share your plans</p>
            <p className="text-xs text-muted-foreground">Tell us what projects you need support with</p>
          </div>
          <div className="flex flex-col items-center text-center gap-2 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <p className="text-sm font-medium">Meet the deadlines</p>
            <p className="text-xs text-muted-foreground">Submit before the quarterly cut-off for guaranteed scheduling</p>
          </div>
          <div className="flex flex-col items-center text-center gap-2 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <p className="text-sm font-medium">We'll take it from here</p>
            <p className="text-xs text-muted-foreground">The Marketing Services team will plan and deliver your work</p>
          </div>
        </div>

        <div className="mb-4">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 text-center">
            Select your department to get started
          </h2>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-14" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {departments?.map((dept) => (
              <Card
                key={dept.id}
                className="hover-elevate cursor-pointer group"
                onClick={() => handleSelectDepartment(dept.id)}
                data-testid={`card-dept-select-${dept.id}`}
              >
                <CardContent className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{dept.name}</p>
                    <p className="text-xs text-muted-foreground">{dept.division}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-8 pt-6 border-t text-center">
          <p className="text-xs text-muted-foreground mb-3">Marketing Services team member?</p>
          <Button
            variant="outline"
            onClick={handleAdminMode}
            data-testid="button-admin-mode"
          >
            <Shield className="h-4 w-4 mr-2" />
            Open Management Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
