export type UserRole = "STUDENT" | "FACULTY" | "COORDINATOR" | "ADMIN";

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
  department?: string;
  student_id?: string;
  employee_id?: string;
  status: "active" | "inactive" | "pending";
  created_at: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterInput) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

export interface RegisterInput {
  email: string;
  password: string;
  full_name: string;
  role: UserRole;
  department?: string;
  student_id?: string;
  employee_id?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface ApiResponse<T = null> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Record<string, string[]>;
}

export interface InternshipApplication {
  id: string;
  student_id: string;
  company_name: string;
  role: string;
  start_date: string;
  end_date: string;
  offer_letter_url?: string;
  status: "pending" | "approved" | "rejected" | "revision_requested";
  coordinator_comments?: string;
  faculty_mentor_id?: string;
  created_at: string;
  updated_at: string;
}

export interface NOCRequest {
  id: string;
  student_id: string;
  purpose: string;
  documents_url?: string;
  status: "pending" | "approved" | "rejected";
  faculty_comments?: string;
  created_at: string;
  updated_at: string;
}

export interface ProgressLog {
  id: string;
  student_id: string;
  week_number: number;
  title: string;
  description: string;
  report_url?: string;
  faculty_feedback?: string;
  marks?: number;
  submitted_at: string;
}