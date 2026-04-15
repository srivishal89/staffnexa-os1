import { 
  User, 
  Bell, 
  Shield, 
  Globe, 
  Mail, 
  CreditCard,
  Check,
  Lock,
  ShieldAlert
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "../components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "motion/react";
import { UserRole, ROLE_PERMISSIONS } from "../types";
import { cn } from "../lib/utils";

interface SettingsProps {
  userRole: UserRole;
}

export function Settings({ userRole }: SettingsProps) {
  const isAdmin = userRole === 'admin';

  return (
    <div className="flex-1 p-8 space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Settings</h2>
        <p className="text-muted-foreground">Manage your account settings and preferences.</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-slate-100/50 dark:bg-slate-900/50 p-1 rounded-xl h-12">
          <TabsTrigger value="profile" className="rounded-lg px-6 h-10 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:shadow-sm">
            <User className="h-4 w-4 mr-2" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-lg px-6 h-10 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:shadow-sm">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
          </TabsTrigger>
          {isAdmin && (
            <TabsTrigger value="access" className="rounded-lg px-6 h-10 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:shadow-sm">
              <ShieldAlert className="h-4 w-4 mr-2" />
              Access Control
            </TabsTrigger>
          )}
          <TabsTrigger value="security" className="rounded-lg px-6 h-10 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:shadow-sm">
            <Shield className="h-4 w-4 mr-2" />
            Security
          </TabsTrigger>
          <TabsTrigger value="billing" className="rounded-lg px-6 h-10 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:shadow-sm">
            <CreditCard className="h-4 w-4 mr-2" />
            Billing
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal details and public profile.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative group">
                  <div className="w-24 h-24 rounded-2xl bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <img src="https://picsum.photos/seed/admin/200/200" alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <Button size="icon" variant="secondary" className="absolute -bottom-2 -right-2 rounded-lg shadow-lg">
                    <Globe className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-1">
                  <h4 className="font-semibold">Profile Photo</h4>
                  <p className="text-sm text-muted-foreground">PNG, JPG or GIF. Max size of 2MB.</p>
                  <div className="flex gap-2 mt-2">
                    <Button variant="outline" size="sm" className="rounded-lg">Upload</Button>
                    <Button variant="ghost" size="sm" className="rounded-lg text-destructive">Remove</Button>
                  </div>
                </div>
              </div>

              <Separator className="bg-slate-200/50 dark:border-slate-800/50" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" defaultValue="John" className="rounded-xl bg-slate-50/50 dark:bg-slate-900/50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" defaultValue="Doe" className="rounded-xl bg-slate-50/50 dark:bg-slate-900/50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" defaultValue="john.doe@staffnexa.com" className="rounded-xl bg-slate-50/50 dark:bg-slate-900/50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Input id="role" defaultValue={userRole} className="rounded-xl bg-slate-50/50 dark:bg-slate-900/50 capitalize" disabled />
                </div>
              </div>
            </CardContent>
            <CardFooter className="justify-end gap-3 border-t border-slate-200/50 dark:border-slate-800/50 pt-6">
              <Button variant="ghost" className="rounded-xl">Cancel</Button>
              <Button className="rounded-xl px-8 shadow-lg shadow-primary/20">Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {isAdmin && (
          <TabsContent value="access" className="space-y-6">
            <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle>Role Permissions</CardTitle>
                <CardDescription>Manage what each role can access in the platform.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {(['admin', 'recruiter', 'viewer'] as UserRole[]).map((role) => (
                  <div key={role} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold capitalize text-lg">{role} Role</h4>
                      <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                        {ROLE_PERMISSIONS[role].length} Modules Enabled
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {['dashboard', 'jobs', 'candidates', 'interviews', 'messages', 'analytics', 'settings'].map((module) => {
                        const hasAccess = ROLE_PERMISSIONS[role].includes(module);
                        return (
                          <div 
                            key={module} 
                            className={cn(
                              "flex items-center justify-between p-3 rounded-xl border transition-all",
                              hasAccess 
                                ? "bg-primary/5 border-primary/20 text-primary" 
                                : "bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 opacity-50"
                            )}
                          >
                            <span className="text-xs font-semibold capitalize">{module}</span>
                            <Switch checked={hasAccess} disabled />
                          </div>
                        );
                      })}
                    </div>
                    <Separator className="bg-slate-200/50 dark:border-slate-800/50" />
                  </div>
                ))}
              </CardContent>
              <CardFooter className="bg-primary/5 p-6 rounded-b-2xl">
                <div className="flex items-start gap-3">
                  <Lock className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-primary">Admin Override</p>
                    <p className="text-xs text-muted-foreground">
                      As an administrator, you can modify these permissions globally. 
                      Changes will take effect for all users in that role immediately.
                    </p>
                  </div>
                </div>
              </CardFooter>
            </Card>
          </TabsContent>
        )}

        <TabsContent value="notifications">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Choose how you want to be notified about activity.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { title: "Email Notifications", desc: "Receive emails about new candidates and job updates.", icon: Mail },
                { title: "Push Notifications", desc: "Get real-time alerts on your browser or mobile device.", icon: Bell },
                { title: "Weekly Reports", desc: "A summary of your recruitment performance every Monday.", icon: Globe },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex gap-4">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary h-fit">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
