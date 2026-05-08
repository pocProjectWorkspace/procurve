import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

// ─── Stats ────────────────────────────────────────────────────
export function useAdminStats() {
  return useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const [jobsRes, profilesRes, workflowsRes, auditRes] = await Promise.all([
        supabase.from("jobs").select("id", { count: "exact", head: true }).eq("status", "open"),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("workflows").select("id", { count: "exact", head: true }).eq("is_enabled", true),
        supabase.from("audit_logs").select("id", { count: "exact", head: true }),
      ]);
      return {
        openRequisitions: jobsRes.count ?? 0,
        activeUsers: profilesRes.count ?? 0,
        activeWorkflows: workflowsRes.count ?? 0,
        auditEvents: auditRes.count ?? 0,
      };
    },
  });
}

// ─── Admin Tasks ──────────────────────────────────────────────
export function useAdminTasks() {
  return useQuery({
    queryKey: ["admin-tasks"],
    queryFn: async () => {
      const today = new Date().toISOString().split("T")[0];
      const { data, error } = await supabase
        .from("admin_tasks")
        .select("*")
        .eq("status", "pending")
        .lte("due_at", today + "T23:59:59Z")
        .order("due_at", { ascending: true })
        .limit(10);
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useCompleteTask() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (taskId: string) => {
      const { error } = await supabase.from("admin_tasks").update({ status: "done" }).eq("id", taskId);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-tasks"] });
      toast({ title: "Task completed" });
    },
  });
}

// ─── Users ────────────────────────────────────────────────────
export function useUsers() {
  return useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => {
      const { data: profiles, error: pErr } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });
      if (pErr) throw pErr;
      const { data: roles, error: rErr } = await supabase.from("user_roles").select("*");
      if (rErr) throw rErr;
      const roleMap = new Map<string, string>();
      (roles ?? []).forEach((r) => roleMap.set(r.user_id, r.role));
      return (profiles ?? []).map((p) => ({
        ...p,
        role: roleMap.get(p.user_id) ?? "candidate",
      }));
    },
  });
}

