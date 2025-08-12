import { useNavigate } from 'react-router-dom';
import ProblemForm from '../components/ProblemForm.jsx';

export default function AddProblemPage() {
  const navigate = useNavigate();
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Add Problem</h1>
      <div className="card p-4">
        <ProblemForm onSaved={() => navigate('/')} />
      </div>
    </div>
  );
}


