import { motion, AnimatePresence } from "framer-motion";
import { FolderOpen, Upload, FileText, CheckCircle2, AlertTriangle, Trash2, Eye, RefreshCw, X } from "lucide-react";
import { useState, useRef, useCallback } from "react";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const ACCEPTED_TYPES = ".pdf,.docx,.jpg,.jpeg,.png";
const MAX_SIZE_MB = 10;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

interface Doc {
  id: string;
  name: string;
  type: string;
  status: "uploaded" | "pending" | "optional";
  uploadedAt?: string;
  fileName?: string;
  fileSize?: number;
  fileDataUrl?: string; // for preview (PDF / images)
}

const initialDocs: Doc[] = [
  { id: "1", name: "Resume", type: "PDF", status: "uploaded", uploadedAt: "Feb 11, 2026", fileName: "Arjun_Resume_2026.pdf", fileSize: 245000 },
  { id: "2", name: "ID Proof", type: "PDF/Image", status: "pending" },
  { id: "3", name: "Cover Letter", type: "PDF", status: "optional" },
  { id: "4", name: "Portfolio Link", type: "URL", status: "optional" },
];

const statusStyles = {
  uploaded: { icon: CheckCircle2, color: "text-accent", bg: "bg-accent/10", label: "Uploaded" },
  pending: { icon: AlertTriangle, color: "text-gold", bg: "bg-gold/10", label: "Required" },
  optional: { icon: FileText, color: "text-muted-foreground", bg: "bg-muted", label: "Optional" },
};

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function CandidateDocuments() {
  const [docs, setDocs] = useState<Doc[]>(initialDocs);
  const [uploading, setUploading] = useState<Record<string, number>>({});
  const [previewDoc, setPreviewDoc] = useState<Doc | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const targetDocRef = useRef<string | null>(null);

  const triggerUpload = useCallback((docId: string) => {
    targetDocRef.current = docId;
    fileInputRef.current?.click();
  }, []);

  const triggerGlobalUpload = useCallback(() => {
    targetDocRef.current = null;
    fileInputRef.current?.click();
  }, []);

  const handleFileSelected = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_SIZE_BYTES) {
      toast.error(`File too large. Max ${MAX_SIZE_MB}MB allowed.`);
      e.target.value = "";
      return;
    }

    const docId = targetDocRef.current;
    let targetId: string;

    if (docId) {
      targetId = docId;
    } else {
      // Global upload — create a new doc entry
      targetId = `custom-${Date.now()}`;
      const ext = file.name.split(".").pop()?.toUpperCase() || "FILE";
      setDocs(prev => [...prev, { id: targetId, name: file.name.replace(/\.[^.]+$/, ""), type: ext, status: "optional" }]);
    }

    // Simulate upload with progress
    setUploading(prev => ({ ...prev, [targetId]: 0 }));
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30 + 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);

        // Read file for preview
        const reader = new FileReader();
        reader.onload = () => {
          const dataUrl = reader.result as string;
          setDocs(prev => prev.map(d =>
            d.id === targetId
              ? {
                  ...d,
                  status: "uploaded" as const,
                  uploadedAt: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
                  fileName: file.name,
                  fileSize: file.size,
                  fileDataUrl: dataUrl,
                }
              : d
          ));
          setUploading(prev => { const n = { ...prev }; delete n[targetId]; return n; });
          toast.success(`"${file.name}" uploaded successfully.`);
        };
        reader.readAsDataURL(file);
      }
      setUploading(prev => ({ ...prev, [targetId]: Math.min(progress, 100) }));
    }, 200);

    e.target.value = "";
  }, []);

  const handleDelete = useCallback((docId: string) => {
    setDocs(prev => prev.map(d => {
      if (d.id !== docId) return d;
      // If it's a built-in doc, reset to pending/optional
      const original = initialDocs.find(o => o.id === docId);
      if (original) {
        return { ...original, status: original.status === "uploaded" ? "pending" as const : original.status, uploadedAt: undefined, fileName: undefined, fileSize: undefined, fileDataUrl: undefined };
      }
      return d;
    }).filter(d => {
      // Remove custom docs on delete
      if (d.id === docId && !initialDocs.find(o => o.id === docId)) return false;
      return true;
    }));
    toast("Document deleted.");
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl space-y-6">
      <input
        ref={fileInputRef}
        type="file"
        accept={ACCEPTED_TYPES}
        className="hidden"
        onChange={handleFileSelected}
      />

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-heading font-bold text-foreground">Documents</h1>
        <Button onClick={triggerGlobalUpload} className="gap-2">
          <Upload className="h-4 w-4" /> Upload Document
        </Button>
      </div>

      <div className="rounded-[14px] border border-border bg-card shadow-card divide-y divide-border">
        {docs.map(doc => {
          const s = statusStyles[doc.status];
          const Icon = s.icon;
          const isUploading = uploading[doc.id] !== undefined;

          return (
            <div key={doc.id} className="flex items-center gap-4 p-5 hover:bg-muted/30 transition-colors">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${s.bg}`}>
                <FolderOpen className={`h-5 w-5 ${s.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{doc.name}</p>
                <p className="text-xs text-muted-foreground">
                  {doc.fileName ? doc.fileName : doc.type}
                  {doc.fileSize ? ` · ${formatBytes(doc.fileSize)}` : ""}
                  {doc.uploadedAt ? ` · ${doc.uploadedAt}` : ""}
                </p>
                <AnimatePresence>
                  {isUploading && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-2">
                      <Progress value={uploading[doc.id]} className="h-1.5" />
                      <p className="text-[10px] text-muted-foreground mt-1">Uploading… {Math.round(uploading[doc.id])}%</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${s.bg} ${s.color}`}>
                <Icon className="h-3 w-3" /> {s.label}
              </span>

              {doc.status === "uploaded" && !isUploading && (
                <div className="flex items-center gap-1">
                  {doc.fileDataUrl && (
                    <button
                      onClick={() => setPreviewDoc(doc)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                      title="Preview"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    onClick={() => triggerUpload(doc.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    title="Replace"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(doc.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground/40 hover:bg-destructive/10 hover:text-destructive transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              )}

              {doc.status !== "uploaded" && !isUploading && (
                <Button variant="outline" size="sm" onClick={() => triggerUpload(doc.id)} className="gap-1.5">
                  <Upload className="h-3.5 w-3.5" /> Upload
                </Button>
              )}
            </div>
          );
        })}
      </div>

      {/* Preview Modal */}
      <Dialog open={!!previewDoc} onOpenChange={() => setPreviewDoc(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-auto">
          <DialogHeader>
            <DialogTitle className="font-heading">{previewDoc?.name} — Preview</DialogTitle>
          </DialogHeader>
          {previewDoc?.fileDataUrl && (
            previewDoc.fileDataUrl.startsWith("data:application/pdf") ? (
              <iframe src={previewDoc.fileDataUrl} className="w-full h-[60vh] rounded-lg border border-border" title="PDF Preview" />
            ) : previewDoc.fileDataUrl.startsWith("data:image") ? (
              <img src={previewDoc.fileDataUrl} alt={previewDoc.name} className="max-w-full rounded-lg" />
            ) : (
              <div className="rounded-lg bg-muted p-8 text-center">
                <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground">Preview not available for this file type.</p>
                <p className="text-xs text-muted-foreground mt-1">{previewDoc.fileName}</p>
              </div>
            )
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
