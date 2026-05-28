import { createFileRoute, useNavigate, redirect, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/store/auth";
import { ROLE_PERMISSIONS, type Role } from "@/lib/permissions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Train } from "lucide-react";

export const Route = createFileRoute("/login")({
  validateSearch: (s: Record<string, unknown>) => ({
    redirect: (s.redirect as string) || "/admin",
  }),
  beforeLoad: ({ search }) => {
    if (typeof window !== "undefined" && useAuth.getState().isAuthenticated) {
      throw redirect({ to: search.redirect });
    }
  },
  component: LoginPage,
});

function LoginPage() {
  const { login, loginAs } = useAuth();
  const navigate = useNavigate();
  const search = Route.useSearch();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("demo");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await login(username, password);
    setLoading(false);
    navigate({ to: search.redirect });
  };

  const quickRoles: Role[] = Object.keys(ROLE_PERMISSIONS) as Role[];

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-sidebar p-12 text-sidebar-foreground lg:flex">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
            <Train className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold">IPMS</div>
            <div className="text-xs opacity-70">Integrated Passenger Management System</div>
          </div>
        </Link>
        <div>
          <h2 className="text-3xl font-semibold leading-tight">Ethio–Djibouti Railway</h2>
          <p className="mt-3 max-w-md text-sm opacity-80">
            Enterprise platform for ticketing, scheduling, boarding, finance, CRM, and operational
            intelligence across the railway network.
          </p>
        </div>
        <div className="text-xs opacity-50">© {new Date().getFullYear()} IPMS Enterprise</div>
      </div>

      <div className="flex items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Sign in</CardTitle>
            <CardDescription>Use any username from the demo roles below.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Signing in..." : "Sign in"}
              </Button>
            </form>

            <div className="mt-6">
              <div className="mb-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Quick login as
              </div>
              <div className="flex flex-wrap gap-1.5">
                {quickRoles.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      loginAs(r);
                      navigate({ to: search.redirect });
                    }}
                    className="rounded-md border border-border bg-secondary px-2 py-1 text-xs text-secondary-foreground hover:bg-accent"
                  >
                    {r.replace(/_/g, " ")}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
