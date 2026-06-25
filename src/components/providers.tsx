"use client";

import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { DepartmentProvider, useDepartment } from "@/lib/department-context";
import { queryClient } from "@/lib/queryClient";
import { useEffect } from "react";
import type { Department } from "@shared/schema";

function AuthSync() {
  const { currentUser, selectedDeptId, selectDepartment } = useDepartment();
  const { data: departments } = useQuery<Department[]>({ queryKey: ["/api/departments"] });

  useEffect(() => {
    if (
      currentUser &&
      !currentUser.isAdmin &&
      currentUser.deptName &&
      !selectedDeptId &&
      departments
    ) {
      const match = departments.find(
        (d) => d.name.toLowerCase() === currentUser.deptName!.toLowerCase()
      );
      if (match) selectDepartment(match.id);
    }
  }, [currentUser, departments, selectedDeptId, selectDepartment]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <DepartmentProvider>
          <AuthSync />
          {children}
          <Toaster />
        </DepartmentProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
