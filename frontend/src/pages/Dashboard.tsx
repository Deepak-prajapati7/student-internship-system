import { useCallback, useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Plus,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/api";

interface AppItem {
  _id: string;
  company_name: string;
  role: string;
  start_date: string;
  end_date: string;
  status: string;
  coordinator_comments?: string;
  student?: { full_name?: string; email?: string };
}

interface NocItem {
  _id: string;
  purpose: string;
  status: string;
  faculty_comments?: string;
  student?: { full_name?: string; email?: string };
  createdAt?: string;
}

interface ProgressItem {
  _id: string;
  week_number: number;
  title: string;
  description: string;
  marks?: number;
  faculty_feedback?: string;
  student?: { full_name?: string };
}

const STATUS_BADGE: Record<string, string> = {
  approved: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  pending: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  revision_requested: "bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30",
  rejected: "bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/30",
};

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();
  const [applications, setApplications] = useState<AppItem[]>([]);
  const [nocs, setNocs] = useState<NocItem[]>([]);
  const [progressLogs, setProgressLogs] = useState<ProgressItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [companyName, setCompanyName] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [nocPurpose, setNocPurpose] = useState("");
  const [weekNumber, setWeekNumber] = useState("5");
  const [logTitle, setLogTitle] = useState("");
  const [logDesc, setLogDesc] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [appsRes, nocsRes, progRes] = await Promise.all([
        api.get("/applications"),
        api.get("/noc-requests"),
        api.get("/progress-logs"),
      ]);
      setApplications(appsRes.data?.data ?? []);
      setNocs(nocsRes.data?.data ?? []);
      setProgressLogs(progRes.data?.data ?? []);
    } catch {
      toast.error("Failed to load dashboard data from server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;
    let active = true;
    Promise.all([
      api.get("/applications"),
      api.get("/noc-requests"),
      api.get("/progress-logs"),
    ])
      .then(([appsRes, nocsRes, progRes]) => {
        if (!active) return;
        setApplications(appsRes.data?.data ?? []);
        setNocs(nocsRes.data?.data ?? []);
        setProgressLogs(progRes.data?.data ?? []);
      })
      .catch(() => {
        if (active) toast.error("Failed to load dashboard data from server.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isAuthenticated]);

  const statusChartData = useMemo(() => {
    const counts = { Approved: 0, Pending: 0, Revision: 0, Rejected: 0 };
    for (const a of applications) {
      if (a.status === "approved") counts.Approved += 1;
      else if (a.status === "pending") counts.Pending += 1;
      else if (a.status === "revision_requested") counts.Revision += 1;
      else if (a.status === "rejected") counts.Rejected += 1;
    }
    const nocCounts = { Approved: 0, Pending: 0, Revision: 0, Rejected: 0 };
    for (const n of nocs) {
      if (n.status === "approved") nocCounts.Approved += 1;
      else if (n.status === "pending") nocCounts.Pending += 1;
      else if (n.status === "rejected") nocCounts.Rejected += 1;
    }
    return [
      { status: "Approved", Applications: counts.Approved, NOCs: nocCounts.Approved },
      { status: "Pending", Applications: counts.Pending, NOCs: nocCounts.Pending },
      { status: "Revision", Applications: counts.Revision, NOCs: nocCounts.Revision },
      { status: "Rejected", Applications: counts.Rejected, NOCs: nocCounts.Rejected },
    ];
  }, [applications, nocs]);

  const marksTrendData = useMemo(() => {
    const graded = progressLogs
      .filter((p) => typeof p.marks === "number")
      .sort((a, b) => a.week_number - b.week_number);
    return graded.map((p, idx) => ({
      week: `Wk ${p.week_number}${graded.length > 1 ? ` (#${idx + 1})` : ""}`,
      marks: p.marks ?? 0,
      title: p.title,
    }));
  }, [progressLogs]);

  const averageMarks = useMemo(() => {
    const graded = progressLogs.filter((p) => typeof p.marks === "number");
    if (graded.length === 0) return "—";
    const sum = graded.reduce((acc, p) => acc + (p.marks ?? 0), 0);
    return `${(sum / graded.length).toFixed(1)}%`;
  }, [progressLogs]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  async function handleCreateApplication(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/applications", {
        company_name: companyName,
        role: roleTitle,
        start_date: startDate,
        end_date: endDate,
      });
      toast.success("Internship application submitted.");
      setCompanyName("");
      setRoleTitle("");
      setStartDate("");
      setEndDate("");
      await loadData();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        "Failed to submit application.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCreateNoc(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/noc-requests", { purpose: nocPurpose });
      toast.success("NOC request submitted.");
      setNocPurpose("");
      await loadData();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        "Failed to submit NOC request.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCreateProgressLog(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/progress-logs", {
        week_number: Number(weekNumber),
        title: logTitle,
        description: logDesc,
      });
      toast.success("Weekly progress log recorded.");
      setLogTitle("");
      setLogDesc("");
      await loadData();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        "Failed to submit progress log.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleApplicationDecision(id: string, status: "approved" | "rejected") {
    try {
      await api.patch(`/applications/${id}`, { status });
      toast.success(`Application ${status}.`);
      await loadData();
    } catch {
      toast.error("Unable to update application.");
    }
  }

  async function handleNocDecision(id: string, status: "approved" | "rejected") {
    try {
      await api.patch(`/noc-requests/${id}`, { status });
      toast.success(`NOC request ${status}.`);
      await loadData();
    } catch {
      toast.error("Unable to update NOC request.");
    }
  }

  const statCards = [
    {
      title: "Total Applications",
      value: String(applications.length),
      subtitle: `${applications.filter((a) => a.status === "approved").length} approved`,
      icon: FileText,
      accent: "text-foreground bg-muted border border-border",
    },
    {
      title: "Pending NOCs",
      value: String(nocs.filter((n) => n.status === "pending").length),
      subtitle: `${nocs.length} total requests`,
      icon: ClipboardCheck,
      accent: "text-foreground bg-muted border border-border",
    },
    {
      title: "Weekly Logs",
      value: String(progressLogs.length),
      subtitle: "Verified progress reports",
      icon: TrendingUp,
      accent: "text-foreground bg-muted border border-border",
    },
    {
      title: "Average Evaluation",
      value: averageMarks,
      subtitle: "Across graded reports",
      icon: Award,
      accent: "text-foreground bg-muted border border-border",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border/60 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-display font-bold tracking-tight text-foreground">
              Internship Analytics &amp; Workspace
            </h1>
            {user?.role && (
              <Badge variant="outline" className="font-mono text-[11px]">
                {user.role}
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Welcome back, {user?.full_name}. Track approvals, NOC clearance, and weekly evaluations.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => void loadData()} disabled={loading}>
          <RefreshCw className={`h-3.5 w-3.5 mr-2 ${loading ? "animate-spin" : ""}`} />
          Refresh Data
        </Button>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, idx) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.04 }}
            className="glass-card"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-foreground mt-1.5">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.subtitle}</p>
              </div>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${stat.accent}`}>
                <stat.icon className="h-4 w-4" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Analytics Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel p-5">
          <CardHeader className="p-0 pb-4">
            <CardTitle className="text-base">Applications &amp; NOC Status Breakdown</CardTitle>
            <CardDescription className="text-xs">
              Live workflow distribution across approval stages
            </CardDescription>
          </CardHeader>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusChartData} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="status" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid rgba(148,163,184,0.25)",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="Applications" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="NOCs" fill="#64748b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel p-5">
          <CardHeader className="p-0 pb-4">
            <CardTitle className="text-base">Weekly Evaluation Score Trend</CardTitle>
            <CardDescription className="text-xs">
              Faculty evaluation marks across submitted weekly reports
            </CardDescription>
          </CardHeader>
          <div className="h-64 w-full">
            {marksTrendData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-sm text-muted-foreground">
                No graded weekly reports yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={marksTrendData}>
                  <defs>
                    <linearGradient id="marksFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "10px",
                      border: "1px solid rgba(148,163,184,0.25)",
                      fontSize: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="marks"
                    stroke="#4f46e5"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#marksFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* Student Action Forms */}
      {user?.role === "STUDENT" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="glass-card space-y-4">
            <h2 className="text-sm font-semibold flex items-center gap-2">
              <Plus className="h-4 w-4 text-primary" />
              New Internship Application
            </h2>
            <form onSubmit={handleCreateApplication} className="space-y-3">
              <Input
                placeholder="Company Name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
              />
              <Input
                placeholder="Role Title"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
                <Input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" size="sm" className="w-full" disabled={submitting}>
                Submit Application
              </Button>
            </form>
          </div>

          <div className="glass-card space-y-4">
            <h2 className="text-sm font-semibold flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Request NOC Clearance
            </h2>
            <form onSubmit={handleCreateNoc} className="space-y-3">
              <Textarea
                placeholder="Describe internship company, duration, and NOC purpose..."
                value={nocPurpose}
                onChange={(e) => setNocPurpose(e.target.value)}
                className="min-h-[126px]"
                required
              />
              <Button type="submit" size="sm" className="w-full" disabled={submitting}>
                Submit NOC Request
              </Button>
            </form>
          </div>

          <div className="glass-card space-y-4">
            <h2 className="text-sm font-semibold flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              Log Weekly Progress
            </h2>
            <form onSubmit={handleCreateProgressLog} className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                <Input
                  type="number"
                  min={1}
                  max={52}
                  value={weekNumber}
                  onChange={(e) => setWeekNumber(e.target.value)}
                  placeholder="Week"
                  required
                />
                <Input
                  className="col-span-2"
                  placeholder="Milestone title"
                  value={logTitle}
                  onChange={(e) => setLogTitle(e.target.value)}
                  required
                />
              </div>
              <Textarea
                placeholder="Summary of tasks completed this week..."
                value={logDesc}
                onChange={(e) => setLogDesc(e.target.value)}
                className="min-h-[82px]"
                required
              />
              <Button type="submit" size="sm" className="w-full" disabled={submitting}>
                Record Progress Log
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* Live Records */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel overflow-hidden">
          <CardHeader className="border-b border-border/60 py-4 px-5">
            <CardTitle className="text-base">Internship Applications</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {applications.length === 0 ? (
              <p className="p-6 text-sm text-muted-foreground">No internship applications yet.</p>
            ) : (
              <div className="divide-y divide-border/60">
                {applications.map((app) => (
                  <div key={app._id} className="p-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">
                        {app.company_name} — {app.role}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {app.student?.full_name ?? "Student"}
                        {app.coordinator_comments ? ` · ${app.coordinator_comments}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-medium capitalize ${
                          STATUS_BADGE[app.status] ?? ""
                        }`}
                      >
                        {app.status.replace(/_/g, " ")}
                      </span>
                      {user?.role === "COORDINATOR" && app.status === "pending" && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => void handleApplicationDecision(app._id, "approved")}
                            aria-label="Approve application"
                          >
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => void handleApplicationDecision(app._id, "rejected")}
                            aria-label="Reject application"
                          >
                            <XCircle className="h-4 w-4 text-destructive" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </div>

        <div className="glass-panel overflow-hidden">
          <CardHeader className="border-b border-border/60 py-4 px-5">
            <CardTitle className="text-base">NOC Requests &amp; Weekly Reports</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {nocs.length === 0 ? (
              <p className="p-6 text-sm text-muted-foreground">No NOC requests submitted yet.</p>
            ) : (
              <div className="divide-y divide-border/60">
                {nocs.map((noc) => (
                  <div key={noc._id} className="p-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{noc.purpose}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {noc.student?.full_name ?? "Student"}
                        {noc.faculty_comments ? ` · ${noc.faculty_comments}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-medium capitalize ${
                          STATUS_BADGE[noc.status] ?? ""
                        }`}
                      >
                        {noc.status}
                      </span>
                      {user?.role === "FACULTY" && noc.status === "pending" && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => void handleNocDecision(noc._id, "approved")}
                            aria-label="Approve NOC"
                          >
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => void handleNocDecision(noc._id, "rejected")}
                            aria-label="Reject NOC"
                          >
                            <XCircle className="h-4 w-4 text-destructive" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </div>
      </div>
    </div>
  );
}
