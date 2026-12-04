import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Lock, User, Building } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { api } from "@/lib/api";
import { toast } from "sonner";

const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  full_name: z.string().min(2, "Full name is required"),
  role: z.enum(["STUDENT"], {
    required_error: "Role is required",
    invalid_type_error: "Only students can self-register",
  }),
  department: z.string().min(1, "Department is required"),
  student_id: z.string().min(1, "Student ID is required"),
});

export default function Register() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "STUDENT" },
  });

  const onSubmit = async (data: z.infer<typeof registerSchema>) => {
    setIsLoading(true);
    try {
      await api.post("/auth/register", {
        email: data.email,
        password: data.password,
        full_name: data.full_name,
        role: data.role,
        department: data.department,
        student_id: data.student_id.toUpperCase(),
      });
      toast.success("Account created! You can now sign in.");
      navigate("/login");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        "Registration failed. Please try again.";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-panel-strong"
      >
        <Card className="border-0 bg-transparent p-0 shadow-none">
          <CardHeader className="pb-6">
            <CardTitle className="text-2xl font-display font-bold text-center">Create account</CardTitle>
            <CardDescription className="text-center text-muted-foreground">
              Join InternFlow as a student. Faculty, Coordinator, and Admin accounts are provisioned by administrators.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 pl-3 pr-2 py-2 rounded-xl border border-input bg-background focus-within:border-primary focus-within:ring-1 focus-within:ring-ring transition-colors">
                    <User className="h-5 w-5 text-muted-foreground" />
                    <input {...register("full_name")} type="text" placeholder="Jane Doe" className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
                  </div>
                  {errors.full_name && <p className="text-destructive text-sm pl-2">{errors.full_name.message}</p>}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 pl-3 pr-2 py-2 rounded-xl border border-input bg-background focus-within:border-primary focus-within:ring-1 focus-within:ring-ring transition-colors">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <input {...register("email")} type="email" placeholder="name@university.edu" className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
                  </div>
                  {errors.email && <p className="text-destructive text-sm pl-2">{errors.email.message}</p>}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 pl-3 pr-2 py-2 rounded-xl border border-input bg-background focus-within:border-primary focus-within:ring-1 focus-within:ring-ring transition-colors">
                  <Lock className="h-5 w-5 text-muted-foreground" />
                  <input {...register("password")} type="password" placeholder="••••••••" className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
                </div>
                {errors.password && <p className="text-destructive text-sm pl-2">{errors.password.message}</p>}
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 pl-3 pr-2 py-2 rounded-xl border border-input bg-background focus-within:border-primary focus-within:ring-1 focus-within:ring-ring transition-colors">
                    <Building className="h-5 w-5 text-muted-foreground" />
                    <input {...register("department")} type="text" placeholder="Computer Science" className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
                  </div>
                  {errors.department && <p className="text-destructive text-sm pl-2">{errors.department.message}</p>}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 pl-3 pr-2 py-2 rounded-xl border border-input bg-background focus-within:border-primary focus-within:ring-1 focus-within:ring-ring transition-colors">
                    <Building className="h-5 w-5 text-muted-foreground" />
                    <input {...register("student_id")} type="text" placeholder="CS2026001" className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground uppercase" />
                  </div>
                  {errors.student_id && <p className="text-destructive text-sm pl-2">{errors.student_id.message}</p>}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 pl-3 pr-2 py-2 rounded-xl border border-input bg-background focus-within:border-primary focus-within:ring-1 focus-within:ring-ring transition-colors">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-2">Student</span>
                  <input {...register("role")} type="hidden" value="STUDENT" className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
                </div>
                {errors.role && <p className="text-destructive text-sm pl-2">{errors.role.message}</p>}
              </div>
              <button type="submit" disabled={isLoading} className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-medium py-3 rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-60">
                {isLoading ? "Creating account..." : "Register"}
              </button>
            </form>
          </CardContent>
          <CardFooter className="pt-6">
            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-primary font-semibold hover:underline">Sign in</Link>
            </p>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}