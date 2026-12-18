import { useState } from "react";
import { Trash2, Download, Search } from "lucide-react";
import { MOCK_PROJECTS } from "../../data/mockData";
import { useToast } from "../../context/ToastContext";

export default function ProjectsPage() {
  const { addToast } = useToast();
  const [projects, setProjects] = useState(MOCK_PROJECTS);
  const [query, setQuery] = useState("");

  const filtered = projects.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) || p.tool.toLowerCase().includes(query.toLowerCase())
  );

  const handleDelete = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    addToast("Project removed from history", "info");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">My Projects</h1>
          <p className="mt-1 text-sm text-ink-muted">Manage your edited and converted images.</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-ink-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-lg border border-ink-border bg-canvas-surface pl-9 pr-3 py-2 text-sm focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-ink-border bg-canvas-surface p-12 text-center text-sm text-ink-muted">
          No projects found.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((p) => (
            <div key={p.id} className="overflow-hidden rounded-xl border border-ink-border bg-canvas-surface">
              <img src={p.thumbnail} alt={p.name} className="h-40 w-full object-cover bg-canvas-low" />
              <div className="p-4">
                <p className="truncate text-sm font-semibold text-ink">{p.name}</p>
                <p className="mt-1 text-xs text-ink-muted">{p.tool}</p>
                <div className="mt-3 flex items-center justify-between">
                  <a
                    href={p.thumbnail}
                    download={p.name}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    <Download className="h-3.5 w-3.5" /> Download
                  </a>
                  <button onClick={() => handleDelete(p.id)} className="text-ink-muted hover:text-danger">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
