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
import { Shield, Palette } from "lucide-react";
import type { Department } from "@shared/schema";
import anthonyNolanLogo from "@assets/image_1773821307380.png";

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
          <img src={anthonyNolanLogo} alt="Anthony Nolan" className="h-16 w-16 rounded-md object-cover" />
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

        <div className="mt-6 pt-6 border-t space-y-3">
          <p className="text-xs text-muted-foreground mb-1">Other access</p>
          <Button
            variant="outline"
            className="w-full"
            onClick={handleAdminMode}
            data-testid="button-admin-mode"
          >
            <Shield className="h-4 w-4 mr-2" />
            Marketing Team
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => navigate("/studio-brief")}
            data-testid="button-brief-studio"
          >
            <Palette className="h-4 w-4 mr-2" />
            Brief Studio
          </Button>
        </div>
      </div>
    </div>
  );
}
