import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "@/hooks/use-toast";
import {
  MessageSquare, Send, ArrowDownLeft, ArrowUpRight, CheckCircle2,
  AlertTriangle, Clock, XCircle, Eye, Plus, Settings, Loader2,
  Search, ChevronLeft, ChevronRight, RefreshCw, FileText
} from "lucide-react";
import {
  initialProviders, initialMessages, initialTemplates,
  type MockProvider, type MockWhatsAppMessage, type MockTemplate
} from "@/data/adminMock/messaging";

const statusConfig: Record<string, { icon: any; color: string; badge: string }> = {
  queued: { icon: Clock, color: "text-muted-foreground", badge: "bg-muted text-muted-foreground" },
  sent: { icon: Send, color: "text-blue-500", badge: "bg-blue-500/10 text-blue-600" },
  delivered: { icon: CheckCircle2, color: "text-green-500", badge: "bg-green-500/10 text-green-600" },
  read: { icon: Eye, color: "text-emerald-600", badge: "bg-emerald-500/10 text-emerald-700" },
  failed: { icon: XCircle, color: "text-destructive", badge: "bg-destructive/10 text-destructive" },
};

const templateStatusBadge: Record<string, string> = {
  draft: "bg-muted text-muted-foreground",
  pending: "bg-amber-500/10 text-amber-600",
  approved: "bg-green-500/10 text-green-600",
  rejected: "bg-destructive/10 text-destructive",
};

const PAGE_SIZE = 15;

