import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Search, Calendar, Video, CheckCircle, Clock, AlertCircle, XCircle, Eye, FileText, Save } from "lucide-react";
import { hrRoundsMockData, type HRRound } from "@/data/hrTeamMockData";

const statusConfig: Record<string, { label: string; color: string }> = {
  scheduled: { label: "Scheduled", color: "bg-blue-100 text-blue-800" },
  completed: { label: "Completed", color: "bg-green-100 text-green-800" },
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-800" },
  cancelled: { label: "Cancelled", color: "bg-red-100 text-red-800" },
};

export default function HRTeamHRRounds() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [hrFilter, setHrFilter] = useState("all");
  const [viewRound, setViewRound] = useState<HRRound | null>(null);
  const [notes, setNotes] = useState("");
  const [rating, setRating] = useState([3]);
  const [recommendation, setRecommendation] = useState("hold");

  const filtered = hrRoundsMockData.filter((r) => {
    const matchSearch = r.candidateName.toLowerCase().includes(search.toLowerCase()) || r.role.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || r.status === statusFilter;
    const matchHR = hrFilter === "all" || r.hrOwner === hrFilter;
    return matchSearch && matchStatus && matchHR;
  });

  const stats = {
    total: hrRoundsMockData.length,
    scheduled: hrRoundsMockData.filter((r) => r.status === "scheduled").length,
    completed: hrRoundsMockData.filter((r) => r.status === "completed").length,
    pending: hrRoundsMockData.filter((r) => r.status === "pending").length,
  };

  const handleOpenView = (round: HRRound) => {
    setViewRound(round);
    setNotes(round.notes || "");
    setRating([round.rating || 3]);
    setRecommendation(round.recommendation || "hold");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">HR Round Scheduler</h1>
        <p className="text-muted-foreground">Manage scheduled HR interviews and feedback</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card><CardContent className="p-4 flex items-center gap-3"><Calendar className="h-8 w-8 text-primary" /><div><p className="text-2xl font-bold">{stats.total}</p><p className="text-xs text-muted-foreground">Total Rounds</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3"><Video className="h-8 w-8 text-blue-500" /><div><p className="text-2xl font-bold">{stats.scheduled}</p><p className="text-xs text-muted-foreground">Scheduled</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3"><CheckCircle className="h-8 w-8 text-green-500" /><div><p className="text-2xl font-bold">{stats.completed}</p><p className="text-xs text-muted-foreground">Completed</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3"><Clock className="h-8 w-8 text-yellow-500" /><div><p className="text-2xl font-bold">{stats.pending}</p><p className="text-xs text-muted-foreground">Pending</p></div></CardContent></Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 flex flex-wrap gap-4 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search candidate or role..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px]"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="scheduled">Scheduled</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>
          <Select value={hrFilter} onValueChange={setHrFilter}>
            <SelectTrigger className="w-[180px]"><SelectValue placeholder="HR Owner" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All HR Owners</SelectItem>
              <SelectItem value="Fatima Al-Rashid">Fatima Al-Rashid</SelectItem>
              <SelectItem value="Omar Hassan">Omar Hassan</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Rounds Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Candidate</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Mode</TableHead>
                <TableHead>HR Owner</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{r.candidateName}</TableCell>
                  <TableCell className="text-muted-foreground">{r.role}</TableCell>
                  <TableCell className="text-sm">{r.department}</TableCell>
                  <TableCell className="text-sm">{r.scheduledDate} {r.scheduledTime}</TableCell>
                  <TableCell><Badge variant="outline" className="text-xs capitalize">{r.mode}</Badge></TableCell>
                  <TableCell className="text-sm">{r.hrOwner}</TableCell>
                  <TableCell><Badge className={cn("text-xs", statusConfig[r.status]?.color)}>{statusConfig[r.status]?.label}</Badge></TableCell>
                  <TableCell>{r.rating ? `${r.rating}/5` : "—"}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button size="sm" variant="outline" onClick={() => handleOpenView(r)}>
                        <Eye className="h-3 w-3 mr-1" /> View
                      </Button>
                      {r.status !== "completed" && (
                        <Button size="sm" variant="outline" onClick={() => { toast.success(`${r.candidateName} marked as completed`); }}>
                          <CheckCircle className="h-3 w-3 mr-1" /> Complete
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* View / Edit HR Round Form */}
      <Dialog open={!!viewRound} onOpenChange={() => setViewRound(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>HR Round — {viewRound?.candidateName}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-muted-foreground">Role:</span> {viewRound?.role}</div>
              <div><span className="text-muted-foreground">Date:</span> {viewRound?.scheduledDate}</div>
              <div><span className="text-muted-foreground">Mode:</span> {viewRound?.mode}</div>
              <div><span className="text-muted-foreground">HR Owner:</span> {viewRound?.hrOwner}</div>
            </div>
            <div>
              <Label>Notes</Label>
              <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} placeholder="HR round observations..." />
            </div>
            <div>
              <Label>Rating: {rating[0]}/5</Label>
              <Slider value={rating} onValueChange={setRating} min={1} max={5} step={1} className="mt-2" />
            </div>
            <div>
              <Label>Recommendation</Label>
              <Select value={recommendation} onValueChange={setRecommendation}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="select">✅ Select</SelectItem>
                  <SelectItem value="hold">⏸️ Hold</SelectItem>
                  <SelectItem value="reject">❌ Reject</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewRound(null)}>Cancel</Button>
            <Button onClick={() => { toast.success("HR Round feedback saved"); setViewRound(null); }}>
              <Save className="h-4 w-4 mr-2" /> Save Feedback
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
