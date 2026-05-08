import { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search, ArrowRight, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ownerRequisitions } from "@/data/ownerMockData";

interface JDEntry {
  id: string;
  title: string;
  department: string;
  keywords: string[];
  createdAt: string;
  status: "draft" | "published" | "archived";
  reqId: string;
}

// Derive JD library from requisitions that have JDs generated
const jdLibrary: JDEntry[] = ownerRequisitions
  .filter(r => r.jdGenerated)
  .map(r => ({
    id: r.id,
    title: r.roleTitle,
    department: r.department,
    keywords: [r.experienceLevel, r.employmentType.replace(/_/g, " "), r.location, r.org].filter(Boolean),
    createdAt: r.createdAt,
    status: r.status === "draft" ? "draft" as const : r.status === "closed" ? "archived" as const : "published" as const,
    reqId: r.reqId,
  }));

const statusColors: Record<string, string> = {
  draft: "bg-muted text-muted-foreground",
  published: "bg-accent/20 text-accent",
  archived: "bg-muted text-muted-foreground",
};

const PAGE_SIZE = 10;

export default function OwnerJDLibrary() {
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchInput), 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => { setPage(1); }, [debouncedSearch]);

  const filtered = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    if (!q) return jdLibrary;
    return jdLibrary.filter(jd =>
      jd.title.toLowerCase().includes(q) ||
      jd.department.toLowerCase().includes(q) ||
      jd.reqId.toLowerCase().includes(q) ||
      jd.keywords.some(k => k.toLowerCase().includes(q)) ||
      jd.createdAt.includes(q)
    );
  }, [debouncedSearch]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const resetFilters = () => {
    setSearchInput("");
    setDebouncedSearch("");
    setPage(1);
  };

  return (
    <div className="space-y-6 animate-in overflow-hidden">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-foreground">JD Library</h1>
          <p className="text-muted-foreground">Browse and manage all saved job descriptions · <span className="font-medium">{filtered.length} total</span></p>
        </div>
        <Button onClick={() => navigate("/app/owner/jd-builder")} className="bg-accent text-accent-foreground hover:bg-accent/90 flex-shrink-0">
          <Plus className="h-4 w-4 mr-2" /> Create New JD
        </Button>
      </div>

      <Card className="shadow-card overflow-hidden">
        <CardHeader className="pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search by title, department, keywords, date..." value={searchInput} onChange={e => setSearchInput(e.target.value)} className="pl-9" />
          </div>
        </CardHeader>
        <CardContent>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Search className="h-10 w-10 text-muted-foreground/40 mb-3" />
              <p className="text-lg font-medium text-foreground">No JDs found</p>
              <p className="text-sm text-muted-foreground mt-1">Try adjusting your search</p>
              <Button variant="outline" size="sm" className="mt-4" onClick={resetFilters}>
                <RotateCcw className="h-4 w-4 mr-2" /> Reset
              </Button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Req ID</TableHead>
                      <TableHead>JD Title</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Keywords</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginated.map(jd => (
                      <TableRow key={jd.id}>
                        <TableCell className="font-mono text-xs">{jd.reqId}</TableCell>
                        <TableCell className="font-medium">{jd.title}</TableCell>
                        <TableCell>{jd.department}</TableCell>
                        <TableCell>
                          <div className="flex gap-1 flex-wrap">
                            {jd.keywords.slice(0, 3).map(k => (
                              <Badge key={k} variant="secondary" className="text-[10px]">{k}</Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={statusColors[jd.status] || "bg-muted"}>
                            {jd.status.charAt(0).toUpperCase() + jd.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">{jd.createdAt}</TableCell>
                        <TableCell>
                          <Button size="sm" variant="ghost" title="Open in JD Builder" onClick={() => navigate("/app/owner/jd-builder")}>
                            <ArrowRight className="h-4 w-4 text-accent" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-between pt-4">
                  <p className="text-sm text-muted-foreground">
                    Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
                  </p>
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
                    {Array.from({ length: totalPages }, (_, i) => (
                      <Button key={i + 1} size="sm" variant={page === i + 1 ? "default" : "outline"} onClick={() => setPage(i + 1)}>
                        {i + 1}
                      </Button>
                    ))}
                    <Button size="sm" variant="outline" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Next</Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
