import { useLocation } from "wouter";
import { Palette, CalendarDays } from "lucide-react";
import anthonyNolanLogo from "@assets/image_1773821307380.png";

export default function HomePage() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="flex flex-col items-center mb-10">
          <img src={anthonyNolanLogo} alt="Anthony Nolan" className="h-16 w-16 rounded-md object-cover mb-5" />
          <h1 className="text-3xl font-semibold font-heading text-foreground" data-testid="text-home-title">
            Marketing Services
          </h1>
          <p className="text-muted-foreground mt-2 text-sm">Choose where you'd like to go</p>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <button
            onClick={() => navigate("/planning")}
            data-testid="card-marketing-planning"
            className="group flex flex-col items-center justify-center gap-5 p-10 border-2 border-border bg-card hover:border-primary hover:bg-accent transition-all duration-150 text-center cursor-pointer"
          >
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-150">
              <CalendarDays className="h-8 w-8 text-primary" />
            </div>
            <div>
              <p className="text-lg font-semibold font-heading text-foreground" data-testid="text-planning-label">
                Marketing Planning
              </p>
              <p className="text-xs text-muted-foreground mt-1">Submit and manage activity requests</p>
            </div>
          </button>

          <button
            onClick={() => navigate("/studio-brief")}
            data-testid="card-brief-studio"
            className="group flex flex-col items-center justify-center gap-5 p-10 border-2 border-border bg-card hover:border-primary hover:bg-accent transition-all duration-150 text-center cursor-pointer"
          >
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-150">
              <Palette className="h-8 w-8 text-primary" />
            </div>
            <div>
              <p className="text-lg font-semibold font-heading text-foreground" data-testid="text-brief-studio-label">
                Brief Studio
              </p>
              <p className="text-xs text-muted-foreground mt-1">Submit a creative brief to the Studio team</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
