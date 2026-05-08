import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const feedbackItems = [
  { id: "int-7", candidate: "Omar Khalil", role: "Full Stack Developer", round: "Round 1", completedAt: "Yesterday, 3:00 PM", status: "pending" },
  { id: "int-8", candidate: "Lina Bashar", role: "QA Engineer", round: "Round 2", completedAt: "2 days ago", status: "pending" },
  { id: "int-9", candidate: "Yusuf Haddad", role: "Backend Engineer", round: "Round 1", completedAt: "3 days ago", status: "submitted" },
  { id: "int-10", candidate: "Nadia Farouk", role: "Product Designer", round: "Round 1", completedAt: "4 days ago", status: "submitted" },
  { id: "int-11", candidate: "Ali Mansour", role: "DevOps Engineer", round: "Round 2", completedAt: "5 days ago", status: "submitted" },
];

export default function PanelFeedbackList() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Feedback Submissions</h1>
        <p className="text-muted-foreground">Pending and submitted scorecards</p>
      </div>

      {/* Pending */}
      <Card className="shadow-card border-destructive/20">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-destructive" /> Pending Feedback
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {feedbackItems.filter(f => f.status === "pending").map((f) => (
            <div key={f.id} className="flex items-center justify-between p-3 rounded-lg bg-destructive/5 border border-destructive/20">
              <div>
                <p className="text-sm font-medium text-foreground">{f.candidate}</p>
                <p className="text-xs text-muted-foreground">{f.role} · {f.round} · Completed {f.completedAt}</p>
              </div>
              <Button size="sm" variant="destructive" onClick={() => navigate(`/app/panel/scorecard/${f.id}`)}>
                <ClipboardCheck className="h-3 w-3 mr-1" /> Score Now
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Submitted */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-accent" /> Submitted
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {feedbackItems.filter(f => f.status === "submitted").map((f) => (
            <div key={f.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="text-sm font-medium text-foreground">{f.candidate}</p>
                <p className="text-xs text-muted-foreground">{f.role} · {f.round} · {f.completedAt}</p>
              </div>
              <Badge variant="outline" className="text-xs text-accent border-accent/30">Submitted</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
