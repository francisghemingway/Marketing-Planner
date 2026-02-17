import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDepartment } from "@/lib/department-context";
import { useLocation } from "wouter";
import { Shield } from "lucide-react";
import type { Department } from "@shared/schema";

export default function DepartmentSelect() {
  const { selectDepartment, setAdminMode } = useDepartment();
  const [, navigate] = useLocation();
  const [selectedId, setSelectedId] = useState("");

  const { data: departments, isLoading } = useQuery<Department[]>({
    queryKey: ["/api/departments"],
  });

  function handleGo() {
    if (selectedId) {
      selectDepartment(selectedId);
      setAdminMode(false);
      navigate("/");
    }
  }

  function handleAdminMode() {
    setAdminMode(true);
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-sm text-center">
        <div className="flex items-center justify-center mb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold text-lg font-heading">
            AN
          </div>
        </div>
        <h1 className="text-2xl font-semibold font-heading" data-testid="text-select-title">
          Planning Hub
        </h1>
        <p className="text-sm text-muted-foreground mt-2 mb-8">
          Select your department to get started.
        </p>

        <div className="space-y-3">
          <Select value={selectedId} onValueChange={setSelectedId}>
            <SelectTrigger className="w-full" data-testid="select-department">
              <SelectValue placeholder="Choose your department..." />
            </SelectTrigger>
            <SelectContent>
              {departments?.map((dept) => (
                <SelectItem key={dept.id} value={dept.id} data-testid={`option-dept-${dept.id}`}>
                  {dept.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            className="w-full"
            disabled={!selectedId || isLoading}
            onClick={handleGo}
            data-testid="button-continue"
          >
            Continue
          </Button>
        </div>

        <div className="mt-10 pt-6 border-t">
          <button
            onClick={handleAdminMode}
            className="text-xs text-muted-foreground/70 hover:text-muted-foreground transition-colors inline-flex items-center gap-1.5"
            data-testid="button-admin-mode"
          >
            <Shield className="h-3 w-3" />
            Marketing Services Team
          </button>
        </div>
      </div>
    </div>
  );
}
