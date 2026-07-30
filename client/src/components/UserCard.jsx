import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Avatar from './Avatar.jsx';
import { formatLastSeen } from '../utils/date.js';

const UserCard = ({ user }) => (
  <article className="flex items-center gap-4 rounded-2xl border border-line bg-panel p-4 transition hover:border-stone-600 hover:bg-elevated">
    <div className="relative"><Avatar user={user} size="lg" /><span className={`absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-panel ${user.isOnline ? 'bg-emerald-400' : 'bg-stone-600'}`} /></div>
    <div className="min-w-0 flex-1"><h3 className="truncate font-medium text-stone-100">{user.name}</h3><p className="mt-0.5 truncate text-sm text-stone-500">{user.email}</p><p className={`mt-2 text-xs ${user.isOnline ? 'text-emerald-400' : 'text-stone-500'}`}>{user.isOnline ? 'Online now' : formatLastSeen(user.lastSeen)}</p></div>
    <Link to={`/chat/${user._id}`} aria-label={`Message ${user.name}`} className="icon-button shrink-0 bg-ginger-500/10 text-ginger-300 hover:bg-ginger-500 hover:text-ink"><MessageCircle size={19} /></Link>
  </article>
);

export default UserCard;
