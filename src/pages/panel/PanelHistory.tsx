import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { History, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

const pastInterviews = [
  { id: "h-1", candidate: "Yusuf Haddad", role: "Backend Engineer", round: "Round 1", date: "Feb 15, 2026", score: 4.0, recommendation: "Yes" },
  { id: "h-2", candidate: "Nadia Farouk", role: "Product Designer", round: "Round 1", date: "Feb 14, 2026", score: 3.5, recommendation: "Maybe" },
  { id: "h-3", candidate: "Ali Mansour", role: "DevOps Engineer", round: "Round 2", date: "Feb 13, 2026", score: 4.5, recommendation: "Strong Yes" },
  { id: "h-4", candidate: "Dina Rashid", role: "Data Scientist", round: "Round 1", date: "Feb 10, 2026", score: 2.5, recommendation: "No" },
  { id: "h-5", candidate: "Karim Badr", role: "Frontend Developer", round: "Round 2", date: "Feb 8, 2026", score: 3.8, recommendation: "Yes" },
];

const recColor: Record<string, string> = {
  "Strong Yes": "bg-accent/20 text-accent",
  "Yes": "bg-primary/10 text-primary",
  "Maybe": "bg-gold/20 text-foreground",
  "No": "bg-destructive/10 text-destructive",
};

export default function PanelHistory() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Past Interviews</h1>
        <p className="text-muted-foreground">Your completed interview history</p>
      </div>

      <Card className="shadow-card">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="p-4 text-left font-medium">Candidate</th>
                  <th className="p-4 text-left font-medium">Role</th>
                  <th className="p-4 text-left font-medium">Round</th>
                  <th className="p-4 text-left font-medium">Date</th>
                  <th className="p-4 text-left font-medium">Avg Score</th>
                  <th className="p-4 text-left font-medium">Recommendation</th>
                </tr>
              </thead>
              <tbody>
                {pastInterviews.map((p) => (
                  <tr key={p.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="p-4 font-medium text-foreground">{p.candidate}</td>
                    <td className="p-4 text-muted-foreground">{p.role}</td>
                    <td className="p-4"><Badge variant="outline" className="text-xs">{p.round}</Badge></td>
                    <td className="p-4 text-muted-foreground">{p.date}</td>
                    <td className="p-4 font-bold text-foreground">{p.score}/5</td>
                    <td className="p-4">
                      <Badge className={`text-xs ${recColor[p.recommendation] || ""}`}>{p.recommendation}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
