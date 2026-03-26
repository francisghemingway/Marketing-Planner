import { useLocation, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { LayoutDashboard, FileText, Plus, CalendarDays, Building2, Shield, LogOut, CheckSquare, Clock, House } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDepartment } from "@/lib/department-context";
import type { Department, Submission } from "@shared/schema";
import anthonyNolanLogo from "@assets/image_1773821307380.png";

const adminNavItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Approvals", url: "/approvals", icon: CheckSquare },
  { title: "All Submissions", url: "/submissions", icon: FileText },
  { title: "Calendar", url: "/calendar", icon: CalendarDays },
  { title: "Deadlines", url: "/deadlines", icon: Clock },
];

const deptNavItems = [
  { title: "My Submissions", url: "/", icon: FileText },
  { title: "New Request", url: "/submit", icon: Plus },
];

export function AppSidebar() {
  const [location] = useLocation();
  const [, navigate] = useLocation();
  const { selectedDeptId, isAdmin, currentUser, logout } = useDepartment();

  const { data: departments } = useQuery<Department[]>({
    queryKey: ["/api/departments"],
  });

  const { data: allSubmissions } = useQuery<Submission[]>({
    queryKey: ["/api/submissions"],
    enabled: isAdmin,
  });

  const pendingCount = isAdmin
    ? (allSubmissions?.filter((s) => s.approvalStatus === "pending").length ?? 0)
    : 0;

  const currentDept = departments?.find((d) => d.id === selectedDeptId);
  const navItems = isAdmin ? adminNavItems : deptNavItems;

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <img src={anthonyNolanLogo} alt="Anthony Nolan" className="h-9 w-9 rounded-md object-cover" />
          <div className="flex flex-col">
            <span className="text-sm font-semibold font-heading" data-testid="text-app-title">Marketing Services</span>
            <span className="text-xs text-sidebar-foreground/60">Planning Hub</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarSeparator />

      <div className="px-4 py-3">
        {currentUser && (
          <div className="mb-2">
            <p className="text-xs font-medium text-sidebar-foreground truncate" data-testid="text-user-name">{currentUser.name}</p>
            <p className="text-[10px] text-sidebar-foreground/50 truncate">{currentUser.email}</p>
          </div>
        )}
        {isAdmin ? (
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-sidebar-primary flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-sidebar-foreground" data-testid="text-current-mode">Marketing Services Team</p>
              <p className="text-[10px] text-sidebar-foreground/50">Management View</p>
            </div>
          </div>
        ) : currentDept ? (
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-sidebar-primary flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-sidebar-foreground truncate" data-testid="text-current-dept">{currentDept.name}</p>
              <p className="text-[10px] text-sidebar-foreground/50">{currentDept.division}</p>
            </div>
          </div>
        ) : null}
        <Button
          variant="ghost"
          size="sm"
          className="w-full mt-2 text-xs text-sidebar-foreground/60 justify-start"
          onClick={handleLogout}
          data-testid="button-sign-out"
        >
          <LogOut className="h-3 w-3 mr-1" />
          Sign out
        </Button>
      </div>

      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{isAdmin ? "Planning Tools" : "Your Department"}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    tooltip={item.title}
                  >
                    <Link href={item.url} data-testid={`link-nav-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <item.icon />
                      <span>{item.title}</span>
                      {item.title === "Approvals" && pendingCount > 0 && (
                        <Badge variant="destructive" className="ml-auto text-[10px] px-1.5 py-0">{pendingCount}</Badge>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Back to home">
                  <Link href="/home" data-testid="link-nav-home">
                    <House />
                    <span>Home</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <div className="text-xs text-sidebar-foreground/40">
          Anthony Nolan
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
