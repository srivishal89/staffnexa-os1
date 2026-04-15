/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { Login } from "./pages/Login";
import { Sidebar } from "./components/layout/Sidebar";
import { Header } from "./components/layout/Header";
import { Dashboard } from "./pages/Dashboard";
import { Requirements } from "./pages/Requirements";
import { Candidates } from "./pages/Candidates";
import { Clients } from "./pages/Clients";
import { Interviews } from "./pages/Interviews";
import { Messages } from "./pages/Messages";
import { Analytics } from "./pages/Analytics";
import { Settings } from "./pages/Settings";
import { AIAssistant } from "./pages/AIAssistant";
import { ProtectedRoute } from "./components/shared/ProtectedRoute";
import { Toaster } from "@/components/ui/sonner";
import { motion, AnimatePresence } from "motion/react";
import { Loader2 } from "lucide-react";
import { cn } from "./lib/utils";
import { useInactivityLogout } from "./utils/inactivityLogout";

function AppContent() {
  const { user, isAuthReady, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useInactivityLogout();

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
        <Login isLoading={isLoading} />
        <Toaster />
      </>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-foreground">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isMobileMenuOpen}
        setIsOpen={setIsMobileMenuOpen}
      />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <Header activeTab={activeTab} setIsMobileMenuOpen={setIsMobileMenuOpen} />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col overflow-y-auto custom-scrollbar"
          >
            <ProtectedRoute activeTab={activeTab} setActiveTab={setActiveTab}>
              <div className={cn(
                "flex-1 flex flex-col w-full mx-auto",
                (activeTab === "messages" || activeTab === "ai-assistant") 
                  ? "h-full" 
                  : "p-4 sm:p-5 lg:p-6 max-w-[1600px]"
              )}>
                {activeTab === "dashboard" && <Dashboard setActiveTab={setActiveTab} />}
                {activeTab === "jobs" && <Requirements setActiveTab={setActiveTab} />}
                {activeTab === "candidates" && <Candidates setActiveTab={setActiveTab} />}
                {activeTab === "clients" && <Clients />}
                {activeTab === "ai-assistant" && <AIAssistant />}
                {activeTab === "interviews" && <Interviews />}
                {activeTab === "messages" && <Messages />}
                {activeTab === "analytics" && <Analytics />}
                {activeTab === "settings" && <Settings userRole={user.role} />}
              </div>
            </ProtectedRoute>
          </motion.div>
        </AnimatePresence>
      </main>
      
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </AuthProvider>
  );
}
