import React, { useState } from "react";
import { 
  Search, 
  Filter, 
  MoreVertical, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Sparkles, 
  Loader2, 
  CheckCircle2, 
  AlertCircle,
  Linkedin,
  Globe,
  Plus,
  X,
  ChevronDown,
  Eye,
  EyeOff,
  Layout,
  Briefcase,
  Trash2,
  Upload,
  FileText,
  Edit,
  Trash,
  Check,
  MoreHorizontal
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { GoogleGenAI, Type } from "@google/genai";
import { toast } from "sonner";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

interface Candidate {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  status: string;
  score: number;
  applied: string;
  avatar: string;
  summary: string;
  experience: string;
  skills: string[];
  source: string;
  linkedin?: string;
  portfolio?: string;
  resumeName?: string;
}

const initialCandidates: Candidate[] = [
  { 
    id: "1", 
    name: "Alex Johnson", 
    role: "Frontend Engineer", 
    email: "alex.j@example.com", 
    phone: "+1 (555) 123-4567",
    status: "Interviewing", 
    score: 88, 
    applied: "2h ago", 
    avatar: "AJ", 
    summary: "Strong React background with focus on performance.",
    experience: "5 years",
    skills: ["React", "TypeScript", "Tailwind"],
    source: "LinkedIn",
    linkedin: "linkedin.com/in/alexj"
  },
  { 
    id: "2", 
    name: "Sarah Williams", 
    role: "Product Designer", 
    email: "sarah.w@example.com", 
    phone: "+1 (555) 987-6543",
    status: "Offered", 
    score: 94, 
    applied: "5h ago", 
    avatar: "SW", 
    summary: "Exceptional visual design skills and UX research experience.",
    experience: "7 years",
    skills: ["Figma", "UI/UX", "Prototyping"],
    source: "Referral",
    linkedin: "linkedin.com/in/sarahw"
  },
  { 
    id: "3", 
    name: "Michael Chen", 
    role: "Backend Developer", 
    email: "m.chen@example.com", 
    phone: "+1 (555) 456-7890",
    status: "Screening", 
    score: 76, 
    applied: "Yesterday", 
    avatar: "MC", 
    summary: "Node.js specialist with cloud infrastructure knowledge.",
    experience: "4 years",
    skills: ["Node.js", "PostgreSQL", "AWS"],
    source: "Indeed",
    linkedin: "linkedin.com/in/mchen"
  },
];

const ALL_COLUMNS = [
  { id: 'candidate', label: 'Candidate', alwaysVisible: true },
  { id: 'role', label: 'Applied For' },
  { id: 'status', label: 'Status' },
  { id: 'score', label: 'AI Score' },
  { id: 'experience', label: 'Experience' },
  { id: 'source', label: 'Source' },
  { id: 'applied', label: 'Applied' },
];

export function Candidates({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [candidates, setCandidates] = useState(initialCandidates);
  const [isScreening, setIsScreening] = useState(false);
  const [isAddingCandidate, setIsAddingCandidate] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingCandidateId, setEditingCandidateId] = useState<string | null>(null);
  const [viewingCandidate, setViewingCandidate] = useState<Candidate | null>(null);
  const [isBulkUploadOpen, setIsBulkUploadOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showColumnToggle, setShowColumnToggle] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState(['candidate', 'role', 'status', 'score', 'applied']);
  
  const [newCandidate, setNewCandidate] = useState<Partial<Candidate>>({
    name: "",
    role: "",
    email: "",
    phone: "",
    experience: "",
    source: "LinkedIn",
    skills: [],
    linkedin: "",
    portfolio: "",
    resumeName: ""
  });

  const filteredCandidates = candidates.filter((candidate) => {
    const query = searchQuery.toLowerCase();
    return (
      candidate.name.toLowerCase().includes(query) ||
      candidate.role.toLowerCase().includes(query) ||
      candidate.email.toLowerCase().includes(query)
    );
  });

  const handleAddCandidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCandidate.name || !newCandidate.email || !newCandidate.role) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const candidate: Candidate = {
      id: isEditing ? editingCandidateId! : Date.now().toString(),
      name: newCandidate.name!,
      role: newCandidate.role!,
      email: newCandidate.email!,
      phone: newCandidate.phone || "N/A",
      status: isEditing ? (candidates.find(c => c.id === editingCandidateId)?.status || "New") : "New",
      score: isEditing ? (candidates.find(c => c.id === editingCandidateId)?.score || 0) : 0,
      applied: isEditing ? (candidates.find(c => c.id === editingCandidateId)?.applied || "Just now") : "Just now",
      avatar: newCandidate.name!.split(' ').map(n => n[0]).join(''),
      summary: isEditing ? (candidates.find(c => c.id === editingCandidateId)?.summary || "") : "",
      experience: newCandidate.experience || "N/A",
      skills: newCandidate.skills || [],
      source: newCandidate.source || "Direct",
      linkedin: newCandidate.linkedin,
      portfolio: newCandidate.portfolio,
      resumeName: newCandidate.resumeName
    };

    if (isEditing) {
      setCandidates(candidates.map(c => c.id === editingCandidateId ? candidate : c));
      toast.success("Candidate updated successfully!");
    } else {
      setCandidates([candidate, ...candidates]);
      toast.success("Candidate added successfully!");
    }

    setNewCandidate({
      name: "",
      role: "",
      email: "",
      phone: "",
      experience: "",
      source: "LinkedIn",
      skills: [],
      linkedin: "",
      portfolio: "",
      resumeName: ""
    });
    setIsAddingCandidate(false);
    setIsEditing(false);
    setEditingCandidateId(null);
  };

  const handleDeleteCandidate = (id: string) => {
    setCandidates(candidates.filter(c => c.id !== id));
    setSelectedIds(selectedIds.filter(sid => sid !== id));
    toast.success("Candidate deleted successfully!");
  };

  const handleBulkDelete = () => {
    if (selectedIds.length === 0) return;
    setCandidates(candidates.filter(c => !selectedIds.includes(c.id)));
    setSelectedIds([]);
    toast.success(`${selectedIds.length} candidates deleted successfully!`);
  };

  const handleEditCandidate = (candidate: Candidate) => {
    setNewCandidate({
      name: candidate.name,
      role: candidate.role,
      email: candidate.email,
      phone: candidate.phone,
      experience: candidate.experience,
      source: candidate.source,
      skills: candidate.skills,
      linkedin: candidate.linkedin,
      portfolio: candidate.portfolio,
      resumeName: candidate.resumeName
    });
    setEditingCandidateId(candidate.id);
    setIsEditing(true);
    setIsAddingCandidate(true);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredCandidates.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredCandidates.map(c => c.id));
    }
  };

  const toggleSelectCandidate = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  const toggleColumn = (columnId: string) => {
    if (columnId === 'candidate') return;
    setVisibleColumns(prev => 
      prev.includes(columnId) 
        ? prev.filter(id => id !== columnId) 
        : [...prev, columnId]
    );
  };

  const runAIScreening = async () => {
    setIsScreening(true);
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{
          role: "user",
          parts: [{
            text: `Analyze these candidates for a high-growth SaaS company. 
            Candidates: ${JSON.stringify(candidates.map(c => ({ name: c.name, role: c.role, experience: c.experience, skills: c.skills })))}
            Provide a professional summary for each and update their AI scores (0-100) based on role fit.`
          }]
        }],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                score: { type: Type.NUMBER },
                summary: { type: Type.STRING }
              },
              required: ["name", "score", "summary"]
            }
          }
        }
      });

      const results = JSON.parse(response.text || "[]");
      
      setCandidates(prev => prev.map(c => {
        const result = results.find((r: any) => r.name === c.name);
        if (result) {
          return { ...c, score: result.score, summary: result.summary };
        }
        return c;
      }));

      toast.success("AI Screening completed successfully!", {
        icon: <CheckCircle2 className="h-4 w-4 text-green-500" />
      });
    } catch (error) {
      console.error("AI Screening Error:", error);
      toast.error("Failed to run AI screening. Please try again.", {
        icon: <AlertCircle className="h-4 w-4 text-red-500" />
      });
    } finally {
      setIsScreening(false);
    }
  };

  return (
    <div className="space-y-6 relative min-h-screen">
      {/* Full ATS Candidate Form Modal */}
      {isAddingCandidate && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-2 sm:p-4 overflow-y-auto py-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="p-4 sm:p-6 border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50 shrink-0">
              <div>
                <h3 className="text-lg sm:text-xl font-black tracking-tight">{isEditing ? "Edit Candidate" : "Add New Candidate"}</h3>
                <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5 font-medium">
                  {isEditing ? "Update candidate information for ATS tracking." : "Enter complete candidate details for ATS tracking."}
                </p>
              </div>
              <Button variant="ghost" size="icon" className="rounded-full h-8 w-8" onClick={() => { setIsAddingCandidate(false); setIsEditing(false); }}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <form onSubmit={handleAddCandidate} className="p-4 sm:p-6 space-y-6 overflow-y-auto custom-scrollbar flex-1">
              {/* Basic Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest">
                  <User className="h-3.5 w-3.5" />
                  Basic Information
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Full Name *</label>
                    <Input 
                      placeholder="e.g. John Smith" 
                      value={newCandidate.name}
                      onChange={(e) => setNewCandidate({ ...newCandidate, name: e.target.value })}
                      className="rounded-xl h-10 bg-slate-50/50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 text-sm"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Email Address *</label>
                    <Input 
                      type="email"
                      placeholder="e.g. john@example.com" 
                      value={newCandidate.email}
                      onChange={(e) => setNewCandidate({ ...newCandidate, email: e.target.value })}
                      className="rounded-xl h-10 bg-slate-50/50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 text-sm"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Phone Number</label>
                    <Input 
                      placeholder="+1 (555) 000-0000" 
                      value={newCandidate.phone}
                      onChange={(e) => setNewCandidate({ ...newCandidate, phone: e.target.value })}
                      className="rounded-xl h-10 bg-slate-50/50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Source</label>
                    <select 
                      className="w-full h-10 rounded-xl bg-slate-50/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                      value={newCandidate.source}
                      onChange={(e) => setNewCandidate({ ...newCandidate, source: e.target.value })}
                    >
                      <option value="LinkedIn">LinkedIn</option>
                      <option value="Indeed">Indeed</option>
                      <option value="Referral">Referral</option>
                      <option value="Direct">Direct Application</option>
                      <option value="Recruiter">Recruiter</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Professional Details */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest">
                  <Briefcase className="h-3.5 w-3.5" />
                  Professional Details
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Role Applied For *</label>
                    <Input 
                      placeholder="e.g. Senior Frontend Engineer" 
                      value={newCandidate.role}
                      onChange={(e) => setNewCandidate({ ...newCandidate, role: e.target.value })}
                      className="rounded-xl h-10 bg-slate-50/50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 text-sm"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Years of Experience</label>
                    <Input 
                      placeholder="e.g. 5 years" 
                      value={newCandidate.experience}
                      onChange={(e) => setNewCandidate({ ...newCandidate, experience: e.target.value })}
                      className="rounded-xl h-10 bg-slate-50/50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Skills (comma separated)</label>
                  <Input 
                    placeholder="React, TypeScript, Node.js" 
                    onChange={(e) => setNewCandidate({ ...newCandidate, skills: e.target.value.split(',').map(s => s.trim()) })}
                    className="rounded-xl h-10 bg-slate-50/50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 text-sm"
                  />
                </div>
              </div>

              {/* Links */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest">
                  <Globe className="h-3.5 w-3.5" />
                  Online Presence
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-muted-foreground uppercase flex items-center gap-1.5 tracking-wider">
                      <Linkedin className="h-3 w-3" /> LinkedIn URL
                    </label>
                    <Input 
                      placeholder="linkedin.com/in/username" 
                      value={newCandidate.linkedin}
                      onChange={(e) => setNewCandidate({ ...newCandidate, linkedin: e.target.value })}
                      className="rounded-xl h-10 bg-slate-50/50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-muted-foreground uppercase flex items-center gap-1.5 tracking-wider">
                      <Globe className="h-3 w-3" /> Portfolio/Website
                    </label>
                    <Input 
                      placeholder="portfolio.com" 
                      value={newCandidate.portfolio}
                      onChange={(e) => setNewCandidate({ ...newCandidate, portfolio: e.target.value })}
                      className="rounded-xl h-10 bg-slate-50/50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Resume Attachment */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest">
                  <FileText className="h-3.5 w-3.5" />
                  Documents
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Attach Resume</label>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 relative">
                      <Input 
                        type="file" 
                        className="hidden" 
                        id="resume-upload" 
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setNewCandidate({ ...newCandidate, resumeName: file.name });
                        }}
                      />
                      <label 
                        htmlFor="resume-upload"
                        className="flex items-center justify-center gap-2 w-full h-10 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer text-xs font-bold text-muted-foreground"
                      >
                        <Upload className="h-4 w-4" />
                        {newCandidate.resumeName || "Upload PDF or Word Document"}
                      </label>
                    </div>
                    {newCandidate.resumeName && (
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="icon" 
                        className="h-10 w-10 rounded-xl text-destructive"
                        onClick={() => setNewCandidate({ ...newCandidate, resumeName: "" })}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </form>

            <div className="p-4 sm:p-6 border-t border-slate-200/50 dark:border-slate-800/50 flex flex-col sm:flex-row gap-3 bg-slate-50/50 dark:bg-slate-800/50 shrink-0">
              <Button type="button" variant="outline" className="flex-1 rounded-xl h-10 font-bold text-xs" onClick={() => { setIsAddingCandidate(false); setIsEditing(false); }}>Cancel</Button>
              <Button type="submit" onClick={handleAddCandidate} className="flex-1 rounded-xl h-10 font-bold text-xs shadow-lg shadow-primary/20">{isEditing ? "Save Changes" : "Create Profile"}</Button>
            </div>
          </motion.div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Candidates</h2>
          <p className="text-xs text-muted-foreground font-medium">Review and manage your talent pool across all positions.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button 
            onClick={runAIScreening} 
            disabled={isScreening}
            className="gap-2 rounded-xl h-9 px-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg shadow-indigo-200 dark:shadow-none text-[10px] font-black uppercase tracking-widest flex-1 sm:flex-none"
          >
            {isScreening ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Screening...
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5" />
                AI Screening
              </>
            )}
          </Button>
          <Button 
            variant="outline" 
            className="rounded-xl h-9 px-4 gap-2 border-indigo-500/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/10 text-[10px] font-black uppercase tracking-widest flex-1 sm:flex-none"
            onClick={() => setActiveTab('ai-assistant')}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Deep Analysis
          </Button>
          <Button 
            className="gap-2 rounded-xl h-9 px-4 shadow-lg shadow-primary/20 text-[10px] font-black uppercase tracking-widest flex-1 sm:flex-none"
            onClick={() => setIsAddingCandidate(true)}
          >
            <Plus className="h-3.5 w-3.5" />
            Add Candidate
          </Button>

          {/* Bulk Operations Menu */}
          <div className="relative group">
            <Button 
              variant="outline"
              className="rounded-xl h-9 px-3 border-slate-200 dark:border-slate-800 text-muted-foreground hover:text-foreground"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200/50 dark:border-slate-800/50 p-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-2 px-2">Bulk Actions</p>
              <button 
                onClick={() => setIsBulkUploadOpen(true)}
                className="flex items-center gap-2 w-full p-2 rounded-xl text-[11px] font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
              >
                <Upload className="h-3.5 w-3.5 text-blue-500" />
                Bulk Upload (Excel)
              </button>
              <button 
                onClick={handleBulkDelete}
                disabled={selectedIds.length === 0}
                className={cn(
                  "flex items-center gap-2 w-full p-2 rounded-xl text-[11px] font-bold transition-all",
                  selectedIds.length > 0 ? "text-destructive hover:bg-destructive/5" : "text-muted-foreground opacity-50 cursor-not-allowed"
                )}
              >
                <Trash2 className="h-3.5 w-3.5" />
                Bulk Delete ({selectedIds.length})
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <Input 
              placeholder="Search candidates..." 
              className="pl-9 h-9 rounded-xl bg-white/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-xs" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" className="gap-2 h-9 rounded-xl text-[10px] font-black uppercase tracking-widest">
            <Filter className="h-3.5 w-3.5" />
            Filters
          </Button>
        </div>

        <div className="relative">
          <Button 
            variant="outline" 
            className="gap-2 h-9 rounded-xl text-[10px] font-black uppercase tracking-widest w-full sm:w-auto"
            onClick={() => setShowColumnToggle(!showColumnToggle)}
          >
            <Layout className="h-3.5 w-3.5" />
            Columns
            <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", showColumnToggle && "rotate-180")} />
          </Button>
          
          {showColumnToggle && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200/50 dark:border-slate-800/50 p-3 z-50">
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-3 px-2">Display Columns</p>
              <div className="space-y-0.5">
                {ALL_COLUMNS.map(col => (
                  <div 
                    key={col.id}
                    onClick={() => toggleColumn(col.id)}
                    className={cn(
                      "flex items-center justify-between p-2 rounded-xl cursor-pointer transition-all",
                      visibleColumns.includes(col.id) ? "bg-primary/5 text-primary" : "hover:bg-slate-50 dark:hover:bg-slate-800 text-muted-foreground",
                      col.alwaysVisible && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    <span className="text-[11px] font-bold">{col.label}</span>
                    {visibleColumns.includes(col.id) ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Card className="glass-card border-none overflow-hidden">
        <CardContent className="p-0 overflow-x-auto custom-scrollbar">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-slate-200/50 dark:border-slate-800/50">
                <TableHead className="w-10 pl-4 h-10">
                  <div 
                    onClick={toggleSelectAll}
                    className={cn(
                      "w-4 h-4 rounded border flex items-center justify-center cursor-pointer transition-all",
                      selectedIds.length === filteredCandidates.length && filteredCandidates.length > 0
                        ? "bg-primary border-primary text-white" 
                        : "border-slate-300 dark:border-slate-700 hover:border-primary"
                    )}
                  >
                    {selectedIds.length === filteredCandidates.length && filteredCandidates.length > 0 && <Check className="h-3 w-3" />}
                  </div>
                </TableHead>
                {visibleColumns.includes('candidate') && <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Candidate</TableHead>}
                {visibleColumns.includes('role') && <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Applied For</TableHead>}
                {visibleColumns.includes('status') && <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Status</TableHead>}
                {visibleColumns.includes('score') && <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">AI Score</TableHead>}
                {visibleColumns.includes('experience') && <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Experience</TableHead>}
                {visibleColumns.includes('source') && <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Source</TableHead>}
                {visibleColumns.includes('applied') && <TableHead className="h-10 text-[10px] font-black uppercase tracking-widest">Applied</TableHead>}
                <TableHead className="text-right pr-4 h-10 text-[10px] font-black uppercase tracking-widest">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCandidates.length > 0 ? (
                filteredCandidates.map((candidate) => (
                  <TableRow key={candidate.id} className="group border-slate-200/50 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-900/50">
                    <TableCell className="w-10 pl-4 py-3">
                      <div 
                        onClick={() => toggleSelectCandidate(candidate.id)}
                        className={cn(
                          "w-4 h-4 rounded border flex items-center justify-center cursor-pointer transition-all",
                          selectedIds.includes(candidate.id)
                            ? "bg-primary border-primary text-white" 
                            : "border-slate-300 dark:border-slate-700 hover:border-primary"
                        )}
                      >
                        {selectedIds.includes(candidate.id) && <Check className="h-3 w-3" />}
                      </div>
                    </TableCell>
                    {visibleColumns.includes('candidate') && (
                      <TableCell className="py-3">
                        <div className="flex items-center gap-2.5">
                          <Avatar 
                            className="h-8 w-8 border-2 border-transparent group-hover:border-primary/20 transition-all shrink-0 cursor-pointer"
                            onClick={() => setViewingCandidate(candidate)}
                          >
                            <AvatarFallback className="bg-primary/10 text-primary font-bold text-[10px]">{candidate.avatar}</AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <p 
                              className="font-bold text-xs truncate cursor-pointer hover:text-primary transition-colors"
                              onClick={() => setViewingCandidate(candidate)}
                            >
                              {candidate.name}
                            </p>
                            <p className="text-[10px] text-muted-foreground truncate font-medium">{candidate.email}</p>
                            {candidate.summary && (
                              <p className="text-[9px] text-indigo-500 font-black uppercase tracking-tighter mt-0.5 line-clamp-1 max-w-[150px]">
                                AI: {candidate.summary}
                              </p>
                            )}
                          </div>
                        </div>
                      </TableCell>
                    )}
                    {visibleColumns.includes('role') && <TableCell className="font-bold text-xs py-3">{candidate.role}</TableCell>}
                    {visibleColumns.includes('status') && (
                      <TableCell className="py-3">
                        <Badge variant="outline" className={cn(
                          "text-[9px] font-black uppercase tracking-widest h-5 px-1.5",
                          candidate.status === 'Interviewing' && "text-blue-500 border-blue-500/20 bg-blue-500/5",
                          candidate.status === 'Offered' && "text-green-500 border-green-500/20 bg-green-500/5",
                          candidate.status === 'Screening' && "text-purple-500 border-purple-500/20 bg-purple-500/5",
                          candidate.status === 'Rejected' && "text-red-500 border-red-500/20 bg-red-500/5",
                          candidate.status === 'New' && "text-slate-500 border-slate-500/20 bg-slate-500/5",
                        )}>
                          {candidate.status}
                        </Badge>
                      </TableCell>
                    )}
                    {visibleColumns.includes('score') && (
                      <TableCell className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shrink-0">
                            <div 
                              className={cn(
                                "h-full rounded-full transition-all duration-1000",
                                candidate.score > 80 ? "bg-green-500" : candidate.score > 60 ? "bg-orange-500" : "bg-red-500"
                              )} 
                              style={{ width: `${candidate.score}%` }} 
                            />
                          </div>
                          <span className="text-[10px] font-black">{candidate.score}%</span>
                        </div>
                      </TableCell>
                    )}
                    {visibleColumns.includes('experience') && <TableCell className="text-[11px] font-medium py-3">{candidate.experience}</TableCell>}
                    {visibleColumns.includes('source') && (
                      <TableCell className="py-3">
                        <Badge variant="secondary" className="bg-slate-100 dark:bg-slate-800 text-[9px] font-black uppercase tracking-widest border-none h-5">
                          {candidate.source}
                        </Badge>
                      </TableCell>
                    )}
                    {visibleColumns.includes('applied') && <TableCell className="text-muted-foreground text-[11px] font-medium py-3">{candidate.applied}</TableCell>}
                    <TableCell className="text-right pr-4 py-3">
                      <div className="relative group/actions inline-block">
                        <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                          <MoreVertical className="h-3.5 w-3.5" />
                        </Button>
                        <div className="absolute right-0 mt-1 w-32 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200/50 dark:border-slate-800/50 p-1 z-50 opacity-0 invisible group-hover/actions:opacity-100 group-hover/actions:visible transition-all">
                          <button 
                            onClick={() => handleEditCandidate(candidate)}
                            className="flex items-center gap-2 w-full p-2 rounded-lg text-[10px] font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                          >
                            <Edit className="h-3 w-3 text-blue-500" />
                            Edit
                          </button>
                          <button 
                            onClick={() => handleDeleteCandidate(candidate.id)}
                            className="flex items-center gap-2 w-full p-2 rounded-lg text-[10px] font-bold text-destructive hover:bg-destructive/5 transition-all"
                          >
                            <Trash className="h-3 w-3" />
                            Delete
                          </button>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={visibleColumns.length + 2} className="h-32 text-center text-muted-foreground text-xs font-medium">
                    No candidates found matching "{searchQuery}"
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Candidate Details Modal */}
      {viewingCandidate && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden"
          >
            <div className="p-6 border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold text-lg">{viewingCandidate.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-black tracking-tight">{viewingCandidate.name}</h3>
                  <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest h-5 px-1.5 mt-1 border-primary/20 text-primary">
                    {viewingCandidate.status}
                  </Badge>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="rounded-full h-8 w-8" onClick={() => setViewingCandidate(null)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Email</p>
                  <p className="text-sm font-medium">{viewingCandidate.email}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Phone</p>
                  <p className="text-sm font-medium">{viewingCandidate.phone}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Role</p>
                  <p className="text-sm font-medium">{viewingCandidate.role}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Experience</p>
                  <p className="text-sm font-medium">{viewingCandidate.experience}</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Skills</p>
                <div className="flex flex-wrap gap-1.5">
                  {viewingCandidate.skills.map(skill => (
                    <Badge key={skill} variant="secondary" className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 border-none">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {viewingCandidate.summary && (
                <div className="space-y-2 p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-500/5 border border-indigo-100 dark:border-indigo-500/10">
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-black text-[10px] uppercase tracking-widest">
                    <Sparkles className="h-3.5 w-3.5" />
                    AI Analysis Summary
                  </div>
                  <p className="text-xs leading-relaxed font-medium">{viewingCandidate.summary}</p>
                </div>
              )}

              {viewingCandidate.resumeName && (
                <div className="space-y-2">
                  <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Documents</p>
                  <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                    <FileText className="h-5 w-5 text-primary" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold truncate">{viewingCandidate.resumeName}</p>
                      <p className="text-[9px] text-muted-foreground font-medium uppercase">Resume File</p>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 text-[10px] font-black uppercase tracking-widest text-primary">View</Button>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-800/50 flex gap-3">
              <Button 
                className="flex-1 rounded-xl h-11 font-bold text-xs shadow-lg shadow-primary/20"
                onClick={() => {
                  handleEditCandidate(viewingCandidate);
                  setViewingCandidate(null);
                }}
              >
                Edit Profile
              </Button>
              <Button 
                variant="outline" 
                className="flex-1 rounded-xl h-11 font-bold text-xs text-destructive hover:bg-destructive/5"
                onClick={() => {
                  handleDeleteCandidate(viewingCandidate.id);
                  setViewingCandidate(null);
                }}
              >
                Delete Candidate
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Bulk Upload Modal (Simulated) */}
      {isBulkUploadOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden"
          >
            <div className="p-6 border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
              <div>
                <h3 className="text-xl font-black tracking-tight">Bulk Upload Candidates</h3>
                <p className="text-xs text-muted-foreground mt-0.5 font-medium">Import multiple candidates from an Excel or CSV file.</p>
              </div>
              <Button variant="ghost" size="icon" className="rounded-full h-8 w-8" onClick={() => setIsBulkUploadOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="p-8 space-y-8">
              <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl bg-slate-50/50 dark:bg-slate-950/50 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="h-8 w-8" />
                </div>
                <h4 className="text-sm font-bold mb-1">Drop your Excel file here</h4>
                <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">or click to browse files</p>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1">Column Mapping Preview</p>
                <div className="space-y-2">
                  {[
                    { excel: "Full Name", system: "Name" },
                    { excel: "Email ID", system: "Email" },
                    { excel: "Contact", system: "Phone" },
                    { excel: "Job Title", system: "Role" },
                  ].map((map, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest h-5 px-1.5 border-blue-500/20 text-blue-500">Excel</Badge>
                        <span className="text-xs font-bold">{map.excel}</span>
                      </div>
                      <ChevronDown className="h-3 w-3 text-muted-foreground mx-4" />
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold">{map.system}</span>
                        <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest h-5 px-1.5 border-green-500/20 text-green-500">System</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-800/50 flex gap-3">
              <Button variant="outline" className="flex-1 rounded-xl h-11 font-bold text-xs" onClick={() => setIsBulkUploadOpen(false)}>Cancel</Button>
              <Button 
                className="flex-1 rounded-xl h-11 font-bold text-xs shadow-lg shadow-primary/20"
                onClick={() => {
                  toast.success("Bulk upload mapping confirmed. Importing candidates...");
                  setIsBulkUploadOpen(false);
                }}
              >
                Confirm & Import
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
