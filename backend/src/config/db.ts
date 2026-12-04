import mongoose from "mongoose";
import { env } from "./env";
import { User } from "../models/User";
import { InternshipApplication } from "../models/InternshipApplication";
import { NOCRequest } from "../models/NOCRequest";
import { ProgressLog } from "../models/ProgressLog";

let memoryServer: { stop: () => Promise<boolean | void> } | null = null;

async function seedDemoDataIfEmpty() {
  const count = await User.countDocuments();
  if (count > 0) return;

  const demoPassword = process.env.DEMO_SEED_PASSWORD || "InternFlow!2026";
  const createdUsers = await User.create([
    {
      email: "student.demo@university.edu",
      password: demoPassword,
      full_name: "Aarav Sharma",
      role: "STUDENT",
      department: "Computer Science",
      student_id: "CS2026001",
      status: "active",
      email_verified: true,
    },
    {
      email: "ananya.patel@university.edu",
      password: demoPassword,
      full_name: "Ananya Patel",
      role: "STUDENT",
      department: "Electronics & Comm.",
      student_id: "EC2026014",
      status: "active",
      email_verified: true,
    },
    {
      email: "rohit.kumar@university.edu",
      password: demoPassword,
      full_name: "Rohit Kumar",
      role: "STUDENT",
      department: "Computer Science",
      student_id: "CS2026029",
      status: "active",
      email_verified: true,
    },
    {
      email: "faculty.demo@university.edu",
      password: demoPassword,
      full_name: "Dr. Priya Nair",
      role: "FACULTY",
      department: "Computer Science",
      employee_id: "FAC202601",
      status: "active",
      email_verified: true,
    },
    {
      email: "coordinator.demo@university.edu",
      password: demoPassword,
      full_name: "Prof. Rohan Verma",
      role: "COORDINATOR",
      department: "Placement Cell",
      employee_id: "CORD202601",
      status: "active",
      email_verified: true,
    },
    {
      email: "admin.demo@university.edu",
      password: demoPassword,
      full_name: "System Administrator",
      role: "ADMIN",
      department: "Administration",
      employee_id: "ADM202601",
      status: "active",
      email_verified: true,
    },
  ]);

  const [aarav, ananya, rohit, faculty] = createdUsers;

  await InternshipApplication.create([
    {
      student: aarav._id,
      company_name: "Atlassian Cloud Labs",
      role: "Software Engineering Intern",
      start_date: new Date("2026-06-01"),
      end_date: new Date("2026-08-24"),
      status: "approved",
      faculty_mentor: faculty._id,
      coordinator_comments: "Offer letter verified. Approved for 12-week summer credit.",
    },
    {
      student: aarav._id,
      company_name: "Razorpay FinTech",
      role: "Backend Systems Intern",
      start_date: new Date("2026-09-01"),
      end_date: new Date("2026-11-20"),
      status: "pending",
      faculty_mentor: faculty._id,
    },
    {
      student: ananya._id,
      company_name: "Qualcomm India",
      role: "Embedded Systems Intern",
      start_date: new Date("2026-06-10"),
      end_date: new Date("2026-09-05"),
      status: "approved",
      faculty_mentor: faculty._id,
      coordinator_comments: "Verified with ECE department head.",
    },
    {
      student: rohit._id,
      company_name: "Vercel Partner Studio",
      role: "Frontend Platform Intern",
      start_date: new Date("2026-06-15"),
      end_date: new Date("2026-08-30"),
      status: "revision_requested",
      faculty_mentor: faculty._id,
      coordinator_comments: "Please upload signed company offer letter with stipend details.",
    },
    {
      student: rohit._id,
      company_name: "DataGrid Analytics",
      role: "Data Engineering Intern",
      start_date: new Date("2026-05-01"),
      end_date: new Date("2026-05-20"),
      status: "rejected",
      coordinator_comments: "Duration below minimum 6-week university requirement.",
    },
  ]);

  await NOCRequest.create([
    {
      student: aarav._id,
      purpose: "Official NOC for 12-week Software Engineering Internship at Atlassian Cloud Labs.",
      status: "approved",
      reviewed_by: faculty._id,
      faculty_comments: "Approved. Maintain weekly progress logs.",
      reviewed_at: new Date(),
    },
    {
      student: ananya._id,
      purpose: "NOC clearance for Qualcomm India Embedded Systems summer internship.",
      status: "pending",
    },
    {
      student: rohit._id,
      purpose: "NOC request for Vercel Partner Studio Frontend internship.",
      status: "pending",
    },
    {
      student: rohit._id,
      purpose: "NOC for 3-week short-term bootcamp.",
      status: "rejected",
      reviewed_by: faculty._id,
      faculty_comments: "Short-term bootcamps do not qualify for internship NOC.",
      reviewed_at: new Date(),
    },
  ]);

  await ProgressLog.create([
    {
      student: aarav._id,
      week_number: 1,
      title: "Onboarding & Architecture Setup",
      description: "Configured local dev environment, CI pipeline, and reviewed microservice contracts.",
      faculty_feedback: "Good start. Document API schemas clearly.",
      marks: 82,
      evaluated_at: new Date("2026-06-08"),
    },
    {
      student: aarav._id,
      week_number: 2,
      title: "Authentication & RBAC Module",
      description: "Implemented JWT cookie validation and role-based middleware guards.",
      faculty_feedback: "Solid security practices.",
      marks: 86,
      evaluated_at: new Date("2026-06-15"),
    },
    {
      student: aarav._id,
      week_number: 3,
      title: "PostgreSQL Query Optimization",
      description: "Added composite indexes and reduced dashboard query latency by 42%.",
      faculty_feedback: "Strong benchmark metrics.",
      marks: 90,
      evaluated_at: new Date("2026-06-22"),
    },
    {
      student: aarav._id,
      week_number: 4,
      title: "Automated Integration Testing",
      description: "Wrote 24 integration tests covering approval transitions and error states.",
      faculty_feedback: "Thorough edge-case coverage.",
      marks: 92,
      evaluated_at: new Date("2026-06-29"),
    },
    {
      student: ananya._id,
      week_number: 1,
      title: "Firmware Bring-up & Telemetry",
      description: "Initialized UART telemetry pipeline and baseline power profiling.",
      faculty_feedback: "Well structured report.",
      marks: 85,
      evaluated_at: new Date("2026-06-17"),
    },
  ]);

  console.log("[DB] Seeded demo users, applications, NOC requests, and weekly progress logs");
}