export default function AdminMessaging() {
  const [providers, setProviders] = useState<MockProvider[]>(initialProviders);
  const [messages, setMessages] = useState<MockWhatsAppMessage[]>(initialMessages);
  const [templates, setTemplates] = useState<MockTemplate[]>(initialTemplates);
  const [activeTab, setActiveTab] = useState("messages");

  // Message filters
  const [msgSearch, setMsgSearch] = useState("");
  const [msgStatusFilter, setMsgStatusFilter] = useState("all");
  const [msgDirFilter, setMsgDirFilter] = useState("all");
  const [msgPage, setMsgPage] = useState(1);

  // Template modal
  const [templateModal, setTemplateModal] = useState(false);
  const [editTemplate, setEditTemplate] = useState<MockTemplate | null>(null);
  const [tplForm, setTplForm] = useState({ name: "", body_text: "", category: "utility" as MockTemplate["category"], header_text: "", footer_text: "" });

  // Provider config modal
  const [providerModal, setProviderModal] = useState<MockProvider | null>(null);

  // Send message modal
  const [sendModal, setSendModal] = useState(false);
  const [sendForm, setSendForm] = useState({ phone: "", template: "", message: "" });
  const [sending, setSending] = useState(false);

  // Stats
  const stats = useMemo(() => {
    const total = messages.length;
    const sent = messages.filter((m) => m.status === "sent" || m.status === "delivered" || m.status === "read").length;
    const failed = messages.filter((m) => m.status === "failed").length;
    const delivered = messages.filter((m) => m.status === "delivered" || m.status === "read").length;
    const readRate = delivered > 0 ? Math.round((messages.filter((m) => m.status === "read").length / delivered) * 100) : 0;
    return { total, sent, failed, deliveryRate: total > 0 ? Math.round((delivered / total) * 100) : 0, readRate };
  }, [messages]);

  // Filtered messages
  const filteredMessages = useMemo(() => {
    return messages.filter((m) => {
      if (msgStatusFilter !== "all" && m.status !== msgStatusFilter) return false;
      if (msgDirFilter !== "all" && m.direction !== msgDirFilter) return false;
      if (msgSearch) {
        const q = msgSearch.toLowerCase();
        return m.candidate_name.toLowerCase().includes(q) || m.phone_e164.includes(q) || m.message_body.toLowerCase().includes(q);
      }
      return true;
    });
  }, [messages, msgSearch, msgStatusFilter, msgDirFilter]);

  const totalPages = Math.ceil(filteredMessages.length / PAGE_SIZE);
  const pagedMessages = filteredMessages.slice((msgPage - 1) * PAGE_SIZE, msgPage * PAGE_SIZE);

  function toggleProvider(id: string) {
    setProviders((prev) => prev.map((p) => (p.id === id ? { ...p, is_active: !p.is_active } : p)));
    toast({ title: "Provider status updated" });
  }

  function setPrimary(id: string) {
    setProviders((prev) => prev.map((p) => ({ ...p, is_primary: p.id === id })));
    toast({ title: "Primary provider updated" });
  }

  function handleSend() {
    setSending(true);
    setTimeout(() => {
      const newMsg: MockWhatsAppMessage = {
        id: `msg-${Date.now()}`,
        provider_name: providers.find((p) => p.is_primary)?.name || "Meta Cloud API",
        direction: "outbound",
        phone_e164: sendForm.phone,
        candidate_name: "Manual Send",
        message_body: sendForm.message || `[Template: ${sendForm.template}]`,
        template_name: sendForm.template || null,
        status: Math.random() > 0.1 ? "sent" : "failed",
        created_at: new Date().toISOString(),
        sent_at: new Date().toISOString(),
        delivered_at: null,
        read_at: null,
        error_message: null,
      };
      setMessages((prev) => [newMsg, ...prev]);
      setSending(false);
      setSendModal(false);
      setSendForm({ phone: "", template: "", message: "" });
      toast({ title: newMsg.status === "sent" ? "Message sent ✓" : "Message failed", variant: newMsg.status === "sent" ? "default" : "destructive" });
    }, 1200);
  }

  function saveTemplate() {
    if (editTemplate) {
      setTemplates((prev) => prev.map((t) => (t.id === editTemplate.id ? { ...t, ...tplForm, updated_at: new Date().toISOString() } : t)));
      toast({ title: "Template updated" });
    } else {
      const newTpl: MockTemplate = {
        id: `tpl-${Date.now()}`,
        name: tplForm.name.toLowerCase().replace(/\s+/g, "_"),
        language: "en",
        category: tplForm.category,
        body_text: tplForm.body_text,
        header_text: tplForm.header_text || null,
        footer_text: tplForm.footer_text || null,
        variables: (tplForm.body_text.match(/\{\{(\w+)\}\}/g) || []).map((v) => v.replace(/[{}]/g, "")),
        status: "draft",
        created_at: new Date().toISOString(),
      };
      setTemplates((prev) => [newTpl, ...prev]);
      toast({ title: "Template created" });
    }
    setTemplateModal(false);
    setEditTemplate(null);
    setTplForm({ name: "", body_text: "", category: "utility", header_text: "", footer_text: "" });
  }

  function deleteTemplate(id: string) {
    setTemplates((prev) => prev.filter((t) => t.id !== id));
    toast({ title: "Template deleted" });
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Messaging Center</h1>
          <p className="text-sm text-muted-foreground">Manage WhatsApp providers, messages, and templates</p>
        </div>
        <Button className="gap-2" onClick={() => setSendModal(true)}>
          <Send className="h-4 w-4" /> Send Message
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: "Total Messages", value: stats.total, icon: MessageSquare },
          { label: "Sent", value: stats.sent, icon: Send },
          { label: "Failed", value: stats.failed, icon: XCircle },
          { label: "Delivery Rate", value: `${stats.deliveryRate}%`, icon: CheckCircle2 },
          { label: "Read Rate", value: `${stats.readRate}%`, icon: Eye },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <s.icon className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{s.label}</span>
              </div>
              <p className="text-xl font-bold text-foreground">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="messages">Message Logs</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="providers">Providers</TabsTrigger>
        </TabsList>

        {/* Messages Tab */}
        <TabsContent value="messages" className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search name, phone, message…" value={msgSearch} onChange={(e) => { setMsgSearch(e.target.value); setMsgPage(1); }} className="pl-9" />
            </div>
            <Select value={msgStatusFilter} onValueChange={(v) => { setMsgStatusFilter(v); setMsgPage(1); }}>
              <SelectTrigger className="w-[140px]"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="queued">Queued</SelectItem>
                <SelectItem value="sent">Sent</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="read">Read</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={msgDirFilter} onValueChange={(v) => { setMsgDirFilter(v); setMsgPage(1); }}>
              <SelectTrigger className="w-[140px]"><SelectValue placeholder="Direction" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="outbound">Outbound</SelectItem>
                <SelectItem value="inbound">Inbound</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-8"></TableHead>
                  <TableHead>Candidate</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead>Template</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pagedMessages.map((msg) => {
                  const sc = statusConfig[msg.status];
                  const StatusIcon = sc.icon;
                  return (
                    <TableRow key={msg.id}>
                      <TableCell>
                        {msg.direction === "inbound"
                          ? <ArrowDownLeft className="h-4 w-4 text-blue-500" />
                          : <ArrowUpRight className="h-4 w-4 text-green-500" />}
                      </TableCell>
                      <TableCell className="font-medium text-sm">{msg.candidate_name}</TableCell>
                      <TableCell className="text-xs font-mono text-muted-foreground">{msg.phone_e164}</TableCell>
                      <TableCell className="text-xs max-w-[250px] truncate">{msg.message_body}</TableCell>
                      <TableCell className="text-xs">
                        {msg.template_name ? (
                          <Badge variant="outline" className="text-[10px]">{msg.template_name}</Badge>
                        ) : <span className="text-muted-foreground">—</span>}
                      </TableCell>
                      <TableCell>
                        <Badge className={`text-[10px] gap-1 ${sc.badge}`}>
                          <StatusIcon className={`h-3 w-3 ${sc.color}`} />
                          {msg.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {new Date(msg.created_at).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">{filteredMessages.length} messages</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled={msgPage <= 1} onClick={() => setMsgPage((p) => p - 1)}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm">{msgPage} / {totalPages || 1}</span>
              <Button variant="outline" size="sm" disabled={msgPage >= totalPages} onClick={() => setMsgPage((p) => p + 1)}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => { setEditTemplate(null); setTplForm({ name: "", body_text: "", category: "utility", header_text: "", footer_text: "" }); setTemplateModal(true); }}>
              <Plus className="h-4 w-4 mr-1" /> New Template
            </Button>
          </div>

          <div className="grid gap-3">
            {templates.map((tpl) => (
              <Card key={tpl.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="font-semibold text-sm text-foreground">{tpl.name}</span>
                        <Badge className={`text-[10px] ${templateStatusBadge[tpl.status]}`}>{tpl.status}</Badge>
                        <Badge variant="outline" className="text-[10px]">{tpl.category}</Badge>
                        <Badge variant="outline" className="text-[10px]">{tpl.language}</Badge>
                      </div>
                      {tpl.header_text && <p className="text-xs font-medium text-foreground mb-1">{tpl.header_text}</p>}
                      <p className="text-xs text-muted-foreground">{tpl.body_text}</p>
                      {tpl.footer_text && <p className="text-[10px] text-muted-foreground mt-1 italic">{tpl.footer_text}</p>}
                      {tpl.variables.length > 0 && (
                        <div className="flex gap-1 mt-2">
                          {tpl.variables.map((v) => (
                            <Badge key={v} variant="secondary" className="text-[10px]">{`{{${v}}}`}</Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => {
                        setEditTemplate(tpl);
                        setTplForm({ name: tpl.name, body_text: tpl.body_text, category: tpl.category, header_text: tpl.header_text || "", footer_text: tpl.footer_text || "" });
                        setTemplateModal(true);
                      }}>Edit</Button>
                      <Button variant="ghost" size="sm" className="text-destructive" onClick={() => deleteTemplate(tpl.id)}>Delete</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Providers Tab */}
        <TabsContent value="providers" className="space-y-4">
          {providers.map((prov) => (
            <Card key={prov.id}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-foreground">{prov.name}</h3>
                    <p className="text-xs text-muted-foreground capitalize">{prov.provider_type.replace("_", " ")}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {prov.is_primary && <Badge className="bg-primary/10 text-primary text-[10px]">Primary</Badge>}
                    <Badge className={prov.is_active ? "bg-green-500/10 text-green-600" : "bg-muted text-muted-foreground"} >
                      {prov.is_active ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {Object.entries(prov.config).map(([k, v]) => (
                    <div key={k}>
                      <span className="text-[10px] text-muted-foreground capitalize">{k.replace(/_/g, " ")}</span>
                      <p className="text-xs font-mono text-foreground">{v}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Switch checked={prov.is_active} onCheckedChange={() => toggleProvider(prov.id)} />
                  {!prov.is_primary && (
                    <Button variant="outline" size="sm" onClick={() => setPrimary(prov.id)}>Set as Primary</Button>
                  )}
                  <Button variant="outline" size="sm" onClick={() => setProviderModal(prov)}>
                    <Settings className="h-3 w-3 mr-1" /> Configure
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Send Message Modal */}
      <Dialog open={sendModal} onOpenChange={setSendModal}>
        <DialogContent>
          <DialogHeader><DialogTitle>Send WhatsApp Message</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium">Phone (E.164)</label>
              <Input placeholder="+971501234567" value={sendForm.phone} onChange={(e) => setSendForm((p) => ({ ...p, phone: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs font-medium">Template (optional)</label>
              <Select value={sendForm.template} onValueChange={(v) => setSendForm((p) => ({ ...p, template: v }))}>
                <SelectTrigger><SelectValue placeholder="Select template…" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No template</SelectItem>
                  {templates.filter((t) => t.status === "approved").map((t) => (
                    <SelectItem key={t.id} value={t.name}>{t.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium">Message body</label>
              <Textarea placeholder="Type message…" rows={3} value={sendForm.message} onChange={(e) => setSendForm((p) => ({ ...p, message: e.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSendModal(false)}>Cancel</Button>
            <Button onClick={handleSend} disabled={!sendForm.phone || sending}>
              {sending ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : <Send className="h-4 w-4 mr-1" />} Send
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Template Modal */}
      <Dialog open={templateModal} onOpenChange={setTemplateModal}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editTemplate ? "Edit Template" : "New Template"}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium">Name</label>
              <Input value={tplForm.name} onChange={(e) => setTplForm((p) => ({ ...p, name: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs font-medium">Category</label>
              <Select value={tplForm.category} onValueChange={(v: MockTemplate["category"]) => setTplForm((p) => ({ ...p, category: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="utility">Utility</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="authentication">Authentication</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium">Header</label>
              <Input value={tplForm.header_text} onChange={(e) => setTplForm((p) => ({ ...p, header_text: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs font-medium">Body (use {"{{var}}"} for variables)</label>
              <Textarea rows={4} value={tplForm.body_text} onChange={(e) => setTplForm((p) => ({ ...p, body_text: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs font-medium">Footer</label>
              <Input value={tplForm.footer_text} onChange={(e) => setTplForm((p) => ({ ...p, footer_text: e.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setTemplateModal(false)}>Cancel</Button>
            <Button onClick={saveTemplate} disabled={!tplForm.name || !tplForm.body_text}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Provider Config Modal */}
      <Dialog open={!!providerModal} onOpenChange={() => setProviderModal(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Configure: {providerModal?.name}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            {providerModal && Object.entries(providerModal.config).map(([k, v]) => (
              <div key={k}>
                <label className="text-xs font-medium capitalize">{k.replace(/_/g, " ")}</label>
                <Input value={v} readOnly className="font-mono text-sm" />
              </div>
            ))}
            <p className="text-xs text-muted-foreground">Provider credentials are managed via backend secrets. Contact your admin to update.</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setProviderModal(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
