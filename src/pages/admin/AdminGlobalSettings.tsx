import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Cog, Save } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import {
  initialGlobalSettings, timezoneOptions, localeOptions,
  dateFormatOptions, currencyOptions, type GlobalSettings,
} from "@/data/adminMock/settings";

export default function AdminGlobalSettings() {
  const [form, setForm] = useState<GlobalSettings>({ ...initialGlobalSettings });

  function handleSave() {
    toast({ title: "Settings saved", description: "Global settings updated successfully." });
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Global Settings</h1>
        <p className="text-sm text-muted-foreground">System-wide configuration and preferences</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Cog className="h-4 w-4 text-primary" /> Regional
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Timezone</label>
              <Select value={form.timezone} onValueChange={(v) => setForm((p) => ({ ...p, timezone: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {timezoneOptions.map((tz) => <SelectItem key={tz} value={tz}>{tz}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Locale</label>
              <Select value={form.locale} onValueChange={(v) => setForm((p) => ({ ...p, locale: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {localeOptions.map((l) => <SelectItem key={l.value} value={l.value}>{l.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Date Format</label>
              <Select value={form.dateFormat} onValueChange={(v) => setForm((p) => ({ ...p, dateFormat: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {dateFormatOptions.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Currency</label>
              <Select value={form.currency} onValueChange={(v) => setForm((p) => ({ ...p, currency: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {currencyOptions.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-muted-foreground">Email Notifications</label>
              <Switch checked={form.emailNotifications} onCheckedChange={(v) => setForm((p) => ({ ...p, emailNotifications: v }))} />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-muted-foreground">SMS Notifications</label>
              <Switch checked={form.smsNotifications} onCheckedChange={(v) => setForm((p) => ({ ...p, smsNotifications: v }))} />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-muted-foreground">WhatsApp Notifications</label>
              <Switch checked={form.whatsappNotifications} onCheckedChange={(v) => setForm((p) => ({ ...p, whatsappNotifications: v }))} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Button onClick={handleSave} className="gap-1">
        <Save className="h-3.5 w-3.5" /> Save Settings
      </Button>
    </motion.div>
  );
}
