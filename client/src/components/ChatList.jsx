import { MessageSquarePlus } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSocket } from '../hooks/useSocket.js';
import { getUsersRequest } from '../services/userService.js';
import Avatar from './Avatar.jsx';
import LoadingSpinner from './LoadingSpinner.jsx';

const ChatList = ({ onNavigate }) => {
  const { userId } = useParams();
  const { socket } = useSocket();
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getUsersRequest()
      .then(({ data }) => active && setUsers(data.users))
      .catch(() => active && setError('Could not load your conversations.'))
      .finally(() => active && setIsLoading(false));
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!socket) return undefined;
    const updatePresence = ({ userId: updatedUserId, isOnline, lastSeen }) => {
      setUsers((currentUsers) => currentUsers.map((user) =>
        user._id === updatedUserId ? { ...user, isOnline, lastSeen: lastSeen || user.lastSeen } : user
      ));
    };
    socket.on('user:status', updatePresence);
    return () => socket.off('user:status', updatePresence);
  }, [socket]);

  const sortedUsers = useMemo(
    () => [...users].sort((a, b) => Number(b.isOnline) - Number(a.isOnline) || a.name.localeCompare(b.name)),
    [users]
  );

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-5 pb-3 pt-5">
        <div><h2 className="font-semibold">Messages</h2><p className="mt-0.5 text-xs text-stone-500">People on Ginger Chat</p></div>
        <Link to="/search" aria-label="Find people" className="icon-button h-9 w-9 text-ginger-300"><MessageSquarePlus size={18} /></Link>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
        {isLoading && <LoadingSpinner label="Loading people..." />}
        {error && <p className="px-3 py-5 text-center text-sm text-red-300">{error}</p>}
        {!isLoading && !error && !sortedUsers.length && (
          <p className="px-4 py-8 text-center text-sm leading-6 text-stone-500">No one else has registered yet. Invite someone to start chatting.</p>
        )}
        {sortedUsers.map((user) => (
          <Link
            to={`/chat/${user._id}`}
            onClick={onNavigate}
            key={user._id}
            className={`group flex items-center gap-3 rounded-xl px-3 py-3 transition ${userId === user._id ? 'bg-ginger-500/12 text-stone-100' : 'text-stone-300 hover:bg-white/[0.045]'}`}
          >
            <div className="relative"><Avatar user={user} size="md" /><span className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-panel ${user.isOnline ? 'bg-emerald-400' : 'bg-stone-600'}`} /></div>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{user.name}</p><p className={`mt-0.5 text-xs ${user.isOnline ? 'text-emerald-400' : 'text-stone-500'}`}>{user.isOnline ? 'Online' : 'Offline'}</p></div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ChatList;
