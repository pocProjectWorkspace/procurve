import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Eye } from "lucide-react";
import { toast } from "sonner";
import { hrTemplatesMockData } from "@/data/hrTeamMockData";

export default function HRTeamTemplates() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Templates & Policies</h1>
        <p className="text-muted-foreground">Read-only access to company HR templates and policies</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {hrTemplatesMockData.map((tmpl) => (
          <Card key={tmpl.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" />
                  {tmpl.title}
                </CardTitle>
                <Badge variant="secondary" className="text-xs">{tmpl.category}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{tmpl.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Updated: {tmpl.lastUpdated}</span>
                <Button size="sm" variant="outline" onClick={() => toast.info(`Viewing: ${tmpl.title}`)}>
                  <Eye className="h-3 w-3 mr-1" /> View
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
