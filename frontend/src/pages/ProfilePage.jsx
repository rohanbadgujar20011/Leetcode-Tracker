import { useAuth } from '../context/AuthContext.jsx';

export default function ProfilePage() {
  const { user } = useAuth();
  if (!user) return null;
  return (
    <div className="max-w-md mx-auto card p-4">
      <h1 className="text-lg font-semibold mb-2">Profile</h1>
      <div className="space-y-1 text-sm">
        <div><span className="text-slate-500">Name:</span> {user.name}</div>
        <div><span className="text-slate-500">Email:</span> {user.email}</div>
      </div>
    </div>
  );
}


