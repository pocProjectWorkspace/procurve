import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Search, FileCheck, Upload, CheckCircle, XCircle, Clock, Send, Shield } from "lucide-react";
import { docsTrackingMockData, type DocTracking } from "@/data/hrTeamMockData";

const docStatusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-800" },
  uploaded: { label: "Uploaded", color: "bg-blue-100 text-blue-800" },
  verified: { label: "Verified", color: "bg-green-100 text-green-800" },
  rejected: { label: "Rejected", color: "bg-red-100 text-red-800" },
};

const overallConfig: Record<string, { label: string; color: string }> = {
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-800" },
  partial: { label: "Partial", color: "bg-orange-100 text-orange-800" },
  complete: { label: "Complete", color: "bg-blue-100 text-blue-800" },
  verified: { label: "All Verified", color: "bg-green-100 text-green-800" },
};

export default function HRTeamDocuments() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [requestModal, setRequestModal] = useState<DocTracking | null>(null);
  const [rejectModal, setRejectModal] = useState<{ tracking: DocTracking; docType: string } | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);

  const docTypes = ["Passport", "Visa", "Emirates ID", "Education Certificate", "Experience Letter", "Medical Certificate"];

  const filtered = docsTrackingMockData.filter((d) => {
    const matchSearch = d.candidateName.toLowerCase().includes(search.toLowerCase()) || d.role.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || d.overallStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalDocs = docsTrackingMockData.reduce((acc, d) => acc + d.documents.length, 0);
  const verifiedDocs = docsTrackingMockData.reduce((acc, d) => acc + d.documents.filter((doc) => doc.status === "verified").length, 0);
  const pendingDocs = docsTrackingMockData.reduce((acc, d) => acc + d.documents.filter((doc) => doc.status === "pending").length, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Documents & Verification</h1>
        <p className="text-muted-foreground">Track document requests, uploads, and verification</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card><CardContent className="p-4 flex items-center gap-3"><FileCheck className="h-8 w-8 text-primary" /><div><p className="text-2xl font-bold">{docsTrackingMockData.length}</p><p className="text-xs text-muted-foreground">Candidates</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3"><CheckCircle className="h-8 w-8 text-green-500" /><div><p className="text-2xl font-bold">{verifiedDocs}</p><p className="text-xs text-muted-foreground">Verified Docs</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3"><Clock className="h-8 w-8 text-yellow-500" /><div><p className="text-2xl font-bold">{pendingDocs}</p><p className="text-xs text-muted-foreground">Pending Docs</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3"><Shield className="h-8 w-8 text-blue-500" /><div><p className="text-2xl font-bold">{totalDocs}</p><p className="text-xs text-muted-foreground">Total Docs</p></div></CardContent></Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 flex flex-wrap gap-4 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search candidate or role..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[170px]"><SelectValue placeholder="Overall Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="partial">Partial</SelectItem>
              <SelectItem value="verified">Verified</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Documents Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Candidate</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Requested Docs</TableHead>
                <TableHead>Status Breakdown</TableHead>
                <TableHead>Overall</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((d) => (
                <TableRow key={d.id}>
                  <TableCell className="font-medium">{d.candidateName}</TableCell>
                  <TableCell className="text-muted-foreground">{d.role}</TableCell>
                  <TableCell className="text-sm">{d.documents.map((doc) => doc.type).join(", ")}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {d.documents.map((doc, i) => (
                        <Badge key={i} className={cn("text-[10px]", docStatusConfig[doc.status]?.color)}>
                          {doc.type.split(" ")[0]}: {docStatusConfig[doc.status]?.label}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell><Badge className={cn("text-xs", overallConfig[d.overallStatus]?.color)}>{overallConfig[d.overallStatus]?.label}</Badge></TableCell>
                  <TableCell>
                    <div className="flex gap-1 flex-wrap">
                      <Button size="sm" variant="outline" onClick={() => { setRequestModal(d); setSelectedDocs([]); }}>
                        <Send className="h-3 w-3 mr-1" /> Request
                      </Button>
                      {d.documents.some((doc) => doc.status === "uploaded") && (
                        <Button size="sm" variant="outline" onClick={() => toast.success(`Documents verified for ${d.candidateName}`)}>
                          <CheckCircle className="h-3 w-3 mr-1" /> Verify
                        </Button>
                      )}
                      {d.documents.some((doc) => doc.status === "uploaded") && (
                        <Button size="sm" variant="destructive" className="h-8" onClick={() => setRejectModal({ tracking: d, docType: d.documents.find((doc) => doc.status === "uploaded")?.type || "" })}>
                          <XCircle className="h-3 w-3 mr-1" /> Reject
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

      {/* Request Docs Modal */}
      <Dialog open={!!requestModal} onOpenChange={() => setRequestModal(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Request Documents — {requestModal?.candidateName}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            {docTypes.map((doc) => (
              <div key={doc} className="flex items-center space-x-2">
                <Checkbox checked={selectedDocs.includes(doc)} onCheckedChange={(checked) => setSelectedDocs(checked ? [...selectedDocs, doc] : selectedDocs.filter((d) => d !== doc))} />
                <Label>{doc}</Label>
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRequestModal(null)}>Cancel</Button>
            <Button onClick={() => { toast.success(`Document request sent for ${selectedDocs.length} documents`); setRequestModal(null); }}>Send Request</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Doc Modal */}
      <Dialog open={!!rejectModal} onOpenChange={() => setRejectModal(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Reject Document — {rejectModal?.tracking.candidateName}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">Document: <strong>{rejectModal?.docType}</strong></p>
            <div>
              <Label>Rejection Reason</Label>
              <Textarea value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} placeholder="Explain why..." rows={3} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectModal(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => { toast.success("Document rejected with reason"); setRejectModal(null); setRejectReason(""); }}>Reject Document</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
