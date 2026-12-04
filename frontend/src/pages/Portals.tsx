import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Check,
  ClipboardCheck,
  GraduationCap,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";

const PORTALS = [
  {
    title: "Student Portal",
    icon: GraduationCap,
    desc: "Submit applications, request NOCs, log weekly progress, upload reports, and review faculty evaluations.",
    features: ["Application Tracking", "NOC Requests", "Weekly Progress", "Report Uploads"],
    href: "/dashboard",
  },
  {
    title: "Faculty Mentor Portal",
    icon: Users,
    desc: "Review assigned students, inspect submissions, provide feedback, and submit rubric-based marks.",
    features: ["Assigned Students", "NOC Reviews", "Progress Evaluation", "Marks Entry"],
    href: "/dashboard",
  },
  {
    title: "Coordinator Portal",
    icon: ClipboardCheck,
    desc: "Approve applications, balance faculty workloads, track cohort progress, and publish announcements.",
    features: ["Approve Applications", "Mentor Allocation", "Cohort Tracking", "CSV Export"],
    href: "/dashboard",
  },
  {
    title: "Administrator Portal",
    icon: Building2,
    desc: "Configure departments, courses, sessions, user roles, policies, and inspect immutable audit logs.",
    features: ["User Management", "Institution Config", "Policy Settings", "Audit Logs"],
    href: "/dashboard",
  },
];

export default function Portals() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-display font-bold tracking-tight text-foreground">
              Purpose-Built Portals
            </h1>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Each role sees only the workflows, records, and controls relevant to their
              institutional responsibilities.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PORTALS.map((portal) => {
              const Icon = portal.icon;
              return (
                <div
                  key={portal.title}
                  className="rounded-lg border border-border bg-card p-5 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-muted text-foreground">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h2 className="text-sm font-semibold text-foreground">{portal.title}</h2>
                    <p className="text-xs text-muted-foreground leading-relaxed">{portal.desc}</p>
                    <ul className="space-y-1.5 pt-2">
                      {portal.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-2 text-xs text-muted-foreground"
                        >
                          <Check className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button variant="outline" size="sm" asChild className="w-full justify-between">
                    <Link to={portal.href}>
                      <span>Open Portal</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
