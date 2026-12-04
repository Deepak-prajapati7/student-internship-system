import {
  CheckCircle2,
  Database,
  Lock,
  ShieldCheck,
  UserCheck,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";

const CONTROLS = [
  {
    icon: Lock,
    title: "JWT Authentication",
    desc: "Signed JWT access tokens verified server-side with httpOnly cookie and Bearer header support.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access Control",
    desc: "Server-side role resolution from verified tokens. Client-submitted roles are never trusted.",
  },
  {
    icon: CheckCircle2,
    title: "Rate Limiting",
    desc: "Sliding-window rate limiter on authentication and API routes to mitigate brute-force attempts.",
  },
  {
    icon: Zap,
    title: "Input Validation",
    desc: "Zod schemas sanitize and validate request bodies, dates, and parameters before database writes.",
  },
  {
    icon: Database,
    title: "Secure File Handling",
    desc: "File size caps, MIME checks, and safe storage paths prevent unauthorized document access.",
  },
  {
    icon: UserCheck,
    title: "Immutable Audit Logs",
    desc: "Append-only audit records written exclusively on the server for approvals and role actions.",
  },
];

export default function Security() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-display font-bold tracking-tight text-foreground">
              Security Architecture
            </h1>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Defense in depth across authentication, authorization, input validation, and HTTP
              security headers.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CONTROLS.map((control) => {
              const Icon = control.icon;
              return (
                <div
                  key={control.title}
                  className="rounded-lg border border-border bg-card p-5 space-y-3"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-muted text-foreground">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h2 className="text-sm font-semibold text-foreground">{control.title}</h2>
                  <p className="text-xs text-muted-foreground leading-relaxed">{control.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
