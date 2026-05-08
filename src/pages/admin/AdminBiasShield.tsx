import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Scale, Shield, AlertTriangle, Plus, Pencil, Trash2, Search } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { initialBiasRules, type BiasRule } from "@/data/adminMock/thresholds";

export default function AdminBiasShield() {
  const [rules, setRules] = useState<BiasRule[]>(initialBiasRules);
  const [search, setSearch] = useState("");
  const [editRule, setEditRule] = useState<BiasRule | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [formName, setFormName] = useState("");
  const [formType, setFormType] = useState("");
  const [formThreshold, setFormThreshold] = useState(50);
  const [formDesc, setFormDesc] = useState("");

  const filtered = rules.filter((r) => {
    if (!search) return true;
    const s = search.toLowerCase();
    return r.name.toLowerCase().includes(s) || r.type.toLowerCase().includes(s);
  });

  const activeCount = rules.filter((r) => r.enabled).length;
  const disabledCount = rules.filter((r) => !r.enabled).length;

  function toggleRule(id: string) {
    setRules((prev) => prev.map((r) => r.id === id ? { ...r, enabled: !r.enabled, lastUpdated: new Date().toISOString() } : r));
    toast({ title: "Rule updated" });
  }

  function updateThreshold(id: string, val: number) {
    setRules((prev) => prev.map((r) => r.id === id ? { ...r, threshold: val, lastUpdated: new Date().toISOString() } : r));
  }

  function openAdd() {
    setFormName(""); setFormType(""); setFormThreshold(50); setFormDesc("");
    setAddOpen(true);
  }

  function openEdit(r: BiasRule) {
    setFormName(r.name); setFormType(r.type); setFormThreshold(r.threshold); setFormDesc(r.description);
    setEditRule(r);
  }

  function handleAdd() {
    if (!formName) return;
    setRules((prev) => [{
      id: `br-${Date.now()}`, name: formName, type: formType, threshold: formThreshold,
      enabled: true, description: formDesc, lastUpdated: new Date().toISOString(),
    }, ...prev]);
    setAddOpen(false);
    toast({ title: "Rule added" });
  }

  function handleEdit() {
    if (!editRule) return;
    setRules((prev) => prev.map((r) => r.id === editRule.id ? { ...r, name: formName, type: formType, threshold: formThreshold, description: formDesc, lastUpdated: new Date().toISOString() } : r));
    setEditRule(null);
    toast({ title: "Rule updated" });
  }

  function handleDelete() {
    if (!deleteId) return;
    setRules((prev) => prev.filter((r) => r.id !== deleteId));
    setDeleteId(null);
    toast({ title: "Rule deleted" });
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Thresholds & Bias Shield</h1>
          <p className="text-sm text-muted-foreground">Manage D&I compliance rules and bias detection thresholds</p>
        </div>
        <Button size="sm" onClick={openAdd} className="gap-1"><Plus className="h-3 w-3" /> Add Rule</Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Shield className="h-5 w-5 text-primary" />
            <div><p className="text-2xl font-bold text-foreground">{activeCount}</p><p className="text-xs text-muted-foreground">Active Rules</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <div><p className="text-2xl font-bold text-foreground">{disabledCount}</p><p className="text-xs text-muted-foreground">Disabled Rules</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Scale className="h-5 w-5 text-accent" />
            <div><p className="text-2xl font-bold text-foreground">{rules.length}</p><p className="text-xs text-muted-foreground">Total Rules</p></div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search rules…" className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {/* Rules Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rule Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Threshold</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm">{r.name}</p>
                      <p className="text-[10px] text-muted-foreground">{r.description}</p>
                    </div>
                  </TableCell>
                  <TableCell><Badge variant="outline" className="text-[10px]">{r.type}</Badge></TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 min-w-[120px]">
                      <Slider
                        value={[r.threshold]}
                        min={0} max={100} step={5}
                        onValueCommit={([v]) => updateThreshold(r.id, v)}
                        className="flex-1"
                      />
                      <span className="text-xs font-mono w-8 text-right">{r.threshold}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Switch checked={r.enabled} onCheckedChange={() => toggleRule(r.id)} />
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {new Date(r.lastUpdated).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="sm" onClick={() => openEdit(r)}><Pencil className="h-3 w-3" /></Button>
                      <Button variant="ghost" size="sm" onClick={() => setDeleteId(r.id)}><Trash2 className="h-3 w-3 text-destructive" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add Bias Rule</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Input placeholder="Rule name" value={formName} onChange={(e) => setFormName(e.target.value)} />
            <Input placeholder="Type (e.g. Gender Parity)" value={formType} onChange={(e) => setFormType(e.target.value)} />
            <div>
              <label className="text-xs text-muted-foreground">Threshold: {formThreshold}%</label>
              <Slider value={[formThreshold]} min={0} max={100} step={5} onValueChange={([v]) => setFormThreshold(v)} />
            </div>
            <Input placeholder="Description" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Add Rule</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={!!editRule} onOpenChange={() => setEditRule(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Edit Rule</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Input placeholder="Rule name" value={formName} onChange={(e) => setFormName(e.target.value)} />
            <Input placeholder="Type" value={formType} onChange={(e) => setFormType(e.target.value)} />
            <div>
              <label className="text-xs text-muted-foreground">Threshold: {formThreshold}%</label>
              <Slider value={[formThreshold]} min={0} max={100} step={5} onValueChange={([v]) => setFormThreshold(v)} />
            </div>
            <Input placeholder="Description" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditRule(null)}>Cancel</Button>
            <Button onClick={handleEdit}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Rule?</AlertDialogTitle>
            <AlertDialogDescription>This rule will be permanently removed.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
}
