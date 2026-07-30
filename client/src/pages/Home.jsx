import { MessageCircle, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import { useAuth } from '../hooks/useAuth.js';

const Home = () => {
  const { user } = useAuth();
  return (
    <section className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_center,_rgba(249,115,22,0.07),transparent_55%)]">
      <EmptyState
        icon={MessageCircle}
        title={`Good to see you, ${user?.name?.split(' ')[0] || 'there'}.`}
        description="Choose a person from the conversation list, or find someone new to begin a real-time chat."
        action={<Link to="/search" className="inline-flex items-center gap-2 rounded-xl bg-ginger-500 px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-ginger-400"><Search size={17} /> Find people</Link>}
      />
    </section>
  );
};

export default Home;
