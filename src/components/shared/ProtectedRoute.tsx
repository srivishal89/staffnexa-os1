import React from "react";
import { useAuth } from "../../context/AuthContext";
import { ROLE_PERMISSIONS } from "../../types";
import { Lock } from "lucide-react";
import { Button } from "../ui/button";
import { motion } from "motion/react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function ProtectedRoute({ children, activeTab, setActiveTab }: ProtectedRouteProps) {
  const { user } = useAuth();

  if (!user) return null;

  const hasPermission = ROLE_PERMISSIONS[user.role].includes(activeTab);

  if (!hasPermission) {
    return (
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
    );
  }

  return <>{children}</>;
}
