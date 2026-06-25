"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDepartment } from "@/lib/department-context";
import { AppShell } from "@/components/app-shell";
import Dashboard from "@/views/dashboard";
import DepartmentHome from "@/views/department-home";
import DepartmentSelect from "@/views/department-select";

export default function HomePage() {
  const { currentUser, isAdmin, selectedDeptId } = useDepartment();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser) {
      router.push("/login");
    }
  }, [currentUser, router]);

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
