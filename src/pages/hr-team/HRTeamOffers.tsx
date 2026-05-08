import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Search, DollarSign, FileText, Send, CheckCircle, AlertTriangle, XCircle, Sparkles, Save } from "lucide-react";
import { offersPipelineMockData, type OfferPipeline } from "@/data/hrTeamMockData";

const recConfig: Record<string, { label: string; color: string; icon: any }> = {
  proceed: { label: "Proceed", color: "text-green-600", icon: CheckCircle },
  negotiate: { label: "Negotiate", color: "text-yellow-600", icon: AlertTriangle },
  need_approval: { label: "Need Approval", color: "text-red-600", icon: XCircle },
};

const offerStatusConfig: Record<string, { label: string; color: string }> = {
  no_offer: { label: "No Offer", color: "bg-muted text-muted-foreground" },
  draft: { label: "Draft", color: "bg-orange-100 text-orange-800" },
  sent: { label: "Sent", color: "bg-purple-100 text-purple-800" },
  accepted: { label: "Accepted", color: "bg-green-100 text-green-800" },
  rejected: { label: "Rejected", color: "bg-red-100 text-red-800" },
};

const approvalConfig: Record<string, { label: string; color: string }> = {
  not_required: { label: "Not Required", color: "bg-muted text-muted-foreground" },
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-800" },
  approved: { label: "Approved", color: "bg-green-100 text-green-800" },
  rejected: { label: "Rejected", color: "bg-red-100 text-red-800" },
};

