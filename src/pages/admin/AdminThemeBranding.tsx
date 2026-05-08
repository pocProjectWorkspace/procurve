import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BookOpen, Save, Palette } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { initialBranding, fontOptions, type BrandingConfig } from "@/data/adminMock/branding";

export default function AdminThemeBranding() {
  const [form, setForm] = useState<BrandingConfig>({ ...initialBranding });

  function handleSave() {
    toast({ title: "Branding saved", description: "Theme updated successfully." });
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Theme & Branding</h1>
        <p className="text-sm text-muted-foreground">Customize your portal's look and feel</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2"><BookOpen className="h-4 w-4 text-primary" /> Company Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Company Name</label>
              <Input value={form.companyName} onChange={(e) => setForm((p) => ({ ...p, companyName: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Logo URL</label>
              <Input placeholder="https://..." value={form.logoUrl} onChange={(e) => setForm((p) => ({ ...p, logoUrl: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Font</label>
              <Select value={form.font} onValueChange={(v) => setForm((p) => ({ ...p, font: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{fontOptions.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2"><Palette className="h-4 w-4 text-accent" /> Appearance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Primary Color</label>
              <div className="flex items-center gap-3">
                <input type="color" value={form.primaryColor} onChange={(e) => setForm((p) => ({ ...p, primaryColor: e.target.value }))} className="h-10 w-10 rounded border cursor-pointer" />
                <Input value={form.primaryColor} onChange={(e) => setForm((p) => ({ ...p, primaryColor: e.target.value }))} className="flex-1" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-muted-foreground">Dark Mode Default</label>
              <Switch checked={form.darkModeDefault} onCheckedChange={(v) => setForm((p) => ({ ...p, darkModeDefault: v }))} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Preview */}
      <Card>
        <CardHeader><CardTitle className="text-sm">Live Preview</CardTitle></CardHeader>
        <CardContent>
          <div className="rounded-lg border p-6 flex items-center gap-4" style={{ borderColor: form.primaryColor }}>
            {form.logoUrl ? (
              <img src={form.logoUrl} alt="Logo" className="h-10 w-10 rounded object-cover" />
            ) : (
              <div className="h-10 w-10 rounded flex items-center justify-center text-white font-bold" style={{ backgroundColor: form.primaryColor }}>
                {form.companyName.slice(0, 2)}
              </div>
            )}
            <div>
              <p className="font-bold text-foreground" style={{ fontFamily: form.font }}>{form.companyName}</p>
              <p className="text-xs text-muted-foreground">Talent Acquisition Portal</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} className="gap-1">
        <Save className="h-3.5 w-3.5" /> Save Branding
      </Button>
    </motion.div>
  );
}
