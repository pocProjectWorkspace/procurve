import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Search, ChevronLeft, ChevronRight, Brain, Play, ClipboardCheck, Eye,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// Generate 100 mock interviews
const roles = ["Senior React Developer", "Product Manager", "DevOps Engineer", "UX Designer", "Backend Engineer", "Data Analyst", "QA Engineer", "Full Stack Developer", "Mobile Developer", "Cloud Architect"];
const rounds = ["Round 1", "Round 2", "Round 3"];
const statuses = ["Scheduled", "Live", "Completed"];
const feedbackStatuses = ["Pending", "Submitted", "N/A"];
const names = ["Ahmed Al-Farsi", "Sara Malik", "John Chen", "Fatima Noor", "Raj Patel", "Maria Santos", "Omar Khalil", "Lina Bashar", "Yusuf Haddad", "Nadia Farouk", "Ali Mansour", "Dina Rashid", "Karim Badr", "Hana Yousef", "Tariq Abbas", "Amira Hassan", "Bilal Kareem", "Layla Saeed", "Faisal Amin", "Reem Nasser"];

const mockInterviews = Array.from({ length: 100 }, (_, i) => {
  const status = statuses[i % 3 === 0 ? 0 : i % 5 === 0 ? 1 : i < 40 ? 0 : 2];
  return {
    id: `int-${i + 1}`,
    time: `${8 + (i % 12)}:${i % 2 === 0 ? "00" : "30"} ${(8 + (i % 12)) < 12 ? "AM" : "PM"}`,
    candidate: names[i % names.length],
    role: roles[i % roles.length],
    round: rounds[i % rounds.length],
    status,
    feedback: status === "Completed" ? (i % 3 === 0 ? "Submitted" : "Pending") : "N/A",
    date: `Feb ${15 + Math.floor(i / 10)}, 2026`,
  };
});

const PAGE_SIZE = 25;

const statusColor: Record<string, string> = {
  Scheduled: "bg-primary/10 text-primary border-primary/30",
  Live: "bg-destructive/10 text-destructive border-destructive/30 animate-pulse",
  Completed: "bg-accent/20 text-accent border-accent/30",
};

const feedbackColor: Record<string, string> = {
  Pending: "bg-gold/20 text-foreground border-gold/30",
  Submitted: "bg-accent/20 text-accent border-accent/30",
  "N/A": "bg-muted text-muted-foreground border-border",
};

export default function PanelInterviews() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [roundFilter, setRoundFilter] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return mockInterviews.filter((i) => {
      if (search && !i.candidate.toLowerCase().includes(search.toLowerCase()) && !i.role.toLowerCase().includes(search.toLowerCase())) return false;
      if (statusFilter !== "all" && i.status !== statusFilter) return false;
      if (roleFilter !== "all" && i.role !== roleFilter) return false;
      if (roundFilter !== "all" && i.round !== roundFilter) return false;
      return true;
    });
  }, [search, statusFilter, roleFilter, roundFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-6 animate-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">All Interviews</h1>
        <p className="text-muted-foreground text-sm">{filtered.length} interviews assigned to you</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search candidate or role..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
          <SelectTrigger className="w-[140px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            {statuses.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={roleFilter} onValueChange={(v) => { setRoleFilter(v); setPage(1); }}>
          <SelectTrigger className="w-[180px]"><SelectValue placeholder="Role" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            {roles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={roundFilter} onValueChange={(v) => { setRoundFilter(v); setPage(1); }}>
          <SelectTrigger className="w-[130px]"><SelectValue placeholder="Round" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Rounds</SelectItem>
            {rounds.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Card className="shadow-card">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="p-4 text-left font-medium">Time</th>
                  <th className="p-4 text-left font-medium">Candidate</th>
                  <th className="p-4 text-left font-medium">Role</th>
                  <th className="p-4 text-left font-medium">Round</th>
                  <th className="p-4 text-left font-medium">Status</th>
                  <th className="p-4 text-left font-medium">Feedback</th>
                  <th className="p-4 text-left font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paged.map((i) => (
                  <tr key={i.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="p-4 text-muted-foreground whitespace-nowrap">{i.time}</td>
                    <td className="p-4 font-medium text-foreground">{i.candidate}</td>
                    <td className="p-4 text-muted-foreground">{i.role}</td>
                    <td className="p-4"><Badge variant="outline" className="text-xs">{i.round}</Badge></td>
                    <td className="p-4"><Badge className={`text-xs ${statusColor[i.status]}`}>{i.status}</Badge></td>
                    <td className="p-4"><Badge className={`text-xs ${feedbackColor[i.feedback]}`}>{i.feedback}</Badge></td>
                    <td className="p-4">
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" onClick={() => navigate(`/app/panel/candidate/${i.id}`)}>
                          <Brain className="h-3 w-3 mr-1" /> Brief
                        </Button>
                        {i.status !== "Completed" && (
                          <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" onClick={() => navigate(`/app/panel/interview/${i.id}`)}>
                            <Play className="h-3 w-3 mr-1" /> Start
                          </Button>
                        )}
                        <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" onClick={() => navigate(`/app/panel/scorecard/${i.id}`)}>
                          <ClipboardCheck className="h-3 w-3 mr-1" /> Score
                        </Button>
                        {i.status === "Live" && (
                          <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" onClick={() => navigate(`/app/panel/monitor`)}>
                            <Eye className="h-3 w-3 mr-1" /> Observe
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
        </p>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" disabled={page === 1} onClick={() => setPage(p => p - 1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
            const p = page <= 3 ? i + 1 : page + i - 2;
            if (p < 1 || p > totalPages) return null;
            return (
              <Button key={p} size="sm" variant={page === p ? "default" : "outline"} onClick={() => setPage(p)} className="w-8">
                {p}
              </Button>
            );
          })}
          <Button size="sm" variant="outline" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
