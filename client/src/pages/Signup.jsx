import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getApiError } from '../services/api.js';
import { validateAuthForm } from '../utils/validation.js';

const Signup = () => {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const submit = async (event) => {
    event.preventDefault();
    const validationError = validateAuthForm(form, true);
    if (validationError) return setError(validationError);
    setError('');
    setIsSubmitting(true);
    try {
      await register(form);
      navigate('/', { replace: true });
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell title="Create your account" subtitle="Start secure conversations in just a moment.">
      <form className="mt-7 space-y-5" onSubmit={submit} noValidate>
        {error && <p role="alert" className="rounded-xl border border-red-500/25 bg-red-500/10 px-3 py-2.5 text-sm text-red-200">{error}</p>}
        <label className="block text-sm font-medium text-stone-300">Name<input className="input-field mt-2" type="text" autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your name" maxLength={50} /></label>
        <label className="block text-sm font-medium text-stone-300">Email<input className="input-field mt-2" type="email" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label>
        <label className="block text-sm font-medium text-stone-300">Password<div className="relative mt-2"><input className="input-field pr-12" type={showPassword ? 'text' : 'password'} autoComplete="new-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="At least 8 characters" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-1.5 top-1/2 -translate-y-1/2 icon-button h-9 w-9" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
        <button disabled={isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-xl bg-ginger-500 px-4 py-3 font-semibold text-ink transition hover:bg-ginger-400 disabled:cursor-wait disabled:opacity-70">{isSubmitting ? 'Creating account...' : <>Create account <ArrowRight size={18} /></>}</button>
      </form>
      <p className="mt-7 text-center text-sm text-stone-400">Already have an account? <Link to="/login" className="font-medium text-ginger-300 hover:text-ginger-200">Sign in</Link></p>
    </AuthShell>
  );
};

export default Signup;
