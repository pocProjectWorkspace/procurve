import { useState, useMemo } from "react";
import { mockCandidates } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { formatTierLabel } from "@/lib/formatters";
import { motion } from "framer-motion";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

const tierBadge: Record<string, string> = {
  platinum: "bg-teal/15 text-teal border border-teal/30",
  gold: "bg-gold/15 text-gold border border-gold/30",
  silver: "bg-silver/15 text-silver border border-silver/30",
  unscored: "bg-muted text-muted-foreground",
};

const stageLabels: Record<string, string> = {
  applied: "Applied",
  screened: "AI Screened",
  interview_1: "Interview 1",
  interview_2: "Interview 2",
  hr_round: "HR Round",
  offer: "Offer",
  hired: "Hired",
  rejected: "Rejected",
};

const PAGE_SIZE = 10;

export default function CandidateTable() {
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    return mockCandidates.filter(c => {
      const matchSearch = !search || 
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase());
      const matchStage = stageFilter === "all" || c.stage === stageFilter;
      const matchRole = roleFilter === "all" || c.role === roleFilter;
      return matchSearch && matchStage && matchRole;
    });
  }, [search, stageFilter, roleFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const roles = [...new Set(mockCandidates.map(c => c.role))];

  return (
    <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
      <div className="border-b border-border px-5 py-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Candidates ({filtered.length})</h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(0); }}
              className="h-8 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50"
            />
          </div>
          <select
            value={stageFilter}
            onChange={e => { setStageFilter(e.target.value); setPage(0); }}
            className="h-8 rounded-lg border border-border bg-background px-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50"
          >
            <option value="all">All Stages</option>
            {Object.entries(stageLabels).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
          <select
            value={roleFilter}
            onChange={e => { setRoleFilter(e.target.value); setPage(0); }}
            className="h-8 rounded-lg border border-border bg-background px-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50"
          >
            <option value="all">All Roles</option>
            {roles.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-5 py-2.5 text-xs font-medium text-muted-foreground">Candidate</th>
              <th className="px-5 py-2.5 text-xs font-medium text-muted-foreground">Role</th>
              <th className="px-5 py-2.5 text-xs font-medium text-muted-foreground">Score</th>
              <th className="px-5 py-2.5 text-xs font-medium text-muted-foreground">Stage</th>
              <th className="px-5 py-2.5 text-xs font-medium text-muted-foreground">Source</th>
              <th className="px-5 py-2.5 text-xs font-medium text-muted-foreground">Applied</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paged.map((c, i) => (
              <motion.tr
                key={c.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.02 }}
                className="hover:bg-muted/30 transition-colors cursor-pointer"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {c.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{c.name}</p>
                      <p className="text-xs text-muted-foreground">{c.experience}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-muted-foreground text-xs">{c.role}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-foreground">{c.score}</span>
                    <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase", tierBadge[c.tier])}>
                      {formatTierLabel(c.tier)}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-3 text-xs text-muted-foreground">{stageLabels[c.stage]}</td>
                <td className="px-5 py-3 text-xs text-muted-foreground">{c.source}</td>
                <td className="px-5 py-3 text-xs text-muted-foreground">{c.appliedAt}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-border px-5 py-3">
          <p className="text-xs text-muted-foreground">
            Showing {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(p => Math.max(0, p - 1))}
              disabled={page === 0}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-border hover:bg-muted disabled:opacity-30 transition-colors"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              const pageNum = page < 3 ? i : page > totalPages - 4 ? totalPages - 5 + i : page - 2 + i;
              if (pageNum < 0 || pageNum >= totalPages) return null;
              return (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-lg text-xs font-medium transition-colors",
                    pageNum === page ? "bg-primary text-primary-foreground" : "border border-border hover:bg-muted"
                  )}
                >
                  {pageNum + 1}
                </button>
              );
            })}
            <button
              onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-border hover:bg-muted disabled:opacity-30 transition-colors"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
