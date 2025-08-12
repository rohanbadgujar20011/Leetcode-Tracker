import { useEffect, useState } from 'react';
import { ProblemService } from '../services/api.js';
import { PieChart, Pie, ResponsiveContainer, Cell, Legend, Tooltip } from 'recharts';

const COLORS_SOLVED = ['#10b981', '#94a3b8'];
const COLORS_REVIEW = ['#7c3aed', '#94a3b8'];
const COLORS_LANG = ['#0ea5e9', '#f59e0b', '#ef4444', '#22c55e', '#8b5cf6', '#14b8a6', '#f97316', '#e11d48', '#6366f1'];

export default function DashboardCharts({ refreshKey = 0 }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await ProblemService.stats();
        setData(res);
      } finally {
        setLoading(false);
      }
    })();
  }, [refreshKey]);

  if (loading) return null;
  if (!data) return null;

  const solvedData = [
    { name: 'Solved', value: data.solved.true },
    { name: 'Unsolved', value: data.solved.false },
  ];
  const reviewData = [
    { name: 'Needs Review', value: data.review.true },
    { name: 'No Review', value: data.review.false },
  ];
  const languageData = data.language.map((x, i) => ({ name: x.language || 'unknown', value: x.count, color: COLORS_LANG[i % COLORS_LANG.length] }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="card p-4">
        <h3 className="font-semibold mb-2">Solved</h3>
        <div className="h-56">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={solvedData} dataKey="value" nameKey="name" outerRadius={80}>
                {solvedData.map((entry, index) => (
                  <Cell key={`s-${index}`} fill={COLORS_SOLVED[index % COLORS_SOLVED.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card p-4">
        <h3 className="font-semibold mb-2">Review</h3>
        <div className="h-56">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={reviewData} dataKey="value" nameKey="name" outerRadius={80}>
                {reviewData.map((entry, index) => (
                  <Cell key={`r-${index}`} fill={COLORS_REVIEW[index % COLORS_REVIEW.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card p-4 md:col-span-1">
        <h3 className="font-semibold mb-2">Languages</h3>
        <div className="h-56">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={languageData} dataKey="value" nameKey="name" outerRadius={80}>
                {languageData.map((entry, index) => (
                  <Cell key={`l-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}


