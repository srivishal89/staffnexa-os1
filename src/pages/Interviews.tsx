import { Calendar as CalendarIcon, Clock, Video, MapPin, MoreVertical, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "../lib/utils";

const interviews = [
  { id: "1", candidate: "Alex Johnson", role: "Frontend Engineer", time: "10:00 AM", type: "Video Call", status: "Upcoming", interviewer: "Sarah Jenkins" },
  { id: "2", candidate: "Sarah Williams", role: "Product Designer", time: "11:30 AM", type: "On-site", status: "Upcoming", interviewer: "John Doe" },
  { id: "3", candidate: "Michael Chen", role: "Backend Developer", time: "02:00 PM", type: "Video Call", status: "Completed", interviewer: "Sarah Jenkins" },
  { id: "4", candidate: "Emily Davis", role: "UX Researcher", time: "04:30 PM", type: "Video Call", status: "Cancelled", interviewer: "Mark Wilson" },
];

export function Interviews() {
  return (
    <div className="flex-1 p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Interviews</h2>
          <p className="text-muted-foreground">Keep track of your upcoming and past interview schedules.</p>
        </div>
        <Button className="gap-2 rounded-xl h-11 px-6 shadow-lg shadow-primary/20">
          <CalendarIcon className="h-4 w-4" />
          Schedule Interview
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar View Placeholder */}
        <Card className="lg:col-span-2 glass-card border-none">
          <CardHeader className="flex flex-row items-center justify-between border-b border-white/[0.05] pb-6">
            <CardTitle className="text-xl">April 2026</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="rounded-lg h-9 w-9"><ChevronLeft className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon" className="rounded-lg h-9 w-9"><ChevronRight className="h-4 w-4" /></Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-7 gap-px bg-slate-200 dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="bg-slate-50 dark:bg-slate-900 p-4 text-center text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  {day}
                </div>
              ))}
              {Array.from({ length: 35 }).map((_, i) => {
                const day = i - 2; // Offset to start on Tuesday
                const isToday = day === 14;
                const isCurrentMonth = day > 0 && day <= 30;
                return (
                  <div key={i} className={cn(
                    "bg-white dark:bg-slate-950 min-h-[100px] p-2 transition-colors hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer",
                    !isCurrentMonth && "opacity-30"
                  )}>
                    <div className={cn(
                      "w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium",
                      isToday && "bg-primary text-white"
                    )}>
                      {isCurrentMonth ? day : ""}
                    </div>
                    {day === 14 && (
                      <div className="mt-2 space-y-1">
                        <div className="text-[10px] bg-blue-500/10 text-blue-500 p-1 rounded border border-blue-500/20 truncate">10:00 AM - Alex J.</div>
                        <div className="text-[10px] bg-purple-500/10 text-purple-500 p-1 rounded border border-purple-500/20 truncate">11:30 AM - Sarah W.</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Today's Schedule */}
        <div className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="text-lg">Today's Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {interviews.map((interview) => (
                <div key={interview.id} className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-800 pb-6 last:pb-0">
                  <div className={cn(
                    "absolute -left-[9px] top-0 w-4 h-4 rounded-full border-4 border-white dark:border-slate-950",
                    interview.status === "Upcoming" ? "bg-primary" : interview.status === "Completed" ? "bg-green-500" : "bg-red-500"
                  )} />
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {interview.time}
                      </span>
                      <Badge variant="secondary" className={cn(
                        "text-[10px] h-5",
                        interview.status === "Upcoming" ? "bg-primary/10 text-primary" : interview.status === "Completed" ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                      )}>
                        {interview.status}
                      </Badge>
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{interview.candidate}</h4>
                    <p className="text-xs text-muted-foreground">{interview.role}</p>
                    <div className="flex items-center gap-4 pt-2">
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        {interview.type === "Video Call" ? <Video className="h-3 w-3" /> : <MapPin className="h-3 w-3" />}
                        {interview.type}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        <Avatar className="h-4 w-4">
                          <AvatarFallback className="text-[8px] bg-slate-200">SJ</AvatarFallback>
                        </Avatar>
                        {interview.interviewer}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
