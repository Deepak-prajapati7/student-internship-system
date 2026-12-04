import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Building2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Lock,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";

const ROLES = [
  {
    title: "Student",
    icon: GraduationCap,
    description:
      "Submit internship applications, request NOCs, log weekly progress, and review evaluations.",
  },
  {
    title: "Faculty Mentor",
    icon: Users,
    description:
      "Review assigned students, inspect weekly submissions, and submit rubric-based marks.",
  },
  {
    title: "Coordinator",
    icon: ClipboardCheck,
    description:
      "Approve applications, balance faculty workloads, and monitor cohort completion.",
  },
  {
    title: "Administrator",
    icon: Building2,
    description:
      "Configure departments, users, institutional policies, and inspect audit logs.",
  },
];

const FEATURES = [
  {
    icon: FileText,
    title: "Application & Offer Tracking",
    desc: "Students draft and submit internship details with offer letters; coordinators approve or request revisions.",
  },
  {
    icon: ShieldCheck,
    title: "Digital NOC Approval",
    desc: "Track No Objection Certificate requests from submission through faculty review with full decision history.",
  },
  {
    icon: Users,
    title: "Mentor Workload Balancing",
    desc: "Coordinators view active mentee counts per faculty and assign mentors while preventing duplicates.",
  },
  {
    icon: Award,
    title: "Rubric-Based Evaluation",
    desc: "Faculty grade reports, assignments, viva, and final assessments with server-enforced limits.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/70 py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(79,70,229,0.08),transparent_60%)]"
          />
          <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                University Internship &amp; Placement System
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-foreground">
                Your Internship Journey, All in One Place.
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed max-w-xl">
                Connect students, faculty mentors, coordinators, and administrators on one
                structured platform for applications, NOC approvals, weekly tracking, and
                rubric-based evaluations.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button size="lg" asChild>
                  <Link to="/login">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="glass" size="lg" asChild>
                  <Link to="/features">Explore Platform</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="glass-panel-strong p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-border/70 pb-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Academic Session 2026–27</p>
                    <p className="text-sm font-semibold text-foreground">
                      Internship Approval Pipeline
                    </p>
                  </div>
                  <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    Active
                  </span>
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background/70 backdrop-blur-sm px-3.5 py-2.5">
                    <div>
                      <p className="font-medium text-foreground">Atlassian Cloud Labs</p>
                      <p className="text-xs text-muted-foreground">
                        Software Engineering Intern &middot; 12 Weeks
                      </p>
                    </div>
                    <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                      Approved
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background/70 backdrop-blur-sm px-3.5 py-2.5">
                    <div>
                      <p className="font-medium text-foreground">NOC Clearance Request</p>
                      <p className="text-xs text-muted-foreground">
                        Assigned Mentor: Dr. Priya Nair
                      </p>
                    </div>
                    <span className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                      Under Review
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background/70 backdrop-blur-sm px-3.5 py-2.5">
                    <div>
                      <p className="font-medium text-foreground">Weekly Evaluation Average</p>
                      <p className="text-xs text-muted-foreground">Weeks 1–4 Graded</p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-foreground">87.5%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Roles */}
        <section className="border-b border-border py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl space-y-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Four Role-Scoped Portals</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Strict role-based access control tailored to each institutional stakeholder.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ROLES.map((role) => (
                <div
                  key={role.title}
                  className="rounded-lg border border-border bg-card p-5 space-y-3"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-muted text-foreground">
                    <role.icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold">{role.title}</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {role.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Features */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Core Capabilities</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  End-to-end auditability from offer submission to final evaluation.
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground">
                <Lock className="h-3.5 w-3.5" />
                <span>JWT + RBAC Protected</span>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="flex items-start gap-4 rounded-lg border border-border bg-card p-5"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-primary">
                    <f.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{f.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
