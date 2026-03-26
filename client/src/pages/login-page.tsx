import { useState } from "react";
import { useLocation } from "wouter";
import { useDepartment, type SimulatedUser } from "@/lib/department-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertTriangle, LogIn, Eye, EyeOff, ChevronRight } from "lucide-react";
import anthonyNolanLogo from "@assets/image_1773821307380.png";

const TEST_ACCOUNTS: (SimulatedUser & { password: string; role: string })[] = [
  {
    name: "Alex Thompson",
    email: "alex.thompson@anthonynolan.org",
    password: "marketing123",
    role: "Marketing",
    isAdmin: false,
    deptName: "Marketing",
  },
  {
    name: "Sam Clarke",
    email: "sam.clarke@anthonynolan.org",
    password: "fundraising123",
    role: "Fundraising",
    isAdmin: false,
    deptName: "Fundraising",
  },
  {
    name: "Jordan Lee",
    email: "jordan.lee@anthonynolan.org",
    password: "brand123",
    role: "Brand",
    isAdmin: false,
    deptName: "Brand",
  },
  {
    name: "Priya Patel",
    email: "priya.patel@anthonynolan.org",
    password: "patientservices123",
    role: "Patient Services",
    isAdmin: false,
    deptName: "Patient Services",
  },
  {
    name: "Chris Mbeki",
    email: "chris.mbeki@anthonynolan.org",
    password: "people123",
    role: "People Team",
    isAdmin: false,
    deptName: "People Team",
  },
  {
    name: "Marketing Services Admin",
    email: "ms.admin@anthonynolan.org",
    password: "admin123",
    role: "Marketing Services (full access)",
    isAdmin: true,
    deptName: null,
  },
];

export default function LoginPage() {
  const { login } = useDepartment();
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const match = TEST_ACCOUNTS.find(
      (a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password
    );
    if (!match) {
      setError("Email or password not recognised. Use one of the test accounts below.");
      return;
    }
    setIsPending(true);
    const { password: _pw, role: _role, ...user } = match;
    login(user);
    setTimeout(() => navigate("/home"), 300);
  };

  const quickLogin = (account: typeof TEST_ACCOUNTS[0]) => {
    const { password: _pw, role: _role, ...user } = account;
    login(user);
    navigate("/home");
  };

  const deptAccounts = TEST_ACCOUNTS.filter((a) => !a.isAdmin);
  const adminAccounts = TEST_ACCOUNTS.filter((a) => a.isAdmin);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-6">

          <div className="flex flex-col items-center gap-3 text-center">
            <img src={anthonyNolanLogo} alt="Anthony Nolan" className="h-14 w-14 rounded-lg object-cover" />
            <div>
              <h1 className="text-2xl font-bold font-heading">Marketing Services Hub</h1>
              <p className="text-muted-foreground text-sm mt-1">Sign in to continue</p>
            </div>
          </div>

          <div className="flex items-start gap-3 px-4 py-3 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-300 dark:border-yellow-700 text-yellow-800 dark:text-yellow-300">
            <AlertTriangle className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed">
              <strong>Testing mode only.</strong> This login is simulated — no real authentication is in place. Microsoft Single Sign-On (SSO) will replace this when ready. Do not enter real passwords.
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 border border-border bg-card p-6">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@anthonynolan.org"
                data-testid="input-email"
                autoComplete="email"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter test password"
                  data-testid="input-password"
                  autoComplete="current-password"
                  required
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  data-testid="button-toggle-password"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            {error && (
              <p className="text-sm text-destructive" data-testid="text-login-error">{error}</p>
            )}
            <Button type="submit" className="w-full gap-2" disabled={isPending} data-testid="button-login">
              <LogIn className="h-4 w-4" />
              {isPending ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <div className="border border-border bg-card">
            <div className="px-4 py-3 border-b border-border bg-muted/40">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Test accounts — click to sign in instantly</p>
            </div>

            <div className="px-4 py-2 border-b border-border">
              <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-medium py-1">Department users</p>
            </div>
            <div className="divide-y divide-border">
              {deptAccounts.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => quickLogin(account)}
                  data-testid={`button-quick-login-${account.email.split("@")[0].replace(/\./g, "-")}`}
                  className="w-full text-left px-4 py-3 hover:bg-muted/50 transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium">{account.name}</p>
                        <span className="text-[10px] bg-muted text-muted-foreground px-1.5 py-0.5 font-medium">{account.role}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-0.5">
                        <span className="text-xs text-muted-foreground">{account.email}</span>
                        <span className="text-xs text-muted-foreground">
                          pw: <code className="bg-muted px-1 text-foreground">{account.password}</code>
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0 group-hover:text-foreground transition-colors" />
                  </div>
                </button>
              ))}
            </div>

            <div className="px-4 py-2 border-t border-border bg-muted/20">
              <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-medium py-1">Admin</p>
            </div>
            <div className="divide-y divide-border">
              {adminAccounts.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => quickLogin(account)}
                  data-testid={`button-quick-login-${account.email.split("@")[0].replace(/\./g, "-")}`}
                  className="w-full text-left px-4 py-3 hover:bg-muted/50 transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium">{account.name}</p>
                        <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 font-medium">Full access</span>
                      </div>
                      <div className="flex items-center gap-3 mt-0.5">
                        <span className="text-xs text-muted-foreground">{account.email}</span>
                        <span className="text-xs text-muted-foreground">
                          pw: <code className="bg-muted px-1 text-foreground">{account.password}</code>
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0 group-hover:text-foreground transition-colors" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            Microsoft SSO integration coming soon. Contact IT for access queries.
          </p>
        </div>
      </div>
    </div>
  );
}
