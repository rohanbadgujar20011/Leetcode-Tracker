import { useEffect, useState } from 'react';
import { ProblemService } from '../services/api.js';
import toast from 'react-hot-toast';
import MarkdownHelp from './MarkdownHelp.jsx';
import RichTextEditor from './RichTextEditor.jsx';

const emptySolution = { language: '', code: '' };

export default function ProblemForm({ initial = null, onSaved }) {
  const [form, setForm] = useState(
    initial || {
      problemNumber: '',
      title: '',
      difficulty: 'easy',
      dateSolved: new Date().toISOString().slice(0, 10),
      notes: '',
      solutions: [emptySolution],
      solved: false,
      needsReview: false,
    }
  );

  useEffect(() => {
    if (initial) {
      setForm({
        ...initial,
        dateSolved: initial.dateSolved ? initial.dateSolved.slice(0, 10) : '',
        solutions: initial.solutions?.length ? initial.solutions : [emptySolution],
      });
    }
  }, [initial]);

  const updateField = (name, value) => setForm((f) => ({ ...f, [name]: value }));
  const updateSolution = (index, name, value) => {
    setForm((f) => {
      const next = [...f.solutions];
      next[index] = { ...next[index], [name]: value };
      return { ...f, solutions: next };
    });
  };
  const addSolution = () => setForm((f) => ({ ...f, solutions: [...f.solutions, emptySolution] }));
  const removeSolution = (index) => setForm((f) => ({ ...f, solutions: f.solutions.filter((_, i) => i !== index) }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      problemNumber: Number(form.problemNumber),
      dateSolved: form.dateSolved ? new Date(form.dateSolved) : undefined,
    };
    try {
      if (initial?._id) {
        const res = await ProblemService.update(initial._id, payload);
        toast.success('Updated');
        onSaved?.(res);
      } else {
        const res = await ProblemService.create(payload);
        toast.success('Created');
        onSaved?.(res);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to save');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="problemNumber">Problem Number</label>
          <input
            id="problemNumber"
            type="number"
            className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-transparent"
            value={form.problemNumber}
            onChange={(e) => updateField('problemNumber', e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="title">Title</label>
          <input
            id="title"
            className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-transparent"
            value={form.title}
            onChange={(e) => updateField('title', e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="difficulty">Difficulty</label>
          <select
            id="difficulty"
            className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-transparent"
            value={form.difficulty}
            onChange={(e) => updateField('difficulty', e.target.value)}
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="dateSolved">Date Solved</label>
          <input
            id="dateSolved"
            type="date"
            className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-transparent"
            value={form.dateSolved}
            onChange={(e) => updateField('dateSolved', e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" className="rounded" checked={form.solved} onChange={(e) => updateField('solved', e.target.checked)} />
          Solved
        </label>
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" className="rounded" checked={form.needsReview} onChange={(e) => updateField('needsReview', e.target.checked)} />
          Needs Review
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Notes (Rich text supported)</label>
        <div className="prose dark:prose-invert max-w-none">
          <RichTextEditor value={form.notes} onChange={(val) => updateField('notes', val)} />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Solutions</h3>
          <button type="button" className="btn btn-secondary" onClick={addSolution}>Add Language</button>
        </div>
        {form.solutions.map((sol, idx) => (
          <div key={idx} className="card p-4 space-y-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">Language</label>
                <input
                  className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-transparent"
                  value={sol.language}
                  onChange={(e) => updateSolution(idx, 'language', e.target.value)}
                  placeholder="e.g. JavaScript, Python"
                />
              </div>
              <div className="flex items-end justify-end">
                {form.solutions.length > 1 && (
                  <button type="button" className="btn btn-outline" onClick={() => removeSolution(idx)}>
                    Remove
                  </button>
                )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Code</label>
              <textarea
                rows={8}
                className="w-full font-mono rounded-lg border-slate-300 dark:border-slate-700 bg-transparent"
                value={sol.code}
                onChange={(e) => updateSolution(idx, 'code', e.target.value)}
                placeholder={`Paste ${sol.language || 'your'} solution code...`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-2">
        <button type="submit" className="btn btn-primary">Save</button>
      </div>
    </form>
  );
}


