import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  ArrowLeft, User, Mail, Phone, MapPin, Clock, Briefcase,
  CheckCircle, XCircle, AlertTriangle, FileText, DollarSign, Star,
  Send, Save, Shield
} from "lucide-react";
import { hrCasesMockData, stageLabels, stageColors } from "@/data/hrTeamMockData";

export default function HRTeamCaseDetail() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") || "summary";

  const caseData = hrCasesMockData.find((c) => c.id === caseId);

  // HR Round state
  const [hrChecklist, setHrChecklist] = useState({
    motivation: caseData?.hrRoundNotes?.motivation ?? false,
    cultureFit: caseData?.hrRoundNotes?.cultureFit ?? false,
    noticePeriod: caseData?.hrRoundNotes?.noticePeriod ?? false,
    salaryExpectation: caseData?.hrRoundNotes?.salaryExpectation ?? false,
    workAuthorization: caseData?.hrRoundNotes?.workAuthorization ?? false,
    relocation: caseData?.hrRoundNotes?.relocation ?? false,
  });
  const [hrNotes, setHrNotes] = useState(caseData?.hrRoundNotes?.notes ?? "");
  const [hrRating, setHrRating] = useState([caseData?.hrRoundNotes?.rating ?? 3]);
  const [hrRecommendation, setHrRecommendation] = useState<string>(caseData?.hrRoundNotes?.recommendation ?? "hold");

  // Offer state
  const [offerSalary, setOfferSalary] = useState(caseData?.offer?.salary?.toString() ?? caseData?.expectedSalary?.toString() ?? "");
  const [joiningDate, setJoiningDate] = useState(caseData?.offer?.joiningDate ?? "");
  const [contractType, setContractType] = useState(caseData?.offer?.contractType ?? "Permanent");
  const [probation, setProbation] = useState(caseData?.offer?.probationPeriod ?? "3 months");
  const [offerBenefits, setOfferBenefits] = useState<string[]>(caseData?.offer?.benefits ?? []);

  if (!caseData) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-muted-foreground">Case not found</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate("/app/hr-team/cases")}>
          Back to Cases
        </Button>
      </div>
    );
  }

  const getCompRecommendation = () => {
    const { expectedSalary, salaryBand } = caseData;
    const bandMid = (salaryBand.min + salaryBand.max) / 2;
    if (expectedSalary <= salaryBand.max) return { text: "Proceed", color: "text-green-600", icon: CheckCircle };
    if (expectedSalary <= salaryBand.max * 1.15) return { text: "Negotiate", color: "text-yellow-600", icon: AlertTriangle };
    return { text: "Need Approval", color: "text-red-600", icon: XCircle };
  };

  const compRec = getCompRecommendation();
  const benefitOptions = ["Health Insurance", "Annual Flight", "Education Allowance", "Housing Allowance", "Transport Allowance", "End of Service"];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/app/hr-team/cases")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{caseData.candidateName}</h1>
          <p className="text-muted-foreground">{caseData.role} • {caseData.department}</p>
        </div>
        <Badge className={cn("text-sm", stageColors[caseData.stage])}>{stageLabels[caseData.stage]}</Badge>
      </div>

      <Tabs defaultValue={initialTab}>
        <TabsList className="grid grid-cols-6 w-full">
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="feedback">Interview Feedback</TabsTrigger>
          <TabsTrigger value="hr-round">HR Round</TabsTrigger>
          <TabsTrigger value="compensation">Compensation</TabsTrigger>
          <TabsTrigger value="offer">Offer</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        {/* Summary Tab */}
        <TabsContent value="summary" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader><CardTitle className="text-base">Candidate Info</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-muted-foreground" /> {caseData.email}</div>
                <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-muted-foreground" /> {caseData.phone}</div>
                <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-muted-foreground" /> {caseData.location}</div>
                <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-muted-foreground" /> Notice: {caseData.noticePeriod}</div>
                <div className="flex items-center gap-2"><Briefcase className="h-4 w-4 text-muted-foreground" /> {caseData.experience} experience</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-base">Pipeline Status</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between"><span className="text-muted-foreground">Overall Score</span><span className="font-bold text-lg">{caseData.overallScore}%</span></div>
                <Separator />
                <div className="flex justify-between"><span className="text-muted-foreground">R1</span><Badge variant="outline">{caseData.interviewOutcomes.r1}</Badge></div>
                <div className="flex justify-between"><span className="text-muted-foreground">R2</span><Badge variant="outline">{caseData.interviewOutcomes.r2}</Badge></div>
                <div className="flex justify-between"><span className="text-muted-foreground">R3</span><Badge variant="outline">{caseData.interviewOutcomes.r3}</Badge></div>
                <Separator />
                <div className="flex justify-between"><span className="text-muted-foreground">Expected Salary</span><span>AED {caseData.expectedSalary.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Salary Band</span><span>AED {caseData.salaryBand.min.toLocaleString()}–{caseData.salaryBand.max.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Assigned HR</span><span>{caseData.assignedHR}</span></div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Interview Feedback Tab (read-only) */}
        <TabsContent value="feedback" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Technical Interview Summaries</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {[
                { round: "Round 1 — Technical Screening", result: caseData.interviewOutcomes.r1, notes: "Candidate demonstrated solid fundamentals. Good problem-solving approach." },
                { round: "Round 2 — System Design", result: caseData.interviewOutcomes.r2, notes: "Showed good understanding of distributed systems. Could improve on scalability considerations." },
                { round: "Round 3 — Culture + Team Fit", result: caseData.interviewOutcomes.r3, notes: "Collaborative mindset. Aligns well with team values. Strong communication skills." },
              ].map((r, i) => (
                <div key={i} className="border rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium">{r.round}</h4>
                    <Badge variant={r.result.includes("Strong") ? "default" : r.result === "Hold" ? "secondary" : "outline"}>{r.result}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{r.notes}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* HR Round Tab */}
        <TabsContent value="hr-round" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">HR Round Checklist & Notes</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {Object.entries({
                  motivation: "Motivation Discussed",
                  cultureFit: "Culture Fit Assessed",
                  noticePeriod: "Notice Period Confirmed",
                  salaryExpectation: "Salary Expectation Discussed",
                  workAuthorization: "Work Authorization Verified",
                  relocation: "Relocation Willingness",
                }).map(([key, label]) => (
                  <div key={key} className="flex items-center space-x-2">
                    <Checkbox
                      checked={hrChecklist[key as keyof typeof hrChecklist]}
                      onCheckedChange={(v) => setHrChecklist({ ...hrChecklist, [key]: !!v })}
                    />
                    <Label className="text-sm">{label}</Label>
                  </div>
                ))}
              </div>
              <Separator />
              <div>
                <Label>Notes</Label>
                <Textarea value={hrNotes} onChange={(e) => setHrNotes(e.target.value)} rows={4} placeholder="Enter HR round observations..." />
              </div>
              <div>
                <Label>Rating: {hrRating[0]}/5</Label>
                <Slider value={hrRating} onValueChange={setHrRating} min={1} max={5} step={1} className="mt-2" />
              </div>
              <div>
                <Label>Recommendation</Label>
                <Select value={hrRecommendation} onValueChange={setHrRecommendation}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="select">✅ Select</SelectItem>
                    <SelectItem value="hold">⏸️ Hold</SelectItem>
                    <SelectItem value="reject">❌ Reject</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={() => toast.success("HR Round feedback saved")} className="w-full">
                <Save className="h-4 w-4 mr-2" /> Save HR Round Feedback
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Compensation Tab */}
        <TabsContent value="compensation" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader><CardTitle className="text-base">Salary Analysis</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {caseData.currentSalary && (
                  <div className="flex justify-between"><span className="text-muted-foreground">Current Salary</span><span>AED {caseData.currentSalary.toLocaleString()}</span></div>
                )}
                <div className="flex justify-between"><span className="text-muted-foreground">Expected Salary</span><span className="font-semibold">AED {caseData.expectedSalary.toLocaleString()}</span></div>
                <Separator />
                <div className="flex justify-between"><span className="text-muted-foreground">Band Min</span><span>AED {caseData.salaryBand.min.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Band Max</span><span>AED {caseData.salaryBand.max.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Band Mid</span><span>AED {((caseData.salaryBand.min + caseData.salaryBand.max) / 2).toLocaleString()}</span></div>
                <Separator />
                <div className="flex justify-between"><span className="text-muted-foreground">Market Reference</span><span className="text-xs italic">Based on regional benchmarks (Q1 2026)</span></div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-base">AI Recommendation</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className={cn("flex items-center gap-2 text-lg font-semibold", compRec.color)}>
                  <compRec.icon className="h-5 w-5" />
                  {compRec.text}
                </div>
                <p className="text-sm text-muted-foreground">
                  {compRec.text === "Proceed"
                    ? "Candidate's expected salary is within the approved band. Proceed with offer generation."
                    : compRec.text === "Negotiate"
                    ? "Candidate's expectation is slightly above band. Consider negotiation or a phased compensation plan."
                    : "Candidate's expectation is significantly above band. HR Head approval required before proceeding."}
                </p>
                <Separator />
                <div>
                  <h4 className="font-medium mb-2">Benefits Summary</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Health Insurance (employee + dependents)</li>
                    <li>• Annual flight allowance</li>
                    <li>• Education allowance</li>
                    <li>• End of service as per UAE law</li>
                  </ul>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={() => toast.success("Offer draft initiated")}>
                    <FileText className="h-4 w-4 mr-2" /> Generate Offer Draft
                  </Button>
                  {compRec.text === "Need Approval" && (
                    <Button variant="outline" onClick={() => toast.success("Sent to HR Head for approval")}>
                      <Send className="h-4 w-4 mr-2" /> Send to HR Head
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Offer Tab */}
        <TabsContent value="offer" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Offer Draft</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Salary (AED/month)</Label>
                  <Input type="number" value={offerSalary} onChange={(e) => setOfferSalary(e.target.value)} />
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
                  <Label>Probation Period</Label>
                  <Select value={probation} onValueChange={setProbation}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3 months">3 months</SelectItem>
                      <SelectItem value="6 months">6 months</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label className="mb-2 block">Benefits</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {benefitOptions.map((b) => (
                    <div key={b} className="flex items-center space-x-2">
                      <Checkbox
                        checked={offerBenefits.includes(b)}
                        onCheckedChange={(checked) =>
                          setOfferBenefits(checked ? [...offerBenefits, b] : offerBenefits.filter((x) => x !== b))
                        }
                      />
                      <Label className="text-sm">{b}</Label>
                    </div>
                  ))}
                </div>
              </div>
              {caseData.offer && (
                <div className="border rounded-lg p-3 bg-muted/30">
                  <p className="text-sm font-medium">Current Offer Status: <Badge variant="outline">{caseData.offer.status}</Badge></p>
                </div>
              )}
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => toast.success("Offer saved as draft")}>
                  <Save className="h-4 w-4 mr-2" /> Save Draft
                </Button>
                <Button className="flex-1" onClick={() => toast.success("Offer sent to candidate")}>
                  <Send className="h-4 w-4 mr-2" /> Send Offer
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Documents Tab */}
        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Documents & Verification</CardTitle></CardHeader>
            <CardContent>
              {caseData.documents && caseData.documents.length > 0 ? (
                <div className="space-y-3">
                  {caseData.documents.map((doc, i) => (
                    <div key={i} className="flex items-center justify-between border rounded-lg p-3">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                        <span className="font-medium">{doc.type}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={
                          doc.status === "verified" ? "default" :
                          doc.status === "uploaded" ? "secondary" :
                          doc.status === "rejected" ? "destructive" : "outline"
                        }>
                          {doc.status}
                        </Badge>
                        {doc.status === "uploaded" && (
                          <div className="flex gap-1">
                            <Button size="sm" variant="outline" onClick={() => toast.success(`${doc.type} verified`)}>
                              <CheckCircle className="h-3 w-3 mr-1" /> Verify
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => toast.error(`${doc.type} rejected`)}>
                              <XCircle className="h-3 w-3 mr-1" /> Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">No documents requested yet. Use the "Request Docs" button from the cases list.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