export function useChangeRole() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async ({ userId, newRole }: { userId: string; newRole: string }) => {
      const { error } = await supabase
        .from("user_roles")
        .update({ role: newRole as any })
        .eq("user_id", userId);
      if (error) throw error;
      // Audit log
      await supabase.from("audit_logs").insert({
        action_type: "role_change",
        entity_type: "user",
        entity_id: userId,
        performed_by_user_id: (await supabase.auth.getUser()).data.user?.id,
        performed_by_role: "admin",
        severity: "medium",
        new_value_json: { role: newRole },
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-users"] });
      toast({ title: "Role updated" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });
}

// ─── Audit Logs ───────────────────────────────────────────────
export function useAuditLogs(filters?: { action?: string; severity?: string; limit?: number }) {
  return useQuery({
    queryKey: ["admin-audit-logs", filters],
    queryFn: async () => {
      let q = supabase.from("audit_logs").select("*").order("created_at", { ascending: false });
      if (filters?.action && filters.action !== "all") q = q.eq("action_type", filters.action);
      if (filters?.severity && filters.severity !== "all") q = q.eq("severity", filters.severity);
      q = q.limit(filters?.limit ?? 100);
      const { data, error } = await q;
      if (error) throw error;
      return data ?? [];
    },
  });
}

// ─── Workflows ────────────────────────────────────────────────
export function useWorkflows() {
  return useQuery({
    queryKey: ["admin-workflows"],
    queryFn: async () => {
      const { data, error } = await supabase.from("workflows").select("*").order("created_at");
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useWorkflowRuns(workflowId?: string) {
  return useQuery({
    queryKey: ["admin-workflow-runs", workflowId],
    enabled: !!workflowId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("workflow_runs")
        .select("*")
        .eq("workflow_id", workflowId!)
        .order("created_at", { ascending: false })
        .limit(20);
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useToggleWorkflow() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async ({ id, enabled }: { id: string; enabled: boolean }) => {
      const { error } = await supabase.from("workflows").update({ is_enabled: enabled, updated_at: new Date().toISOString() }).eq("id", id);
      if (error) throw error;
      await supabase.from("audit_logs").insert({
        action_type: enabled ? "workflow_enable" : "workflow_disable",
        entity_type: "workflow",
        entity_id: id,
        performed_by_user_id: (await supabase.auth.getUser()).data.user?.id,
        performed_by_role: "admin",
        severity: "info",
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-workflows"] });
      toast({ title: "Workflow updated" });
    },
  });
}

export function useRetryWorkflowRun() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (workflowId: string) => {
      const { error } = await supabase.from("workflow_runs").insert({ workflow_id: workflowId, status: "running" });
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-workflow-runs"] });
      toast({ title: "Workflow run retried" });
    },
  });
}

// ─── AI Usage ─────────────────────────────────────────────────
export function useAIUsage() {
  return useQuery({
    queryKey: ["admin-ai-usage"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("ai_usage_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw error;
      return data ?? [];
    },
  });
}

// ─── AI Settings ──────────────────────────────────────────────
export function useAISettings() {
  return useQuery({
    queryKey: ["admin-ai-settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("ai_settings").select("*").order("key");
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useUpdateAISetting() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async ({ key, value }: { key: string; value: any }) => {
      const { error } = await supabase
        .from("ai_settings")
        .update({ value, updated_at: new Date().toISOString() })
        .eq("key", key);
      if (error) throw error;
      await supabase.from("audit_logs").insert({
        action_type: "setting_update",
        entity_type: "ai_settings",
        entity_id: key,
        performed_by_user_id: (await supabase.auth.getUser()).data.user?.id,
        performed_by_role: "admin",
        severity: "info",
        new_value_json: value,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-ai-settings"] });
      toast({ title: "Setting saved" });
    },
  });
}

// ─── Integrations ─────────────────────────────────────────────
export function useIntegrations() {
  return useQuery({
    queryKey: ["admin-integrations"],
    queryFn: async () => {
      const { data, error } = await supabase.from("integrations").select("*").order("name");
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useRecheckIntegration() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("integrations")
        .update({ last_checked_at: new Date().toISOString(), updated_at: new Date().toISOString() })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-integrations"] });
      toast({ title: "Integration rechecked" });
    },
  });
}

// ─── Compliance Settings ──────────────────────────────────────
export function useComplianceSettings() {
  return useQuery({
    queryKey: ["admin-compliance"],
    queryFn: async () => {
      const { data, error } = await supabase.from("compliance_settings").select("*").limit(1).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useUpdateCompliance() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (updates: { data_retention_days?: number; export_requires_approval?: boolean; id: string }) => {
      const { id, ...rest } = updates;
      const { error } = await supabase.from("compliance_settings").update({ ...rest, updated_at: new Date().toISOString() }).eq("id", id);
      if (error) throw error;
      await supabase.from("audit_logs").insert({
        action_type: "compliance_update",
        entity_type: "compliance_settings",
        entity_id: id,
        performed_by_user_id: (await supabase.auth.getUser()).data.user?.id,
        performed_by_role: "admin",
        severity: "medium",
        new_value_json: rest,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-compliance"] });
      toast({ title: "Compliance settings updated" });
    },
  });
}

// ─── Bias Rules ───────────────────────────────────────────────
export function useBiasRules() {
  return useQuery({
    queryKey: ["admin-bias-rules"],
    queryFn: async () => {
      const { data, error } = await supabase.from("bias_rules").select("*").order("created_at");
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useToggleBiasRule() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async ({ id, enabled }: { id: string; enabled: boolean }) => {
      const { error } = await supabase.from("bias_rules").update({ is_enabled: enabled, updated_at: new Date().toISOString() }).eq("id", id);
      if (error) throw error;
      await supabase.from("audit_logs").insert({
        action_type: enabled ? "bias_rule_enable" : "bias_rule_disable",
        entity_type: "bias_rules",
        entity_id: id,
        performed_by_user_id: (await supabase.auth.getUser()).data.user?.id,
        performed_by_role: "admin",
        severity: "info",
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-bias-rules"] });
      toast({ title: "Bias rule updated" });
    },
  });
}

export function useUpdateBiasThreshold() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async ({ id, threshold }: { id: string; threshold: number }) => {
      const { error } = await supabase.from("bias_rules").update({ threshold, updated_at: new Date().toISOString() }).eq("id", id);
      if (error) throw error;
      await supabase.from("audit_logs").insert({
        action_type: "bias_threshold_update",
        entity_type: "bias_rules",
        entity_id: id,
        performed_by_user_id: (await supabase.auth.getUser()).data.user?.id,
        performed_by_role: "admin",
        severity: "medium",
        new_value_json: { threshold },
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-bias-rules"] });
      toast({ title: "Threshold updated" });
    },
  });
}

// ─── Admin Notifications ─────────────────────────────────────
export function useAdminNotifications() {
  return useQuery({
    queryKey: ["admin-notifications"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(20);
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useMarkNotificationRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("notifications").update({ read: true }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-notifications"] });
    },
  });
}
