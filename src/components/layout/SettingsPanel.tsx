import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { UserRole } from "../../types";

interface SettingsPanelProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function SettingsPanel({ title, description, children }: SettingsPanelProps) {
  return (
    <Card className="glass-card border-none overflow-hidden">
      <CardHeader className="p-4 sm:p-6 border-b border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/50">
        <CardTitle className="text-lg font-black tracking-tight">{title}</CardTitle>
        <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest mt-1">{description}</p>
      </CardHeader>
      <CardContent className="p-4 sm:p-6">
        {children}
      </CardContent>
    </Card>
  );
}
