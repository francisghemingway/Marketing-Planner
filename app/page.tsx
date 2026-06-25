"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDepartment } from "@/lib/department-context";
import { AppShell } from "@/components/app-shell";
import Dashboard from "@/views/dashboard";
import DepartmentHome from "@/views/department-home";
import DepartmentSelect from "@/views/department-select";

export default function HomePage() {
  const { isHydrated, currentUser, isAdmin, selectedDeptId } = useDepartment();
  const router = useRouter();

  useEffect(() => {
    if (isHydrated && !currentUser) {
      router.push("/login");
    }
  }, [isHydrated, currentUser, router]);

  if (!isHydrated) return null;
  if (!currentUser) return null;

  if (!selectedDeptId && !isAdmin) {
    return <DepartmentSelect />;
  }

  return (
    <AppShell>
      {isAdmin ? <Dashboard /> : <DepartmentHome />}
    </AppShell>
  );
}
