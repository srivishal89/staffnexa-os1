import { Plus, Search, Filter, MoreVertical, Briefcase } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "../lib/utils";

const jobs = [
  { id: "1", title: "Senior Frontend Engineer", department: "Engineering", type: "Full-time", status: "Active", applicants: 24, posted: "2 days ago" },
  { id: "2", title: "Product Designer", department: "Design", type: "Full-time", status: "Active", applicants: 18, posted: "5 days ago" },
  { id: "3", title: "Backend Developer", department: "Engineering", type: "Contract", status: "Closed", applicants: 42, posted: "2 weeks ago" },
  { id: "4", title: "Marketing Lead", department: "Marketing", type: "Full-time", status: "Draft", applicants: 0, posted: "Just now" },
];

export function Requirements({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Requirements</h2>
          <p className="text-xs text-muted-foreground font-medium">Manage your open positions and recruitment pipelines.</p>
        </div>
        <Button 
          className="gap-2 rounded-xl h-9 px-4 shadow-lg shadow-primary/20 text-[10px] font-black uppercase tracking-widest w-full sm:w-auto"
          onClick={() => window.open('https://staffnexa.com/careers', '_blank')}
        >
          <Plus className="h-3.5 w-3.5" />
          Create New Job
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Search jobs..." className="pl-9 h-9 rounded-xl bg-white/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-xs" />
        </div>
        <Button variant="outline" className="gap-2 h-9 rounded-xl text-[10px] font-black uppercase tracking-widest w-full sm:w-auto">
          <Filter className="h-3.5 w-3.5" />
          Filters
        </Button>
      </div>

      <Card className="glass-card border-none overflow-hidden">
        <CardContent className="p-0 overflow-x-auto custom-scrollbar">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-slate-200/50 dark:border-slate-800/50">
                <TableHead className="pl-4 h-10 text-[10px] font-black uppercase tracking-widest">Job Title</TableHead>
                <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Department</TableHead>
                <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Type</TableHead>
                <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Status</TableHead>
                <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Applicants</TableHead>
                <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Posted</TableHead>
                <TableHead className="text-right pr-4 h-10 text-[10px] font-black uppercase tracking-widest">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs.map((job) => (
                <TableRow key={job.id} className="group border-slate-200/50 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-900/50">
                  <TableCell className="pl-4 font-bold text-xs py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-primary/10 text-primary shrink-0">
                        <Briefcase className="h-3.5 w-3.5" />
                      </div>
                      <span className="truncate max-w-[150px] sm:max-w-none">{job.title}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-[11px] font-medium py-3">{job.department}</TableCell>
                  <TableCell className="text-[11px] font-medium py-3">{job.type}</TableCell>
                  <TableCell className="py-3">
                    <Badge variant="outline" className={cn(
                      "text-[9px] font-black uppercase tracking-widest h-5 px-1.5",
                      job.status === "Active" ? "text-green-500 border-green-500/20 bg-green-500/5" :
                      job.status === "Closed" ? "text-red-500 border-red-500/20 bg-red-500/5" :
                      "text-slate-500 border-slate-500/20 bg-slate-500/5"
                    )}>
                      {job.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-[11px] font-bold py-3">{job.applicants}</TableCell>
                  <TableCell className="text-muted-foreground text-[11px] font-medium py-3">{job.posted}</TableCell>
                  <TableCell className="text-right pr-4 py-3">
                    <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                      <MoreVertical className="h-3.5 w-3.5" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
