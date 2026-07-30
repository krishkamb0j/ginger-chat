import { X } from 'lucide-react';
import ChatList from './ChatList.jsx';

const Sidebar = ({ isOpen, onClose }) => (
  <aside className={`fixed inset-y-0 left-0 z-30 flex w-80 flex-col border-r border-line bg-panel shadow-2xl transition-transform duration-200 lg:static lg:translate-x-0 lg:shadow-none ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
    <div className="flex h-16 items-center justify-end border-b border-line px-3 lg:hidden"><button className="icon-button" onClick={onClose} aria-label="Close conversations"><X size={20} /></button></div>
    <ChatList onNavigate={onClose} />
  </aside>
);

export default Sidebar;
