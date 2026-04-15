import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { motion } from "motion/react";
import { 
  Github, 
  Mail, 
  Lock, 
  User, 
  Facebook, 
  Chrome, 
  Folder, 
  Search, 
  FileText, 
  PlayCircle, 
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Briefcase,
  Users,
  Loader2
} from "lucide-react";
import { UserRole } from "../types";
import { cn } from "@/lib/utils";

interface LoginPageProps {
  onLogin: (email: string, role: UserRole) => void;
  isLoading: boolean;
}

export function LoginPage({ onLogin, isLoading }: LoginPageProps) {
  const [email, setEmail] = useState("admin@staffnexa.com");
  const [selectedRole, setSelectedRole] = useState<UserRole>('admin');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, selectedRole);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 md:p-8 font-sans">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-6xl bg-white dark:bg-slate-900 rounded-[40px] shadow-2xl overflow-hidden flex flex-col lg:flex-row min-h-[700px] border border-slate-200/50 dark:border-slate-800/50 relative z-10"
      >
        {/* Left Side - Hero Section */}
        <div className="w-full lg:w-[45%] bg-gradient-to-br from-indigo-600 to-purple-700 p-12 flex flex-col relative overflow-hidden text-white">
          {/* Abstract Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <circle cx="20" cy="20" r="30" fill="white" />
              <circle cx="80" cy="80" r="40" fill="white" />
            </svg>
          </div>

          <div className="flex items-center gap-3 mb-16 z-10">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-xl border border-white/30 shadow-xl">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-white font-black text-3xl tracking-tighter">Staffnexa</span>
          </div>

          <div className="z-10 mt-8 space-y-6">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-black leading-[1.1] tracking-tight"
            >
              The Future of <span className="text-indigo-200">Talent</span> Acquisition.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white/80 text-lg max-w-sm font-medium leading-relaxed"
            >
              Streamline your hiring process with our AI-powered ATS. From screening to onboarding, we've got you covered.
            </motion.p>
          </div>

          {/* Feature Badges */}
          <div className="mt-12 grid grid-cols-2 gap-4 z-10">
            {[
              { icon: ShieldCheck, text: "Enterprise Security" },
              { icon: Sparkles, text: "AI Screening" },
              { icon: Users, text: "Team Collab" },
              { icon: Briefcase, text: "Job Board Sync" }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + (i * 0.1) }}
                className="flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10"
              >
                <feature.icon className="w-4 h-4 text-indigo-200" />
                <span className="text-xs font-bold">{feature.text}</span>
              </motion.div>
            ))}
          </div>

          {/* Floating Illustration */}
          <div className="relative mt-auto pt-12 flex justify-center z-10">
            <div className="relative w-64 h-64">
              <motion.div 
                animate={{ y: [0, -15, 0], rotate: [-6, -4, -6] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-white/10 backdrop-blur-2xl rounded-[40px] border border-white/20 shadow-2xl flex items-center justify-center"
              >
                <div className="w-32 h-32 bg-white rounded-3xl shadow-inner flex items-center justify-center">
                  <Users className="w-16 h-16 text-indigo-600" />
                </div>
              </motion.div>
              
              <motion.div 
                animate={{ x: [0, 15, 0], y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 w-24 h-24 bg-indigo-400 rounded-3xl shadow-xl flex items-center justify-center border-4 border-white"
              >
                <Sparkles className="w-10 h-10 text-white" />
              </motion.div>

              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 px-4 py-2 bg-white rounded-full shadow-xl flex items-center gap-2 border-2 border-indigo-100"
              >
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-black text-slate-800 uppercase tracking-wider">AI Active</span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex-1 p-8 md:p-16 lg:p-24 flex flex-col justify-center bg-white dark:bg-slate-900">
          <div className="max-w-md mx-auto w-full space-y-10">
            <div className="space-y-2">
              <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Welcome Back</h2>
              <p className="text-muted-foreground font-medium">Enter your credentials to access your dashboard.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Work Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                      id="email" 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com" 
                      className="h-14 rounded-2xl bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 pl-12 font-medium focus-visible:ring-2 focus-visible:ring-indigo-500" 
                      required 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pass" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                      id="pass" 
                      type="password" 
                      placeholder="••••••••" 
                      className="h-14 rounded-2xl bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 pl-12 font-medium focus-visible:ring-2 focus-visible:ring-indigo-500" 
                      required 
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Select Access Role</Label>
                <div className="grid grid-cols-3 gap-3">
                  {(['admin', 'recruiter', 'viewer'] as UserRole[]).map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      className={cn(
                        "h-12 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-2",
                        selectedRole === role 
                          ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none" 
                          : "bg-transparent border-slate-100 dark:border-slate-800 text-muted-foreground hover:border-indigo-200"
                      )}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox id="remember" className="rounded-md border-slate-300 data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600" />
                  <label htmlFor="remember" className="text-sm font-bold text-muted-foreground cursor-pointer">
                    Keep me signed in
                  </label>
                </div>
                <Button variant="link" className="text-indigo-600 font-bold text-sm h-auto p-0 hover:text-indigo-700">
                  Forgot password?
                </Button>
              </div>

              <Button 
                type="submit" 
                className="w-full h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-lg shadow-xl shadow-indigo-100 dark:shadow-none transition-all active:scale-[0.98] flex items-center justify-center gap-2" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </Button>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-100 dark:border-slate-800" />
                </div>
                <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
                  <span className="bg-white dark:bg-slate-900 px-4 text-muted-foreground">Social Login</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-12 rounded-xl border-slate-100 dark:border-slate-800 font-bold gap-2">
                  <Chrome className="h-4 w-4 text-red-500" />
                  Google
                </Button>
                <Button variant="outline" className="h-12 rounded-xl border-slate-100 dark:border-slate-800 font-bold gap-2">
                  <Github className="h-4 w-4" />
                  GitHub
                </Button>
              </div>

              <p className="text-center text-muted-foreground text-sm mt-8 font-medium">
                New to Staffnexa? <Button variant="link" className="text-indigo-600 font-black p-0 h-auto">Create an account</Button>
              </p>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
