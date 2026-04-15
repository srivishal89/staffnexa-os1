import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, TrendingUp, Users, Briefcase, Clock } from "lucide-react";

const data = [
  { name: 'Jan', hires: 12, applications: 120 },
  { name: 'Feb', hires: 15, applications: 150 },
  { name: 'Mar', hires: 18, applications: 180 },
  { name: 'Apr', hires: 22, applications: 220 },
  { name: 'May', hires: 20, applications: 200 },
  { name: 'Jun', hires: 25, applications: 250 },
];

const sourceData = [
  { name: 'LinkedIn', value: 45 },
  { name: 'Indeed', value: 25 },
  { name: 'Referrals', value: 20 },
  { name: 'Direct', value: 10 },
];

const COLORS = ['#7C83FD', '#10B981', '#F59E0B', '#EC4899'];

export function Analytics() {
  return (
    <div className="flex-1 p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Analytics</h2>
          <p className="text-muted-foreground">Deep dive into your recruitment performance and metrics.</p>
        </div>
        <Button variant="outline" className="gap-2 rounded-xl h-11 px-6">
          <Download className="h-4 w-4" />
          Download Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Time to Hire", value: "18 Days", trend: "-2 days", icon: Clock, color: "text-blue-500", bg: "bg-blue-500/10" },
          { title: "Cost per Hire", value: "$2,450", trend: "-$120", icon: TrendingUp, color: "text-green-500", bg: "bg-green-500/10" },
          { title: "Retention Rate", value: "94%", trend: "+2%", icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" },
          { title: "Offer Acceptance", value: "82%", trend: "+5%", icon: Briefcase, color: "text-orange-500", bg: "bg-orange-500/10" },
        ].map((stat, i) => (
          <Card key={i} className="glass-card border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={cn("p-3 rounded-2xl", stat.bg)}>
                  <stat.icon className={cn("h-6 w-6", stat.color)} />
                </div>
                <span className="text-xs font-bold text-green-500">{stat.trend}</span>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle>Hiring Growth</CardTitle>
            <CardDescription>Monthly hires vs applications received</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" opacity={0.05} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'var(--muted-foreground)'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'var(--muted-foreground)'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 17, 26, 0.8)', backdropFilter: 'blur(10px)', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.08)' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Bar dataKey="hires" fill="#7C83FD" radius={[4, 4, 0, 0]} />
                <Bar dataKey="applications" fill="#10B981" radius={[4, 4, 0, 0]} opacity={0.3} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle>Candidate Sources</CardTitle>
            <CardDescription>Where your top talent is coming from</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] pt-4 flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 17, 26, 0.8)', backdropFilter: 'blur(10px)', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.08)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-4 pr-8">
              {sourceData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                  <div className="flex-1">
                    <p className="text-xs font-bold">{entry.name}</p>
                    <p className="text-[10px] text-muted-foreground">{entry.value}%</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
