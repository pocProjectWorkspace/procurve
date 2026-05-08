import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle } from "lucide-react";
import { biasWords } from "@/data/ownerMockData";
import type { JDSection } from "./JDSectionEditor";

interface JDQualitySidebarProps {
  sections: JDSection[];
}

export default function JDQualitySidebar({ sections }: JDQualitySidebarProps) {
  const allText = sections.map((s) => s.content).join(" ");
  const detectedBias = biasWords.filter((w) => allText.toLowerCase().includes(w.toLowerCase()));
  const completeness = Math.round(
    (sections.filter((s) => s.content.length > 10).length / sections.length) * 100
  );
  const readability = allText.length > 200 ? 78 : allText.length > 50 ? 55 : 0;

  return (
    <div className="space-y-4">
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">JD Quality Score</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { label: "Completeness", score: completeness },
            { label: "Clarity", score: allText.length > 100 ? 85 : 0 },
            { label: "Bias Check", score: detectedBias.length === 0 ? 100 : Math.max(0, 100 - detectedBias.length * 15) },
            { label: "Readability", score: readability },
          ].map((q) => (
            <div key={q.label} className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{q.label}</span>
                <span className={`text-sm font-bold ${q.score >= 80 ? "text-accent" : q.score >= 50 ? "text-gold" : "text-destructive"}`}>
                  {q.score}%
                </span>
              </div>
              <Progress value={q.score} className="h-1.5" />
            </div>
          ))}
        </CardContent>
      </Card>

      {detectedBias.length > 0 && (
        <Card className="shadow-card border-destructive/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive" /> Bias Flags
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1">
              {detectedBias.map((w) => (
                <Badge key={w} className="bg-destructive/20 text-destructive text-xs">{w}</Badge>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">Replace with inclusive alternatives</p>
          </CardContent>
        </Card>
      )}

      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Role Difficulty</CardTitle>
        </CardHeader>
        <CardContent>
          <Badge className="bg-gold/20 text-foreground">Medium</Badge>
          <p className="text-xs text-muted-foreground mt-2">Based on niche skills count and budget band</p>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Market Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs text-muted-foreground">
          <p>• High demand role</p>
          <p>• Suggested band: 25k–38k AED</p>
          <p>• Avg time-to-hire: 35 days</p>
          <p>• Competitor roles: 15+ open</p>
        </CardContent>
      </Card>
    </div>
  );
}
