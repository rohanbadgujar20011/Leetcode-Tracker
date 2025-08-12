import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProblemForm from '../components/ProblemForm.jsx';
import { ProblemService } from '../services/api.js';
import toast from 'react-hot-toast';

export default function EditProblemPage() {
  const { id } = useParams();
  const navigate = useNavigate();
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
      <h1 className="text-xl font-semibold">Edit Problem</h1>
      <div className="card p-4">
        <ProblemForm initial={data} onSaved={(p) => navigate(`/view/${p._id}`)} />
      </div>
    </div>
  );
}