export default function HRTeamOffers() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [drawer, setDrawer] = useState<OfferPipeline | null>(null);
  const [salary, setSalary] = useState("");
  const [joiningDate, setJoiningDate] = useState("");
  const [contractType, setContractType] = useState("Permanent");
  const [benefits, setBenefits] = useState<string[]>([]);

  const filtered = offersPipelineMockData.filter((o) => {
    const matchSearch = o.candidateName.toLowerCase().includes(search.toLowerCase()) || o.role.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || o.offerStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  const openDrawer = (offer: OfferPipeline) => {
    setDrawer(offer);
    setSalary(offer.suggestedSalary?.toString() || "");
    setJoiningDate("");
    setContractType("Permanent");
    setBenefits(["Health Insurance", "Annual Flight"]);
  };

  const benefitOptions = ["Health Insurance", "Annual Flight", "Education Allowance", "Housing Allowance", "Transport Allowance", "End of Service"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Comp & Offer Recommendations</h1>
        <p className="text-muted-foreground">Manage compensation analysis and offer pipeline</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card><CardContent className="p-4 flex items-center gap-3"><DollarSign className="h-8 w-8 text-primary" /><div><p className="text-2xl font-bold">{offersPipelineMockData.length}</p><p className="text-xs text-muted-foreground">Total Pipeline</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3"><CheckCircle className="h-8 w-8 text-green-500" /><div><p className="text-2xl font-bold">{offersPipelineMockData.filter((o) => o.aiRecommendation === "proceed").length}</p><p className="text-xs text-muted-foreground">Proceed</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3"><AlertTriangle className="h-8 w-8 text-yellow-500" /><div><p className="text-2xl font-bold">{offersPipelineMockData.filter((o) => o.aiRecommendation === "negotiate").length}</p><p className="text-xs text-muted-foreground">Negotiate</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3"><XCircle className="h-8 w-8 text-red-500" /><div><p className="text-2xl font-bold">{offersPipelineMockData.filter((o) => o.aiRecommendation === "need_approval").length}</p><p className="text-xs text-muted-foreground">Need Approval</p></div></CardContent></Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 flex flex-wrap gap-4 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search candidate or role..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px]"><SelectValue placeholder="Offer Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="no_offer">No Offer</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="sent">Sent</SelectItem>
              <SelectItem value="accepted">Accepted</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Offers Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Candidate</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Expected (AED)</TableHead>
                <TableHead>Band (AED)</TableHead>
                <TableHead>Suggested (AED)</TableHead>
                <TableHead>AI Rec</TableHead>
                <TableHead>Offer Status</TableHead>
                <TableHead>Approval</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((o) => {
                const rec = recConfig[o.aiRecommendation];
                const RecIcon = rec.icon;
                return (
                  <TableRow key={o.id}>
                    <TableCell className="font-medium">{o.candidateName}</TableCell>
                    <TableCell className="text-muted-foreground">{o.role}</TableCell>
                    <TableCell>{o.expectedSalary.toLocaleString()}</TableCell>
                    <TableCell className="text-sm">{o.bandMin.toLocaleString()}–{o.bandMax.toLocaleString()}</TableCell>
                    <TableCell className="font-semibold">{o.suggestedSalary?.toLocaleString() || "—"}</TableCell>
                    <TableCell>
                      <span className={cn("flex items-center gap-1 text-sm font-medium", rec.color)}>
                        <RecIcon className="h-3.5 w-3.5" /> {rec.label}
                      </span>
                    </TableCell>
                    <TableCell><Badge className={cn("text-xs", offerStatusConfig[o.offerStatus]?.color)}>{offerStatusConfig[o.offerStatus]?.label}</Badge></TableCell>
                    <TableCell><Badge className={cn("text-xs", approvalConfig[o.approvalStatus]?.color)}>{approvalConfig[o.approvalStatus]?.label}</Badge></TableCell>
                    <TableCell>
                      <div className="flex gap-1 flex-wrap">
                        <Button size="sm" variant="outline" onClick={() => toast.success(`Recommendation generated for ${o.candidateName}`)}>
                          <Sparkles className="h-3 w-3 mr-1" /> Rec
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => openDrawer(o)}>
                          <FileText className="h-3 w-3 mr-1" /> Draft
                        </Button>
                        {o.aiRecommendation === "need_approval" && (
                          <Button size="sm" variant="outline" onClick={() => toast.success("Sent to HR Head for approval")}>
                            <Send className="h-3 w-3 mr-1" /> Approve
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Offer Draft Drawer */}
      <Sheet open={!!drawer} onOpenChange={() => setDrawer(null)}>
        <SheetContent className="w-[420px] sm:w-[480px]">
          <SheetHeader>
            <SheetTitle>Offer Draft — {drawer?.candidateName}</SheetTitle>
          </SheetHeader>
          <div className="space-y-4 py-4">
            <div className="text-sm space-y-1">
              <p><span className="text-muted-foreground">Role:</span> {drawer?.role}</p>
              <p><span className="text-muted-foreground">Expected:</span> AED {drawer?.expectedSalary.toLocaleString()}</p>
              <p><span className="text-muted-foreground">Band:</span> AED {drawer?.bandMin.toLocaleString()}–{drawer?.bandMax.toLocaleString()}</p>
            </div>
            <Separator />
            <div>
              <Label>Offer Salary (AED/month)</Label>
              <Input type="number" value={salary} onChange={(e) => setSalary(e.target.value)} />
            </div>
            <div>
              <Label>Joining Date</Label>
              <Input type="date" value={joiningDate} onChange={(e) => setJoiningDate(e.target.value)} />
            </div>
            <div>
              <Label>Contract Type</Label>
              <Select value={contractType} onValueChange={setContractType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Permanent">Permanent</SelectItem>
                  <SelectItem value="Contract">Contract</SelectItem>
                  <SelectItem value="Part-time">Part-time</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-2 block">Benefits</Label>
              <div className="space-y-2">
                {benefitOptions.map((b) => (
                  <div key={b} className="flex items-center space-x-2">
                    <Checkbox checked={benefits.includes(b)} onCheckedChange={(checked) => setBenefits(checked ? [...benefits, b] : benefits.filter((x) => x !== b))} />
                    <Label className="text-sm">{b}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <SheetFooter className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => { toast.success("Offer saved as draft"); setDrawer(null); }}>
              <Save className="h-4 w-4 mr-2" /> Save Draft
            </Button>
            <Button className="flex-1" onClick={() => { toast.success("Offer sent to candidate"); setDrawer(null); }}>
              <Send className="h-4 w-4 mr-2" /> Send Offer
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
