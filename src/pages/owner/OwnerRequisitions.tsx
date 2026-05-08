import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ownerRequisitions } from "@/data/ownerMockData";
import { formatStatusLabel } from "@/lib/formatters";
import { Plus, Search, Eye, Sliders, FileText, Send, ArrowRight, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";

const statusColors: Record<string, string> = {
  draft: "bg-muted text-muted-foreground",
  ready_for_approval: "bg-accent/10 text-accent",
  pending_approval: "bg-gold/20 text-foreground",
  approved: "bg-accent/20 text-accent",
  rejected: "bg-destructive/20 text-destructive",
  live: "bg-accent text-accent-foreground",
  interviewing: "bg-primary/20 text-primary",
  offer_stage: "bg-platinum/20 text-foreground",
  closed: "bg-muted text-muted-foreground",
};

const difficultyColors: Record<string, string> = {
  Low: "bg-accent/20 text-accent",
  Medium: "bg-gold/20 text-foreground",
  High: "bg-destructive/20 text-destructive",
};

const PAGE_SIZE = 10;

export default function OwnerRequisitions() {
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);

  // Debounce search by 300ms
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchInput), 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Reset to page 1 when filters change
  useEffect(() => { setPage(1); }, [debouncedSearch, statusFilter]);

  const filtered = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    return ownerRequisitions.filter(r => {
      const statusText = r.status.replace(/_/g, " ").toLowerCase();
      const matchesSearch = !q ||
        r.roleTitle.toLowerCase().includes(q) ||
        r.reqId.toLowerCase().includes(q) ||
        r.department.toLowerCase().includes(q) ||
        r.org.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        statusText.includes(q) ||
        r.employmentType.toLowerCase().includes(q) ||
        r.experienceLevel.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "all" || r.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [debouncedSearch, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const resetFilters = () => {
    setSearchInput("");
    setDebouncedSearch("");
    setStatusFilter("all");
    setPage(1);
  };

  return (
    <div className="space-y-6 animate-in overflow-hidden">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-foreground">My Requisitions</h1>
          <p className="text-muted-foreground">View and manage all your hiring requisitions · <span className="font-medium">{filtered.length} total</span></p>
        </div>
        <Button onClick={() => navigate("/app/owner/requisitions/new")} className="bg-accent text-accent-foreground hover:bg-accent/90 flex-shrink-0">
          <Plus className="h-4 w-4 mr-2" /> New Requisition
        </Button>
      </div>

      <Card className="shadow-card overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search by role, department, location, ID..." value={searchInput} onChange={e => setSearchInput(e.target.value)} className="pl-9" />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]"><SelectValue placeholder="All statuses" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="ready_for_approval">Ready for Approval</SelectItem>
                <SelectItem value="pending_approval">Pending Approval</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="live">Live</SelectItem>
                <SelectItem value="interviewing">Interviewing</SelectItem>
                <SelectItem value="offer_stage">Offer Stage</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Search className="h-10 w-10 text-muted-foreground/40 mb-3" />
              <p className="text-lg font-medium text-foreground">No job descriptions found</p>
              <p className="text-sm text-muted-foreground mt-1">Try adjusting your search or filters</p>
              <Button variant="outline" size="sm" className="mt-4" onClick={resetFilters}>
                <RotateCcw className="h-4 w-4 mr-2" /> Reset Filters
              </Button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Req ID</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Dept</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Health</TableHead>
                      <TableHead>Difficulty</TableHead>
                      <TableHead>Budget Range</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginated.map(req => (
                      <TableRow key={req.id}>
                        <TableCell className="font-mono text-xs">{req.reqId}</TableCell>
                        <TableCell className="font-medium">{req.roleTitle}</TableCell>
                        <TableCell>{req.department}</TableCell>
                        <TableCell>
                          <Badge className={statusColors[req.status] || "bg-muted"}>{formatStatusLabel(req.status)}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={req.healthScore} className="h-1.5 w-12" />
                            <span className={`text-xs font-bold ${req.healthScore >= 80 ? "text-accent" : req.healthScore >= 50 ? "text-gold" : "text-destructive"}`}>{req.healthScore}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={difficultyColors[req.difficulty]}>{req.difficulty}</Badge>
                        </TableCell>
                        <TableCell className="text-sm">{req.budgetSet ? `${req.budgetMin / 1000}k–${req.budgetMax / 1000}k ${req.budgetCurrency}` : "—"}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{req.createdAt}</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            {req.status === "draft" && (
                              <Button size="sm" variant="ghost" title="Continue Setup" onClick={() => navigate("/app/owner/requisitions/new")}>
                                <FileText className="h-4 w-4" />
                              </Button>
                            )}
                            <Button size="sm" variant="ghost" title="View Candidates" onClick={() => navigate(`/app/owner/requisitions/${req.id}`)}>
                              <ArrowRight className="h-4 w-4 text-accent" />
                            </Button>
                            <Button size="sm" variant="ghost" title="View JD" onClick={() => navigate(`/app/owner/jd-builder`)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost" title="Edit Weights" onClick={() => navigate(`/app/owner/skill-weights`)}>
                              <Sliders className="h-4 w-4" />
                            </Button>
                            {(req.status === "draft" || req.status === "ready_for_approval") && (
                              <Button size="sm" variant="ghost" title="Submit for Approval" className="text-accent">
                                <Send className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between pt-4">
                  <p className="text-sm text-muted-foreground">
                    Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
                  </p>
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
                    {Array.from({ length: totalPages }, (_, i) => (
                      <Button key={i + 1} size="sm" variant={page === i + 1 ? "default" : "outline"} onClick={() => setPage(i + 1)}>
                        {i + 1}
                      </Button>
                    ))}
                    <Button size="sm" variant="outline" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Next</Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
