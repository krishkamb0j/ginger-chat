import { LogOut, Menu, MessageCircle, Search, UserRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import Avatar from './Avatar.jsx';

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-line bg-panel/80 px-4 backdrop-blur md:px-6">
      <div className="flex items-center gap-3">
        <button className="icon-button -ml-2 lg:hidden" aria-label="Open conversations" onClick={onMenuClick}><Menu size={20} /></button>
        <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-stone-100">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ginger-500 text-ink"><MessageCircle size={17} strokeWidth={2.75} /></span>
          <span>Ginger Chat</span>
        </Link>
      </div>
      <div className="flex items-center gap-1 sm:gap-3">
        <Link to="/search" className="icon-button" aria-label="Search users"><Search size={19} /></Link>
        <Link to="/profile" className="hidden items-center gap-2 rounded-xl px-2 py-1.5 text-sm transition hover:bg-white/[0.05] sm:flex">
          <Avatar user={user} size="sm" />
          <span className="max-w-28 truncate text-stone-300">{user?.name}</span>
        </Link>
        <Link to="/profile" className="icon-button sm:hidden" aria-label="Profile"><UserRound size={19} /></Link>
        <button className="icon-button" aria-label="Log out" onClick={handleLogout}><LogOut size={18} /></button>
      </div>
    </header>
  );
};

export default Navbar;
