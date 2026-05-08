import { Sparkles, PenLine } from "lucide-react";
import { cn } from "@/lib/utils";

export type JDMode = "ai" | "manual";

interface JDModeToggleProps {
  mode: JDMode;
  onChange: (mode: JDMode) => void;
}

export default function JDModeToggle({ mode, onChange }: JDModeToggleProps) {
  return (
    <div className="inline-flex rounded-lg border border-border bg-muted/50 p-1 gap-1">
      <button
        onClick={() => onChange("ai")}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
          mode === "ai"
            ? "bg-accent text-accent-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Sparkles className="h-4 w-4" />
        AI-Assisted
      </button>
      <button
        onClick={() => onChange("manual")}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
          mode === "manual"
            ? "bg-accent text-accent-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <PenLine className="h-4 w-4" />
        Manual
      </button>
    </div>
  );
}