export const connectDB = async (): Promise<void> => {
  if (env.MONGODB_URI) {
    try {
      await mongoose.connect(env.MONGODB_URI, {
        serverSelectionTimeoutMS: 3000,
        socketTimeoutMS: 45000,
        maxPoolSize: 50,
        minPoolSize: 2,
      });
      console.log(`[DB] MongoDB connected: ${mongoose.connection.host}`);
      await seedDemoDataIfEmpty();
      return;
    } catch (error) {
      console.warn(
        "[DB] Configured MONGODB_URI unreachable, falling back to in-memory MongoMemoryServer:",
        (error as Error).message
      );
    }
  } else {
    console.warn("[DB] MONGODB_URI not set, starting in-memory MongoMemoryServer...");
  }

  const { MongoMemoryServer } = await import("mongodb-memory-server");
  const mongod = await MongoMemoryServer.create();
  memoryServer = mongod;
  await mongoose.connect(mongod.getUri());
  console.log("[DB] Connected to in-memory MongoDB");
  await seedDemoDataIfEmpty();
};

export const disconnectDB = async (): Promise<void> => {
  await mongoose.connection.close();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
  console.log("[DB] MongoDB disconnected");
};

mongoose.connection.on("disconnected", () =>
  console.warn("[DB] MongoDB disconnected")
);
mongoose.connection.on("error", (err) =>
  console.error("[DB] MongoDB error:", err)
);

process.on("SIGINT", async () => {
  await disconnectDB();
  process.exit(0);
});
process.on("SIGTERM", async () => {
  await disconnectDB();
  process.exit(0);
});
