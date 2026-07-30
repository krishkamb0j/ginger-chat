import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getApiError } from '../services/api.js';
import { validateAuthForm } from '../utils/validation.js';

const Login = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const submit = async (event) => {
    event.preventDefault();
    const validationError = validateAuthForm(form, false);
    if (validationError) return setError(validationError);
    setError('');
    setIsSubmitting(true);
    try {
      await login(form);
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to continue your conversations.">
      <form className="mt-7 space-y-5" onSubmit={submit} noValidate>
        {error && <p role="alert" className="rounded-xl border border-red-500/25 bg-red-500/10 px-3 py-2.5 text-sm text-red-200">{error}</p>}
        <label className="block text-sm font-medium text-stone-300">Email<input className="input-field mt-2" type="email" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label>
        <label className="block text-sm font-medium text-stone-300">Password<div className="relative mt-2"><input className="input-field pr-12" type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Your password" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-1.5 top-1/2 -translate-y-1/2 icon-button h-9 w-9" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
        <button disabled={isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-xl bg-ginger-500 px-4 py-3 font-semibold text-ink transition hover:bg-ginger-400 disabled:cursor-wait disabled:opacity-70">{isSubmitting ? 'Signing in...' : <>Sign in <ArrowRight size={18} /></>}</button>
      </form>
      <p className="mt-7 text-center text-sm text-stone-400">New to Ginger Chat? <Link to="/signup" className="font-medium text-ginger-300 hover:text-ginger-200">Create an account</Link></p>
    </AuthShell>
  );
};

export default Login;
