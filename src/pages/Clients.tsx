import React, { useState } from "react";
import { Search, Plus, Filter, MoreVertical, Building2, Users, Briefcase, MapPin } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "../lib/utils";

const initialClients = [
  { id: "1", name: "TechFlow Solutions", industry: "Software", location: "San Francisco, CA", activeJobs: 5, contact: "John Doe", status: "Active" },
  { id: "2", name: "Global Logistics", industry: "Transportation", location: "Chicago, IL", activeJobs: 2, contact: "Jane Smith", status: "Active" },
  { id: "3", name: "HealthFirst Inc", industry: "Healthcare", location: "New York, NY", activeJobs: 8, contact: "Mike Johnson", status: "On Hold" },
];

export function Clients() {
  const [clients] = useState(initialClients);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Clients</h2>
          <p className="text-xs text-muted-foreground font-medium">Manage your client relationships and their active requirements.</p>
        </div>
        <Button className="gap-2 rounded-xl h-9 px-4 shadow-lg shadow-primary/20 text-[10px] font-black uppercase tracking-widest">
          <Plus className="h-3.5 w-3.5" />
          Add Client
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
          <Input 
            placeholder="Search clients..." 
            className="pl-9 h-9 rounded-xl bg-white/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-xs" 
          />
        </div>
        <Button variant="outline" className="gap-2 h-9 rounded-xl text-[10px] font-black uppercase tracking-widest">
          <Filter className="h-3.5 w-3.5" />
          Filters
        </Button>
      </div>

      <Card className="glass-card border-none overflow-hidden">
        <CardContent className="p-0 overflow-x-auto custom-scrollbar">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-slate-200/50 dark:border-slate-800/50">
                <TableHead className="pl-4 h-10 text-[10px] font-black uppercase tracking-widest">Client Name</TableHead>
                <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Industry</TableHead>
                <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Location</TableHead>
                <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Active Jobs</TableHead>
                <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Status</TableHead>
                <TableHead className="text-right pr-4 h-10 text-[10px] font-black uppercase tracking-widest">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.id} className="group border-slate-200/50 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-900/50">
                  <TableCell className="pl-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <Building2 className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-bold text-xs">{client.name}</p>
                        <p className="text-[10px] text-muted-foreground font-medium">{client.contact}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs font-medium py-3">{client.industry}</TableCell>
                  <TableCell className="py-3">
                    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-medium">
                      <MapPin className="h-3 w-3" />
                      {client.location}
                    </div>
                  </TableCell>
                  <TableCell className="py-3">
                    <Badge variant="secondary" className="bg-slate-100 dark:bg-slate-800 text-[10px] font-bold px-2 h-5">
                      {client.activeJobs} Jobs
                    </Badge>
                  </TableCell>
                  <TableCell className="py-3">
                    <Badge variant="outline" className={cn(
                      "text-[9px] font-black uppercase tracking-widest h-5 px-1.5",
                      client.status === 'Active' ? "text-green-500 border-green-500/20 bg-green-500/5" : "text-orange-500 border-orange-500/20 bg-orange-500/5"
                    )}>
                      {client.status}
                    </Badge>
                  </TableCell>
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
