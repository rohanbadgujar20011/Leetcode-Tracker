import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProblemService } from '../services/api.js';
import toast from 'react-hot-toast';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function ViewProblemPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await ProblemService.get(id);
        setData(res);
      } catch {
        toast.error('Failed to load');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!data) return <div>Not found</div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">#{data.problemNumber} • {data.title}</h1>
        <div className="flex items-center gap-2">
          <span className={`badge ${data.difficulty === 'easy' ? 'badge-easy' : data.difficulty === 'medium' ? 'badge-medium' : 'badge-hard'}`}>{data.difficulty}</span>
          <Link to={`/edit/${data._id}`} className="btn btn-outline">Edit</Link>
          <button className="btn btn-secondary" onClick={() => downloadSinglePDF(data)}>Download</button>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 space-y-4">
          <div className="card p-4">
            <h3 className="font-semibold mb-2">Notes</h3>
            {data.notes ? (
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || '');
                    return !inline && match ? (
                      <SyntaxHighlighter style={oneDark} language={match[1]} PreTag="div" {...props}>
                        {String(children).replace(/\n$/, '')}
                      </SyntaxHighlighter>
                    ) : (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {data.notes}
              </ReactMarkdown>
            ) : (
              <p className="text-sm text-slate-600 dark:text-slate-300">No notes</p>
            )}
          </div>
          <div className="space-y-3">
            {data.solutions?.length ? (
              data.solutions.map((s, idx) => (
                <div key={idx} className="card p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">Solution: {s.language || 'Unknown'}</h3>
                  </div>
                  <SyntaxHighlighter language={(s.language || '').toLowerCase()} style={oneDark}>
                    {s.code || ''}
                  </SyntaxHighlighter>
                </div>
              ))
            ) : (
              <div className="card p-4">
                <p className="text-sm text-slate-600 dark:text-slate-300">No solutions added</p>
              </div>
            )}
          </div>
        </div>
        <aside className="space-y-3">
          <div className="card p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Solved</span>
              <span className="font-medium">{data.solved ? 'Yes' : 'No'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Needs Review</span>
              <span className="font-medium">{data.needsReview ? 'Yes' : 'No'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Date Solved</span>
              <span className="font-medium">{data.dateSolved ? new Date(data.dateSolved).toLocaleDateString() : '-'}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function downloadSinglePDF(data) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text(`Problem #${data.problemNumber} - ${data.title}`, 14, 18);
  doc.setFontSize(11);
  doc.text(`Difficulty: ${data.difficulty}    Solved: ${data.solved ? 'Yes' : 'No'}    Needs Review: ${data.needsReview ? 'Yes' : 'No'}`, 14, 26);
  doc.text(`Date: ${data.dateSolved ? new Date(data.dateSolved).toLocaleDateString() : '-'}`, 14, 32);

  let y = 40;
  doc.setFontSize(12);
  doc.text('Notes', 14, y);
  y += 4;
  const notesText = (data.notes || '').replace(/<[^>]*>/g, '');
  const split = doc.splitTextToSize(notesText || 'No notes', 180);
  doc.text(split, 14, y);
  y = doc.lastAutoTable ? doc.lastAutoTable.finalY + 8 : y + split.length * 6 + 8;

  doc.text('Solutions', 14, y);
  y += 4;
  autoTable(doc, {
    startY: y,
    head: [['Language', 'Code']],
    body: (data.solutions || []).map((s) => [s.language || '-', (s.code || '').slice(0, 500)]),
    styles: { fontSize: 9 },
    columnStyles: { 1: { cellWidth: 140 } },
    theme: 'striped',
  });

  doc.save(`problem-${data.problemNumber}.pdf`);
}


