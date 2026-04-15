import { 
  BarChart3, 
  Briefcase, 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Home, 
  LayoutDashboard, 
  LogOut, 
  MessageSquare, 
  Settings, 
  Users,
  Sparkles,
  X,
  Menu
} from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ROLE_PERMISSIONS } from "../../types";
import { useAuth } from "../../context/AuthContext";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen?: boolean;
  setIsOpen?: (open: boolean) => void;
}

export function Sidebar({ activeTab, setActiveTab, isOpen, setIsOpen }: SidebarProps) {
  const { user, logout } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (!user) return null;

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "jobs", label: "Requirements", icon: Briefcase },
    { id: "candidates", label: "Candidates", icon: Users },
    { id: "clients", label: "Clients", icon: Users },
    { id: "ai-assistant", label: "AI Assistant", icon: Sparkles },
    { id: "interviews", label: "Interviews", icon: Calendar },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ].filter(item => ROLE_PERMISSIONS[user.role].includes(item.id));

  const SidebarContent = () => (
    <>
      <div className={cn(
        "p-4 flex items-center justify-between",
        isCollapsed && !isOpen && "justify-center"
      )}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-primary/10 rounded-xl flex items-center justify-center backdrop-blur-sm border border-primary/20 shadow-sm">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          {(!isCollapsed || isOpen) && (
            <span className="font-black text-xl tracking-tighter text-slate-900 dark:text-white">Staffnexa</span>
          )}
        </motion.div>
        {isOpen && (
          <Button variant="ghost" size="icon" onClick={() => setIsOpen?.(false)} className="lg:hidden">
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>

      <nav className="flex-1 px-3 space-y-0.5 mt-4">
        {menuItems.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            className={cn(
              "w-full justify-start gap-3 h-9 rounded-lg transition-all text-muted-foreground font-medium text-xs",
              activeTab === item.id && "bg-primary/10 text-primary border border-primary/10 shadow-sm",
              isCollapsed && !isOpen && "justify-center px-0"
            )}
            onClick={() => {
              setActiveTab(item.id);
              if (isOpen) setIsOpen?.(false);
            }}
          >
            <item.icon className={cn("h-4 w-4", activeTab === item.id && "text-primary")} />
            {(!isCollapsed || isOpen) && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
              >
                {item.label}
              </motion.span>
            )}
          </Button>
        ))}
      </nav>

      <div className="p-3 border-t border-slate-200/50 dark:border-slate-800/50 space-y-1">
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start gap-3 h-9 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 text-xs",
            isCollapsed && !isOpen && "justify-center px-0"
          )}
          onClick={logout}
        >
          <LogOut className="h-4 w-4" />
          {(!isCollapsed || isOpen) && <span>Logout</span>}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="w-full h-9 rounded-lg hidden lg:flex items-center justify-center"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen?.(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-y-0 left-0 w-[280px] bg-white dark:bg-slate-900 z-[70] lg:hidden flex flex-col border-r border-slate-200 dark:border-slate-800 shadow-2xl"
      >
        <SidebarContent />
      </motion.aside>

      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 70 : 220 }}
        className={cn(
          "glass-sidebar h-screen sticky top-0 hidden lg:flex flex-col transition-all duration-300 ease-in-out z-50",
          isCollapsed ? "items-center" : "items-stretch"
        )}
      >
        <SidebarContent />
      </motion.aside>
    </>
  );
}
