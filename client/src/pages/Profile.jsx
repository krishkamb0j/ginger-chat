import { Camera, Check, CircleAlert, Pencil } from 'lucide-react';
import { useState } from 'react';
import Avatar from '../components/Avatar.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getApiError } from '../services/api.js';
import { updateProfileRequest } from '../services/userService.js';

const Profile = () => {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', avatar: user?.avatar || '' });
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  const save = async (event) => {
    event.preventDefault();
    if (form.name.trim().length < 2) return setError('Name must contain at least 2 characters.');
    setError('');
    setNotice('');
    setIsSaving(true);
    try {
      const { data } = await updateProfileRequest({ name: form.name.trim(), avatar: form.avatar.trim() });
      setUser(data.user);
      localStorage.setItem('ginger_user', JSON.stringify(data.user));
      setNotice('Profile updated successfully.');
      setIsEditing(false);
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="h-full overflow-y-auto p-5 sm:p-8"><div className="mx-auto max-w-2xl"><div className="mb-8"><p className="text-sm font-medium text-ginger-300">Account</p><h1 className="mt-1 text-3xl font-semibold tracking-tight">Your profile</h1><p className="mt-2 text-sm text-stone-400">Keep your identity up to date for the people you chat with.</p></div>
      <div className="overflow-hidden rounded-3xl border border-line bg-panel"><div className="h-28 bg-gradient-to-br from-ginger-500/35 via-orange-800/20 to-transparent" /><div className="relative px-5 pb-7 sm:px-8"><div className="absolute -top-10 left-5 rounded-3xl border-4 border-panel sm:left-8"><Avatar user={{ ...user, avatar: isEditing ? form.avatar : user?.avatar }} size="xl" /></div><div className="flex justify-end pt-5"><button onClick={() => { setIsEditing(!isEditing); setError(''); setNotice(''); setForm({ name: user?.name || '', avatar: user?.avatar || '' }); }} className="inline-flex items-center gap-2 rounded-xl border border-line px-3.5 py-2 text-sm font-medium text-stone-300 transition hover:bg-white/[0.05]"><Pencil size={16} /> {isEditing ? 'Cancel' : 'Edit profile'}</button></div>
        {notice && <p className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2.5 text-sm text-emerald-200"><Check size={16} /> {notice}</p>}
        {error && <p className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/25 bg-red-500/10 px-3 py-2.5 text-sm text-red-200"><CircleAlert size={16} /> {error}</p>}
        {isEditing ? <form className="mt-6 space-y-5" onSubmit={save}><label className="block text-sm font-medium text-stone-300">Display name<input className="input-field mt-2" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} maxLength={50} /></label><label className="block text-sm font-medium text-stone-300">Avatar image URL<span className="ml-2 font-normal text-stone-600">(optional)</span><div className="relative mt-2"><Camera size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" /><input className="input-field pl-11" type="url" value={form.avatar} onChange={(event) => setForm({ ...form, avatar: event.target.value })} placeholder="https://example.com/avatar.jpg" /></div></label><button disabled={isSaving} className="rounded-xl bg-ginger-500 px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-ginger-400 disabled:opacity-60">{isSaving ? 'Saving...' : 'Save changes'}</button></form> : <div className="mt-7 space-y-5"><div><p className="text-xs font-medium uppercase tracking-wider text-stone-500">Display name</p><p className="mt-1 text-lg text-stone-100">{user?.name}</p></div><div><p className="text-xs font-medium uppercase tracking-wider text-stone-500">Email address</p><p className="mt-1 text-lg text-stone-100">{user?.email}</p></div><div><p className="text-xs font-medium uppercase tracking-wider text-stone-500">Status</p><p className="mt-1 text-sm text-emerald-400">Online</p></div></div>}
      </div></div></div>
    </section>
  );
};

export default Profile;
