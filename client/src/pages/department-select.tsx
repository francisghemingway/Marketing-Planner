import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDepartment } from "@/lib/department-context";
import { useLocation } from "wouter";
import { Building2, Shield } from "lucide-react";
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
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold text-lg font-heading">
              AN
            </div>
          </div>
          <h1 className="text-2xl font-semibold font-heading" data-testid="text-select-title">
            Marketing Services Planning Hub
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            Select your department to submit and view your requests
          </p>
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
                className="hover-elevate cursor-pointer"
                onClick={() => handleSelectDepartment(dept.id)}
                data-testid={`card-dept-select-${dept.id}`}
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <Building2 className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{dept.name}</p>
                    <p className="text-xs text-muted-foreground">{dept.division}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-6 text-center">
          <Button
            variant="outline"
            onClick={handleAdminMode}
            data-testid="button-admin-mode"
          >
            <Shield className="h-4 w-4 mr-2" />
            Marketing Services Team Login
          </Button>
        </div>
      </div>
    </div>
  );
}
