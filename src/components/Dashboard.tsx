import { 
  Users, 
  Briefcase, 
  Calendar, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreHorizontal,
  Search,
  Bell,
  Plus
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { motion } from "motion/react";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";
import { useState } from "react";

const chartData = [
  { name: 'Mon', applications: 40, interviews: 24 },
  { name: 'Tue', applications: 30, interviews: 13 },
  { name: 'Wed', applications: 20, interviews: 98 },
  { name: 'Thu', applications: 27, interviews: 39 },
  { name: 'Fri', applications: 18, interviews: 48 },
  { name: 'Sat', applications: 23, interviews: 38 },
  { name: 'Sun', applications: 34, interviews: 43 },
];

const candidateData = [
  { name: 'Alex Johnson', role: 'Frontend Engineer', status: 'Interviewing', time: '2h ago', avatar: 'AJ' },
  { name: 'Sarah Williams', role: 'Product Designer', status: 'Offered', time: '5h ago', avatar: 'SW' },
  { name: 'Michael Chen', role: 'Backend Developer', status: 'Screening', time: 'Yesterday', avatar: 'MC' },
  { name: 'Emily Davis', role: 'UX Researcher', status: 'Rejected', time: '2 days ago', avatar: 'ED' },
];

export function Dashboard({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const [aiScreeningEnabled, setAiScreeningEnabled] = useState(true);

  const stats = [
    { id: "candidates", title: "Total Candidates", value: "1,284", icon: Users, trend: "+12%", color: "text-blue-500", bg: "bg-blue-500/10" },
    { id: "jobs", title: "Active Jobs", value: "42", icon: Briefcase, trend: "+3", color: "text-purple-500", bg: "bg-purple-500/10" },
    { id: "interviews", title: "Interviews", value: "156", icon: Calendar, trend: "+8%", color: "text-orange-500", bg: "bg-orange-500/10" },
    { id: "analytics", title: "Hire Rate", value: "64%", icon: TrendingUp, trend: "+2.4%", color: "text-green-500", bg: "bg-green-500/10" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Dashboard</h2>
          <p className="text-xs text-muted-foreground font-medium">Welcome back to Staffnexa. Here's what's happening today.</p>
        </div>
        <Button 
          className="gap-2 rounded-xl h-10 px-5 shadow-lg shadow-primary/20 text-xs font-bold w-full sm:w-auto"
          onClick={() => window.open('https://staffnexa.com/careers', '_blank')}
        >
          <Plus className="h-4 w-4" />
          Post a Job
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setActiveTab(stat.id)}
            className="cursor-pointer"
          >
            <Card className="glass-card border-none overflow-hidden group hover:scale-[1.01] transition-transform">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className={cn("p-2.5 rounded-xl", stat.bg)}>
                    <stat.icon className={cn("h-5 w-5", stat.color)} />
                  </div>
                  <Badge variant="secondary" className="bg-green-500/10 text-green-600 hover:bg-green-500/20 border-none text-[10px] font-bold">
                    {stat.trend}
                  </Badge>
                </div>
                <div className="mt-3">
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{stat.title}</p>
                  <h3 className="text-xl font-black mt-0.5">{stat.value}</h3>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.6fr_1fr] gap-6">
        <Card className="glass-card border-none">
          <CardHeader className="flex flex-row items-center justify-between p-4 md:p-6">
            <div>
              <CardTitle className="text-sm font-black uppercase tracking-widest">Application Trends</CardTitle>
              <CardDescription className="text-xs">Number of applications vs interviews this week</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="rounded-lg h-7 text-[10px] font-bold">Weekly</Button>
          </CardHeader>
          <CardContent className="h-[250px] md:h-[300px] w-full p-2 md:p-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorApp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" opacity={0.05} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: 'var(--muted-foreground)'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: 'var(--muted-foreground)'}} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 17, 26, 0.8)', 
                    backdropFilter: 'blur(10px)',
                    borderRadius: '12px', 
                    border: '1px solid rgba(255, 255, 255, 0.08)', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.5)' 
                  }}
                  itemStyle={{ fontSize: '10px', color: '#fff' }}
                />
                <Area type="monotone" dataKey="applications" stroke="var(--primary)" fillOpacity={1} fill="url(#colorApp)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardHeader className="flex flex-row items-center justify-between p-4 md:p-6">
            <div>
              <CardTitle className="text-sm font-black uppercase tracking-widest">Recent Activity</CardTitle>
              <CardDescription className="text-xs">Latest updates from your team</CardDescription>
            </div>
            <span className="text-primary text-[10px] font-black uppercase tracking-widest cursor-pointer hover:underline">View All</span>
          </CardHeader>
          <CardContent className="p-4 md:p-6">
            <div className="space-y-4">
              {candidateData.map((candidate, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer pb-3 border-b border-white/[0.05] last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                    <div>
                      <p className="text-xs font-bold">
                        <span className="text-foreground">{candidate.name}</span>
                        <span className="text-muted-foreground font-medium"> applied for </span>
                        <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-none text-[9px] h-4 px-1.5 font-bold">
                          {candidate.role}
                        </Badge>
                      </p>
                      <p className="text-[9px] text-muted-foreground mt-0.5 font-medium">{candidate.time} &bull; New York, US</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-white/[0.05]">
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-4">Quick Settings</p>
              <div className="space-y-2">
                {[
                  { id: 'alerts', label: "Real-time alerts", active: true },
                  { id: 'board', label: "Public job board", active: true },
                  { id: 'ai', label: "AI Resume Screening", active: aiScreeningEnabled },
                ].map((setting, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 bg-white/[0.02] rounded-xl border border-white/[0.03]">
                    <span className="text-[11px] font-bold">{setting.label}</span>
                    <div 
                      onClick={() => setting.id === 'ai' && setAiScreeningEnabled(!aiScreeningEnabled)}
                      className={cn(
                        "w-7 h-3.5 rounded-full relative transition-colors cursor-pointer",
                        setting.active ? "bg-primary" : "bg-slate-700 opacity-50"
                      )}
                    >
                      <div className={cn(
                        "absolute top-0.5 w-2.5 h-2.5 bg-white rounded-full transition-all",
                        setting.active ? "right-0.5" : "left-0.5"
                      )} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
