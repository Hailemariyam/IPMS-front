import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Globe2,
  LayoutDashboard,
  Lock,
  ScanLine,
  ShieldCheck,
  Train,
  User,
  Wallet,
  Workflow,
  Zap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/store/auth";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IPMS — Integrated Passenger Management System" },
      {
        name: "description",
        content:
          "Enterprise railway management platform for ticketing, scheduling, boarding, finance, CRM, and analytics. Built for the Ethio–Djibouti Railway.",
      },
      { property: "og:title", content: "IPMS — Integrated Passenger Management System" },
      {
        property: "og:description",
        content:
          "One platform for ticketing, operations, finance, and passenger experience across the Ethio–Djibouti Railway.",
      },
    ],
  }),
  component: LandingPage,
});

const PORTALS = [
  {
    to: "/admin",
    title: "Admin Portal",
    desc: "Operations, finance, ticketing, scheduling, CRM and analytics for HQ staff.",
    icon: LayoutDashboard,
  },
  {
    to: "/passenger",
    title: "Passenger Portal",
    desc: "Trip search, booking, ticket wallet, and loyalty for travellers.",
    icon: User,
  },
  {
    to: "/counter",
    title: "Counter POS",
    desc: "Station counter ticketing, walk-ins and shift reconciliation.",
    icon: Wallet,
  },
  {
    to: "/inspector",
    title: "Inspector App",
    desc: "QR scanning, boarding validation and offline manifests.",
    icon: ScanLine,
  },
] as const;

const FEATURES = [
  {
    icon: Workflow,
    title: "End-to-end ticketing",
    desc: "Booking, PNR management, cancellation and refund workflows across web, mobile, counter and agents.",
  },
  {
    icon: BarChart3,
    title: "Real-time operations",
    desc: "Live train tracking, platform queues, incident response and scheduling with sub-second telemetry.",
  },
  {
    icon: Wallet,
    title: "Finance & revenue",
    desc: "Multi-channel revenue capture, reconciliation, settlements, invoicing and tax — fully audited.",
  },
  {
    icon: ShieldCheck,
    title: "Role-based security",
    desc: "Granular RBAC, tamper-evident audit logs, session management and KYC across every workflow.",
  },
  {
    icon: Globe2,
    title: "Multi-channel reach",
    desc: "Web, native mobile, station counters, third-party agents and government integrations.",
  },
  {
    icon: Zap,
    title: "Built for scale",
    desc: "Modular architecture designed for 10M+ passengers a year with offline resilience at the edge.",
  },
];

const STATS = [
  { v: "11", l: "Stations covered" },
  { v: "752 km", l: "Network length" },
  { v: "10M+", l: "Annual passengers" },
  { v: "99.9%", l: "Platform uptime SLA" },
];

function LandingPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Train className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">IPMS</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Ethio–Djibouti Railway
              </div>
            </div>
          </Link>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <a href="#platform" className="text-muted-foreground hover:text-foreground">
              Platform
            </a>
            <a href="#portals" className="text-muted-foreground hover:text-foreground">
              Portals
            </a>
            <a href="#security" className="text-muted-foreground hover:text-foreground">
              Security
            </a>
            <a href="#stats" className="text-muted-foreground hover:text-foreground">
              Performance
            </a>
          </nav>
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <Button asChild size="sm">
                <Link to="/admin">Open admin</Link>
              </Button>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate({ to: "/login", search: { redirect: "/admin" } })}
                >
                  Sign in
                </Button>
                <Button
                  size="sm"
                  onClick={() => navigate({ to: "/login", search: { redirect: "/admin" } })}
                >
                  Get started <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--accent),transparent_60%)] opacity-60" />
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Badge variant="secondary" className="mb-4">
            v1.0 · Production
          </Badge>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
            One platform for every passenger journey.
          </h1>
          <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
            IPMS unifies ticketing, scheduling, boarding, finance, CRM and analytics for the
            Ethio–Djibouti Railway — across web, mobile, station counters and inspector devices.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              onClick={() => navigate({ to: "/login", search: { redirect: "/admin" } })}
            >
              Launch admin portal <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#portals">Explore portals</a>
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            {["SOC 2 aligned", "ISO 27001 ready", "PCI-DSS payments", "WCAG 2.1 AA"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-success" /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-12 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.l}>
              <div className="text-3xl font-semibold tracking-tight md:text-4xl">{s.v}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="platform" className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <Badge variant="outline" className="mb-3">
            Platform
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Operations-grade by design.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Modular features that scale from a single station to the full corridor — without
            re-architecting.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Card key={f.title} className="transition-colors hover:border-primary/40">
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Portals */}
      <section id="portals" className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <Badge variant="outline" className="mb-3">
              Portals
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              A workspace for every role.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Each portal is a permission-scoped application tuned for its operator.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {PORTALS.map((p) => (
              <Link key={p.to} to={p.to} className="group">
                <Card className="h-full transition-all hover:border-primary hover:shadow-md">
                  <CardContent className="flex h-full items-start gap-4 p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                      <p.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-semibold">{p.title}</h3>
                        <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Security */}
      <section id="security" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          <div>
            <Badge variant="outline" className="mb-3">
              Security & compliance
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Built for audit from day one.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Every action is permission-checked, signed and logged. Sensitive operations require
              dual approval and are surfaced in tamper-evident audit trails.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {[
                "Granular role-based access control with deny-by-default policies",
                "Tamper-evident audit log with cryptographic chaining",
                "Session governance with device and geo-risk scoring",
                "PCI-DSS scoped payment surfaces and tokenised storage",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <Lock className="mt-0.5 h-4 w-4 text-primary" /> <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <Card>
            <CardContent className="p-6">
              <div className="rounded-md border border-border bg-muted/40 p-4 font-mono text-xs">
                <div className="text-success">✓ POLICY ALLOW</div>
                <div className="mt-1 text-muted-foreground">role=finance_officer</div>
                <div className="text-muted-foreground">action=refund.approve</div>
                <div className="text-muted-foreground">resource=RF-02401</div>
                <div className="text-muted-foreground">amount=ETB 1,247</div>
                <div className="mt-3 text-foreground">audit_id=AUD-0901247</div>
                <div className="text-foreground">chain=0x8f3a…d21c (verified)</div>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Sample policy evaluation. Every change is reproducible from the audit log.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Ready to run the corridor?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Sign in to your portal or contact the IPMS programme office.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              onClick={() => navigate({ to: "/login", search: { redirect: "/admin" } })}
            >
              Sign in to IPMS <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="mailto:ipms@edr.et">Contact programme</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-muted-foreground md:flex-row md:items-center">
          <div className="flex items-center gap-2">
            <Train className="h-4 w-4" />
            <span>
              © {new Date().getFullYear()} Ethio–Djibouti Railway · Integrated Passenger Management
              System
            </span>
          </div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-foreground">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground">
              Terms
            </a>
            <a href="#" className="hover:text-foreground">
              Status
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
