import { useLocation } from "wouter";
import { ArrowRight } from "lucide-react";
import anthonyNolanLogo from "@assets/image_1773821307380.png";
import { useDepartment } from "@/lib/department-context";

export default function HomePage() {
  const [, navigate] = useLocation();
  const { currentUser, isAdmin } = useDepartment();

  const firstName = currentUser?.name?.split(" ")[0] ?? null;

  function handlePlanningClick() {
    if (isAdmin) {
      navigate("/");
    } else {
      navigate("/");
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex items-center justify-between gap-3 px-8 py-5 border-b bg-background">
        <div className="flex items-center gap-3">
          <img src={anthonyNolanLogo} alt="Anthony Nolan" className="h-8 w-8 rounded object-cover" />
          <span className="font-semibold font-heading text-sm">Marketing Services</span>
        </div>
        {firstName && (
          <span className="text-sm text-muted-foreground">Hi, {firstName}</span>
        )}
      </div>

      <div className="flex-1 flex flex-col sm:flex-row">
        <button
          onClick={handlePlanningClick}
          data-testid="card-marketing-planning"
          className="group relative flex-1 flex flex-col justify-end p-10 bg-[#184918] hover:bg-[#1e5a1e] transition-colors duration-200 text-left overflow-hidden"
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
          <div className="relative">
            <p className="text-white/50 text-xs font-medium uppercase tracking-widest mb-3">01</p>
            <h2 className="text-white text-3xl font-bold font-heading leading-tight mb-3" data-testid="text-planning-label">
              Marketing<br />Planning
            </h2>
            <p className="text-white/60 text-sm mb-6 max-w-xs">
              Submit and manage activity requests across the planning cycle.
            </p>
            <div className="flex items-center gap-2 text-white/80 text-sm font-medium group-hover:gap-3 transition-all duration-200">
              {isAdmin ? "Open dashboard" : "View my submissions"}
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </button>

        <div className="w-px bg-border hidden sm:block" />

        <button
          onClick={() => navigate("/briefs")}
          data-testid="card-brief-studio"
          className="group relative flex-1 flex flex-col justify-end p-10 bg-background hover:bg-accent transition-colors duration-200 text-left overflow-hidden"
        >
          <div className="relative">
            <p className="text-muted-foreground text-xs font-medium uppercase tracking-widest mb-3">02</p>
            <h2 className="text-foreground text-3xl font-bold font-heading leading-tight mb-3" data-testid="text-brief-studio-label">
              My Studio<br />Briefs
            </h2>
            <p className="text-muted-foreground text-sm mb-6 max-w-xs">
              Track your creative briefs and send new requests to the Studio team.
            </p>
            <div className="flex items-center gap-2 text-foreground/70 text-sm font-medium group-hover:gap-3 transition-all duration-200">
              View my briefs
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
