const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/internflow";

const seedUsers = [
  {
    email: "student.demo@university.edu",
    password: "InternFlow!2026",
    full_name: "Demo Student",
    role: "STUDENT",
    department: "Computer Science",
    student_id: "CS2026001",
    status: "active",
    email_verified: true,
  },
  {
    email: "faculty.demo@university.edu",
    password: "InternFlow!2026",
    full_name: "Demo Faculty",
    role: "FACULTY",
    department: "Computer Science",
    employee_id: "FAC202601",
    status: "active",
    email_verified: true,
  },
  {
    email: "coordinator.demo@university.edu",
    password: "InternFlow!2026",
    full_name: "Demo Coordinator",
    role: "COORDINATOR",
    department: "Placement Cell",
    employee_id: "CORD202601",
    status: "active",
    email_verified: true,
  },
  {
    email: "admin.demo@university.edu",
    password: "InternFlow!2026",
    full_name: "Demo Admin",
    role: "ADMIN",
    department: "Administration",
    employee_id: "ADM202601",
    status: "active",
    email_verified: true,
  },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  for (const u of seedUsers) {
    const existing = await User.findOne({ email: u.email });
    if (existing) {
      console.log(`[SEED] Skipping existing user: ${u.email}`);
      continue;
    }
    const salt = await bcrypt.genSalt(12);
    u.password = await bcrypt.hash(u.password, salt);
    await User.create(u);
    console.log(`[SEED] Created user: ${u.email} (${u.role})`);
  }
  console.log("[SEED] Done.");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("[SEED] Error:", err);
  process.exit(1);
});