import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import {
  Search, FolderOpen, CalendarIcon, FileText, FileCheck,
  Users, TrendingUp, Clock, CheckCircle
} from "lucide-react";
import { hrCasesMockData, stageLabels, stageColors, type HRCase } from "@/data/hrTeamMockData";

export default function HRTeamCases() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("all");
  const [scheduleModal, setScheduleModal] = useState<HRCase | null>(null);
  const [docModal, setDocModal] = useState<HRCase | null>(null);
  const [scheduleDate, setScheduleDate] = useState<Date>();
  const [scheduleMode, setScheduleMode] = useState("in-portal");
  const [scheduleInterviewer, setScheduleInterviewer] = useState("");
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);

  const filtered = hrCasesMockData.filter((c) => {
    const matchSearch =
      c.candidateName.toLowerCase().includes(search.toLowerCase()) ||
      c.role.toLowerCase().includes(search.toLowerCase());
    const matchStage = stageFilter === "all" || c.stage === stageFilter;
    return matchSearch && matchStage;
  });

  const stats = {
    total: hrCasesMockData.length,
    pending: hrCasesMockData.filter((c) => c.stage === "hr_round_pending").length,
    offers: hrCasesMockData.filter((c) => ["offer_draft", "offer_sent"].includes(c.stage)).length,
    docs: hrCasesMockData.filter((c) => ["docs_pending", "docs_verified"].includes(c.stage)).length,
  };

  const handleSchedule = () => {
    if (!scheduleDate || !scheduleInterviewer) {
      toast.error("Please fill all fields");
      return;
    }
    toast.success(`HR Round scheduled for ${scheduleModal?.candidateName} on ${format(scheduleDate, "PPP")}`);
    setScheduleModal(null);
    setScheduleDate(undefined);
    setScheduleInterviewer("");
  };

  const handleRequestDocs = () => {
    if (selectedDocs.length === 0) {
      toast.error("Please select at least one document type");
      return;
    }
    toast.success(`Document request sent to ${docModal?.candidateName} for ${selectedDocs.length} documents`);
    setDocModal(null);
    setSelectedDocs([]);
  };

  const docTypes = ["Passport", "Visa", "Emirates ID", "Education Certificate", "Experience Letter"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">HR Cases</h1>
        <p className="text-muted-foreground">Manage candidates post technical rounds</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Users className="h-8 w-8 text-primary" />
            <div>
              <p className="text-2xl font-bold">{stats.total}</p>
              <p className="text-xs text-muted-foreground">Total Cases</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Clock className="h-8 w-8 text-yellow-500" />
            <div>
              <p className="text-2xl font-bold">{stats.pending}</p>
              <p className="text-xs text-muted-foreground">HR Round Pending</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <TrendingUp className="h-8 w-8 text-purple-500" />
            <div>
              <p className="text-2xl font-bold">{stats.offers}</p>
              <p className="text-xs text-muted-foreground">Offer Stage</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <CheckCircle className="h-8 w-8 text-green-500" />
            <div>
              <p className="text-2xl font-bold">{stats.docs}</p>
              <p className="text-xs text-muted-foreground">Docs Stage</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 flex flex-wrap gap-4 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search candidates or roles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={stageFilter} onValueChange={setStageFilter}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Filter by stage" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Stages</SelectItem>
              {Object.entries(stageLabels).map(([k, v]) => (
                <SelectItem key={k} value={k}>{v}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Cases Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Candidate</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Interviews</TableHead>
                <TableHead>Salary Band</TableHead>
                <TableHead>Assigned HR</TableHead>
                <TableHead>Last Activity</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">{c.candidateName}</TableCell>
                  <TableCell className="text-muted-foreground">{c.role}</TableCell>
                  <TableCell>
                    <Badge className={cn("text-xs", stageColors[c.stage])}>
                      {stageLabels[c.stage]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className={cn(
                      "font-semibold",
                      c.overallScore >= 85 ? "text-green-600" :
                      c.overallScore >= 75 ? "text-yellow-600" : "text-red-600"
                    )}>{c.overallScore}%</span>
                  </TableCell>
                  <TableCell className="text-xs">
                    <span className="text-green-600">R1:{c.interviewOutcomes.r1}</span>{" / "}
                    <span className="text-blue-600">R2:{c.interviewOutcomes.r2}</span>{" / "}
                    <span className="text-purple-600">R3:{c.interviewOutcomes.r3}</span>
                  </TableCell>
                  <TableCell className="text-sm">
                    AED {c.salaryBand.min.toLocaleString()}–{c.salaryBand.max.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-sm">{c.assignedHR}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{c.lastActivity}</TableCell>
                  <TableCell>
                    <div className="flex gap-1 flex-wrap">
                      <Button size="sm" variant="outline" onClick={() => navigate(`/app/hr-team/cases/${c.id}`)}>
                        <FolderOpen className="h-3 w-3 mr-1" /> Open
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setScheduleModal(c)}>
                        <CalendarIcon className="h-3 w-3 mr-1" /> Schedule
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => navigate(`/app/hr-team/cases/${c.id}?tab=offer`)}>
                        <FileText className="h-3 w-3 mr-1" /> Offer
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setDocModal(c)}>
                        <FileCheck className="h-3 w-3 mr-1" /> Docs
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Schedule HR Round Modal */}
      <Dialog open={!!scheduleModal} onOpenChange={() => setScheduleModal(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule HR Round — {scheduleModal?.candidateName}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Date & Time</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={cn("w-full justify-start", !scheduleDate && "text-muted-foreground")}>
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {scheduleDate ? format(scheduleDate, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={scheduleDate} onSelect={setScheduleDate} className="p-3 pointer-events-auto" />
                </PopoverContent>
              </Popover>
            </div>
            <div>
              <Label>Mode</Label>
              <Select value={scheduleMode} onValueChange={setScheduleMode}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="in-portal">In-Portal</SelectItem>
                  <SelectItem value="teams">MS Teams</SelectItem>
                  <SelectItem value="zoom">Zoom</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>HR Interviewer</Label>
              <Select value={scheduleInterviewer} onValueChange={setScheduleInterviewer}>
                <SelectTrigger><SelectValue placeholder="Select interviewer" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="fatima">Fatima Al-Rashid</SelectItem>
                  <SelectItem value="omar">Omar Hassan</SelectItem>
                  <SelectItem value="sara">Sara Ahmed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setScheduleModal(null)}>Cancel</Button>
            <Button onClick={handleSchedule}>Schedule & Send Invite</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Request Documents Modal */}
      <Dialog open={!!docModal} onOpenChange={() => setDocModal(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Documents — {docModal?.candidateName}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            {docTypes.map((doc) => (
              <div key={doc} className="flex items-center space-x-2">
                <Checkbox
                  checked={selectedDocs.includes(doc)}
                  onCheckedChange={(checked) => {
                    setSelectedDocs(checked ? [...selectedDocs, doc] : selectedDocs.filter((d) => d !== doc));
                  }}
                />
                <Label>{doc}</Label>
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDocModal(null)}>Cancel</Button>
            <Button onClick={handleRequestDocs}>Send Request</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
