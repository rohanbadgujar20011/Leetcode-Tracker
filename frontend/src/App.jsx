import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Moon, Sun, Plus } from 'lucide-react';
import HomePage from './pages/HomePage.jsx';
import AddProblemPage from './pages/AddProblemPage.jsx';
import EditProblemPage from './pages/EditProblemPage.jsx';
import ViewProblemPage from './pages/ViewProblemPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import { useEffect, useState } from 'react';
import { useAuth } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function ThemeToggle() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);
  return (
    <button aria-label="Toggle theme" className="btn btn-outline" onClick={() => setDark((v) => !v)}>
      {dark ? <Sun size={16} /> : <Moon size={16} />} {dark ? 'Light' : 'Dark'}
    </button>
  );
}

function Layout({ children }) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 text-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 dark:border-slate-800/80 bg-white/70 dark:bg-slate-950/60 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-slate-950/60">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-bold tracking-tight text-lg">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-sky-500 to-fuchsia-500">LeetCode</span> Tracker
          </Link>
          <nav className="flex items-center gap-2">
            <ThemeToggle />
            <AuthActions />
            <Link to="/add" className="btn btn-primary hidden sm:inline-flex">
              <Plus size={16} /> Add Problem
            </Link>
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto p-4">
        {children}
      </main>
      {isHome && (
        <Link
          to="/add"
          aria-label="Add Problem"
          className="fixed sm:hidden bottom-6 right-6 btn btn-primary rounded-full p-4 shadow-lg"
        >
          <Plus />
        </Link>
      )}
      <Toaster position="top-right" />
    </div>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ProtectedRoute />}> 
          <Route path="/" element={<HomePage />} />
          <Route path="/add" element={<AddProblemPage />} />
          <Route path="/edit/:id" element={<EditProblemPage />} />
          <Route path="/view/:id" element={<ViewProblemPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </Layout>
  );
}

function AuthActions() {
  const { user, logout, loading } = useAuth();
  if (loading) return null;
  if (!user) return (
    <>
      <Link className="btn btn-outline" to="/login">Login</Link>
      <Link className="btn btn-outline" to="/register">Register</Link>
    </>
  );
  return (
    <div className="flex items-center gap-2">
      <Link className="btn btn-outline" to="/profile">{user.name.split(' ')[0] || 'Profile'}</Link>
      <button className="btn btn-outline" onClick={logout}>Logout</button>
    </div>
  );
}


