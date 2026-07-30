import { Link } from 'react-router-dom';

const NotFound = () => (
  <main className="flex min-h-screen items-center justify-center bg-ink p-6 text-center"><div><p className="text-7xl font-bold text-ginger-500">404</p><h1 className="mt-5 text-2xl font-semibold">This page has wandered off.</h1><p className="mt-2 text-stone-400">The place you were looking for does not exist.</p><Link to="/" className="mt-7 inline-block rounded-xl bg-ginger-500 px-4 py-2.5 text-sm font-semibold text-ink">Return to Ginger Chat</Link></div></main>
);

export default NotFound;
