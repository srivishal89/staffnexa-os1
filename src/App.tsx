/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { LoginPage } from "./components/LoginPage";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { Jobs } from "./components/Jobs";
import { Candidates } from "./components/Candidates";
import { Interviews } from "./components/Interviews";
import { Messages } from "./components/Messages";
import { Analytics } from "./components/Analytics";
import { Settings } from "./components/Settings";
import { AIAssistant } from "./components/AIAssistant";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "motion/react";
import { UserRole, ROLE_PERMISSIONS } from "./types";
import { authService, User } from "./services/authService";
import { AlertCircle, Loader2, Lock, Menu, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const currentUser = authService.getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
      }
      setIsAuthReady(true);
    };
    checkAuth();
  }, []);

  const handleLogin = async (email: string, role: UserRole) => {
    setIsLoading(true);
    try {
      const loggedInUser = await authService.login(email, "password");
      const finalUser = { ...loggedInUser, role }; 
      setUser(finalUser);
      localStorage.setItem("staffnexa_user", JSON.stringify(finalUser));
      
      const permissions = ROLE_PERMISSIONS[finalUser.role];
      if (!permissions.includes(activeTab)) {
        setActiveTab(permissions[0]);
      }
    } catch (error) {
      console.error("Login failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await authService.logout();
    setUser(null);
    setActiveTab("dashboard");
  };

  if (!isAuthReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <LoginPage onLogin={handleLogin} isLoading={isLoading} />
        <Toaster />
      </>
    );
  }

  const hasPermission = (tab: string) => {
    return ROLE_PERMISSIONS[user.role].includes(tab);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-foreground">
      {/* Protected Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout} 
        userRole={user.role}
        isOpen={isMobileMenuOpen}
        setIsOpen={setIsMobileMenuOpen}
      />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Top Header */}
        <header className="h-14 border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between px-4 md:px-8 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md z-40 sticky top-0">
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon" 
              className="lg:hidden rounded-lg"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="lg:hidden flex items-center gap-2 mr-2">
              <div className="w-7 h-7 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/20">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
            </div>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-1 hidden md:block" />
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{activeTab.replace('-', ' ')}</span>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold">{user.name}</p>
              <p className="text-[9px] text-muted-foreground uppercase tracking-widest leading-none">{user.role}</p>
            </div>
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold border border-primary/20 shadow-sm text-xs">
              {user.avatar || user.name[0]}
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col overflow-y-auto custom-scrollbar"
          >
            {hasPermission(activeTab) ? (
              <div className={cn(
                "flex-1 flex flex-col w-full mx-auto",
                (activeTab === "messages" || activeTab === "ai-assistant") 
                  ? "h-full" 
                  : "p-4 sm:p-5 lg:p-6 max-w-[1600px]"
              )}>
                {activeTab === "dashboard" && <Dashboard setActiveTab={setActiveTab} />}
                {activeTab === "jobs" && <Jobs setActiveTab={setActiveTab} />}
                {activeTab === "candidates" && <Candidates setActiveTab={setActiveTab} />}
                {activeTab === "ai-assistant" && <AIAssistant />}
                {activeTab === "interviews" && <Interviews />}
                {activeTab === "messages" && <Messages />}
                {activeTab === "analytics" && <Analytics />}
                {activeTab === "settings" && <Settings userRole={user.role} />}
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center p-8">
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center space-y-6 max-w-md p-8 rounded-3xl bg-white dark:bg-slate-900 shadow-2xl border border-slate-200/50 dark:border-slate-800/50"
                >
                  <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-2xl flex items-center justify-center mx-auto">
                    <Lock className="h-8 w-8" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold tracking-tight">Access Restricted</h3>
                    <p className="text-sm text-muted-foreground">
                      Your current role (<span className="font-bold text-foreground capitalize">{user.role}</span>) 
                      does not have permission to access the <span className="font-bold text-foreground capitalize">{activeTab}</span> module.
                    </p>
                  </div>
                  <Button 
                    onClick={() => setActiveTab(ROLE_PERMISSIONS[user.role][0])}
                    className="w-full h-11 rounded-xl font-bold shadow-lg shadow-primary/20"
                  >
                    Return to {ROLE_PERMISSIONS[user.role][0].charAt(0).toUpperCase() + ROLE_PERMISSIONS[user.role][0].slice(1)}
                  </Button>
                </motion.div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      
      <Toaster />
    </div>
  );
}
