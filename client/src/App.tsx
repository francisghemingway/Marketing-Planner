import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { DepartmentProvider, useDepartment } from "@/lib/department-context";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import DepartmentHome from "@/pages/department-home";
import SubmitRequest from "@/pages/submit-request";
import Submissions from "@/pages/submissions";
import DepartmentSelect from "@/pages/department-select";
import Calendar from "@/pages/calendar";
import Approvals from "@/pages/approvals";
import Deadlines from "@/pages/deadlines";
// BRIEFING IMPORTS — disabled for this version, re-enable alongside route changes:
// import StudioBriefPage from "@/pages/studio-brief-page";
// import HomePage from "@/pages/home-page";
// import MyBriefs from "@/pages/my-briefs";
import LoginPage from "@/pages/login-page";
import type { Department } from "@shared/schema";
import { useEffect } from "react";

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

function AdminRouter() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/approvals" component={Approvals} />
      <Route path="/submissions" component={Submissions} />
      <Route path="/submit" component={SubmitRequest} />
      <Route path="/calendar" component={Calendar} />
      <Route path="/deadlines" component={Deadlines} />
      <Route component={NotFound} />
    </Switch>
  );
}

function DeptRouter() {
  return (
    <Switch>
      <Route path="/" component={DepartmentHome} />
      <Route path="/submit" component={SubmitRequest} />
      <Route component={NotFound} />
    </Switch>
  );
}

function PlanningHub() {
  const { selectedDeptId, isAdmin } = useDepartment();

  if (!selectedDeptId && !isAdmin) {
    return <DepartmentSelect />;
  }

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 min-w-0">
          <header className="flex items-center justify-between gap-3 p-3 border-b bg-background sticky top-0 z-50">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-auto">
            {isAdmin ? <AdminRouter /> : <DeptRouter />}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function AppRoutes() {
  const { currentUser } = useDepartment();
  const [location, navigate] = useLocation();

  const publicPaths = ["/login"];
  const isPublic = publicPaths.some((p) => location.startsWith(p));

  useEffect(() => {
    if (!currentUser && !isPublic) {
      navigate("/login");
    }
  }, [currentUser, isPublic, navigate]);

  return (
    <>
      <AuthSync />
      {/* BRIEFING ROUTES — disabled for this version, re-enable by uncommenting:
        <Route path="/studio-brief" component={StudioBriefPage} />
        {currentUser && <Route path="/home" component={HomePage} />}
        {currentUser && <Route path="/briefs" component={MyBriefs} />}
      */}
      <Switch>
        <Route path="/login" component={LoginPage} />
        <Route path="/planning" component={PlanningHub} />
        {currentUser
          ? <Route component={PlanningHub} />
          : <Route component={LoginPage} />
        }
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <DepartmentProvider>
          <AppRoutes />
        </DepartmentProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
