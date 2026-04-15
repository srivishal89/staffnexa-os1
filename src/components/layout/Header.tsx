import React from "react";
import { Menu, Sparkles } from "lucide-react";
import { Button } from "../ui/button";
import { useAuth } from "../../context/AuthContext";

interface HeaderProps {
  activeTab: string;
  setIsMobileMenuOpen: (open: boolean) => void;
}

export function Header({ activeTab, setIsMobileMenuOpen }: HeaderProps) {
  const { user } = useAuth();

  if (!user) return null;

  return (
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
  );
}
