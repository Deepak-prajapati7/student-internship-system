import {
  Award,
  Building2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Lock,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";

const FEATURES = [
  {
    icon: FileText,
    title: "Application & Offer Tracking",
    desc: "Students draft and submit internship details with offer letters; coordinators approve or request revisions.",
    scope: "Student → Coordinator",
  },
  {
    icon: ShieldCheck,
    title: "Digital NOC Approval",
    desc: "Track No Objection Certificate requests from submission through faculty review with full decision history.",
    scope: "Student → Faculty",
  },
  {
    icon: Users,
    title: "Mentor Workload Balancing",
    desc: "Coordinators view active mentee counts per faculty and assign mentors while preventing duplicates.",
    scope: "Coordinator",
  },
  {
    icon: Award,
    title: "Rubric-Based Evaluation",
    desc: "Faculty grade reports, assignments, viva, and final assessments with server-enforced limits.",
    scope: "Faculty",
  },
  {
    icon: ClipboardCheck,
    title: "Weekly Progress Logs",
    desc: "Students log weekly milestones and reports; faculty provide structured feedback and marks.",
    scope: "Student → Faculty",
  },
  {
    icon: Lock,
    title: "Immutable Audit Trail",
    desc: "Every role change, approval, NOC decision, and marks submission is recorded in append-only logs.",
    scope: "Admin",
  },
  {
    icon: Building2,
    title: "Institution Configuration",
    desc: "Administrators configure departments, courses, academic sessions, user roles, and policies.",
    scope: "Admin",
  },
  {
    icon: GraduationCap,
    title: "Role-Based Portals",
    desc: "Four distinct workflows—Student, Faculty, Coordinator, Admin—each with scoped data access.",
    scope: "All Roles",
  },
];

export default function Features() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-display font-bold tracking-tight text-foreground">
              Core Platform Capabilities
            </h1>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Structured workflows backed by MongoDB, server-side Zod validation, and role-based
              access control.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-lg border border-border bg-card p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-muted text-foreground">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h2 className="text-sm font-semibold text-foreground">{feature.title}</h2>
                    <p className="text-xs text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </div>
                  <p className="text-[11px] font-mono text-muted-foreground border-t border-border pt-2.5">
                    {feature.scope}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
