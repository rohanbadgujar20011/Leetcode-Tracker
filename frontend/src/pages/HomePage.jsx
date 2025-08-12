import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProblemService } from '../services/api.js';
import toast from 'react-hot-toast';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import DashboardCharts from '../components/DashboardCharts.jsx';
import ProgressReportButton from '../components/ProgressReportButton.jsx';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [solved, setSolved] = useState('');
  const [needsReview, setNeedsReview] = useState('');
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [data, setData] = useState({ items: [], total: 0, page: 1, limit });
  const [loading, setLoading] = useState(false);
  const [confirm, setConfirm] = useState({ open: false, id: null });
  const [refreshKey, setRefreshKey] = useState(0);

  const params = useMemo(() => {
    const p = { page, limit };
    if (query) p.q = query;
    if (difficulty) p.difficulty = difficulty;
    if (solved) p.solved = solved;
    if (needsReview) p.needsReview = needsReview;
    return p;
  }, [page, limit, query, difficulty, solved, needsReview]);

  const fetchList = async () => {
    setLoading(true);
    try {
      const res = ProblemService.list(params);
      const result = await res;
      setData(result);
    } catch (e) {
      toast.error('Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.page, params.q, params.difficulty, params.solved, params.needsReview]);

  const handleToggle = async (id, field, value) => {
    try {
      const current = data.items.find((p) => p._id === id);
      if (!current) return;
      await ProblemService.update(id, { [field]: value });
      setData((d) => ({
        ...d,
        items: d.items.map((p) => (p._id === id ? { ...p, [field]: value } : p)),
      }));
      setRefreshKey((k) => k + 1);
    } catch (e) {
      toast.error('Update failed');
    }
  };

  const totalPages = Math.max(1, Math.ceil((data.total || 0) / limit));

  return (
    <div className="space-y-4">
      <DashboardCharts refreshKey={refreshKey} />
      <div className="card p-4 border-0 shadow-[0_10px_40px_rgba(56,189,248,0.15)]">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-sky-500">Filters</h2>
          <ProgressReportButton />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
          <input
            aria-label="Search"
            className="col-span-2 sm:col-span-2 rounded-xl border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-900/60"
            placeholder="Search by number or title"
            value={query}
            onChange={(e) => {
              setPage(1);
              setQuery(e.target.value);
            }}
          />
          <select
            aria-label="Filter by difficulty"
            className="rounded-xl border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-900/60"
            value={difficulty}
            onChange={(e) => {
              setPage(1);
              setDifficulty(e.target.value);
            }}
          >
            <option value="">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          <select
            aria-label="Filter by solved"
            className="rounded-xl border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-900/60"
            value={solved}
            onChange={(e) => {
              setPage(1);
              setSolved(e.target.value);
            }}
          >
            <option value="">All</option>
            <option value="true">Solved</option>
            <option value="false">Unsolved</option>
          </select>
          <select
            aria-label="Filter by needs review"
            className="rounded-xl border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-900/60"
            value={needsReview}
            onChange={(e) => {
              setPage(1);
              setNeedsReview(e.target.value);
            }}
          >
            <option value="">All</option>
            <option value="true">Needs Review</option>
            <option value="false">No Review</option>
          </select>
          <Link to="/add" className="btn btn-primary w-full">Add</Link>
        </div>
      </div>

      <div className="card overflow-hidden border-0 shadow-[0_10px_40px_rgba(16,185,129,0.12)]">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800/60">
              <tr>
                <th className="text-left p-3">Solved</th>
                <th className="text-left p-3">#</th>
                <th className="text-left p-3">Title</th>
                <th className="text-left p-3">Difficulty</th>
                <th className="text-left p-3">Date Solved</th>
                <th className="text-left p-3">Needs Review</th>
                <th className="text-left p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="p-4" colSpan={7}>Loading...</td></tr>
              ) : data.items.length === 0 ? (
                <tr><td className="p-4" colSpan={7}>No results</td></tr>
              ) : (
                data.items.map((p) => (
                  <tr key={p._id} className="border-t border-slate-200 dark:border-slate-800">
                    <td className="p-3">
                      <input
                        aria-label={`Toggle solved for ${p.title}`}
                        type="checkbox"
                        className="rounded"
                        checked={p.solved}
                        onChange={(e) => handleToggle(p._id, 'solved', e.target.checked)}
                      />
                    </td>
                    <td className="p-3 font-medium">{p.problemNumber}</td>
                    <td className="p-3">{p.title}</td>
                    <td className="p-3">
                      <span className={`badge ${p.difficulty === 'easy' ? 'badge-easy' : p.difficulty === 'medium' ? 'badge-medium' : 'badge-hard'}`}>{p.difficulty}</span>
                    </td>
                    <td className="p-3">{p.dateSolved ? new Date(p.dateSolved).toLocaleDateString() : '-'}</td>
                    <td className="p-3">
                      <input
                        aria-label={`Toggle needs review for ${p.title}`}
                        type="checkbox"
                        className="rounded"
                        checked={p.needsReview}
                        onChange={(e) => handleToggle(p._id, 'needsReview', e.target.checked)}
                      />
                    </td>
                    <td className="p-3 space-x-2">
                      <Link className="btn btn-outline" to={`/view/${p._id}`}>View</Link>
                      <Link className="btn btn-outline" to={`/edit/${p._id}`}>Edit</Link>
                      <button className="btn btn-outline" onClick={() => setConfirm({ open: true, id: p._id })}>Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-3">
          <div className="text-xs text-slate-600 dark:text-slate-300">Page {data.page} of {totalPages} • {data.total} total</div>
          <div className="flex gap-2">
            <button className="btn btn-outline" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Prev</button>
            <button className="btn btn-outline" disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>Next</button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirm.open}
        title="Delete problem?"
        description="This action cannot be undone."
        onCancel={() => setConfirm({ open: false, id: null })}
        onConfirm={async () => {
          try {
            await ProblemService.remove(confirm.id);
            toast.success('Deleted');
            setConfirm({ open: false, id: null });
            fetchList();
            setRefreshKey((k) => k + 1);
          } catch {
            toast.error('Delete failed');
          }
        }}
      />
    </div>
  );
}


