import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Trash2, Lock, Unlock } from "lucide-react";

export interface JDSection {
  key: string;
  title: string;
  content: string;
  locked?: boolean;
}

interface JDSectionEditorProps {
  section: JDSection;
  index: number;
  regenerating: boolean;
  onContentChange: (content: string) => void;
  onRemove: () => void;
  onRegenerate: () => void;
  onToggleLock: () => void;
  showAIButtons: boolean;
}

export default function JDSectionEditor({
  section,
  index,
  regenerating,
  onContentChange,
  onRemove,
  onRegenerate,
  onToggleLock,
  showAIButtons,
}: JDSectionEditorProps) {
  return (
    <Card className="shadow-card">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Label className="font-semibold text-base">{section.title}</Label>
            {section.locked && (
              <Badge variant="outline" className="text-xs gap-1">
                <Lock className="h-3 w-3" /> Locked
              </Badge>
            )}
          </div>
          <div className="flex gap-1">
            {showAIButtons && (
              <>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={onToggleLock}
                  title={section.locked ? "Unlock section" : "Lock section"}
                >
                  {section.locked ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={regenerating || section.locked}
                  onClick={onRegenerate}
                  title="Regenerate with AI"
                >
                  <RefreshCw className={`h-3 w-3 ${regenerating ? "animate-spin" : ""}`} />
                </Button>
              </>
            )}
            <Button size="sm" variant="ghost" onClick={onRemove}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Textarea
          value={section.content}
          onChange={(e) => onContentChange(e.target.value)}
          rows={5}
          className="resize-y"
          disabled={section.locked}
        />
      </CardContent>
    </Card>
  );
}
