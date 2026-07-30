import { MessageCircle } from 'lucide-react';

const AuthShell = ({ children, title, subtitle }) => (
  <main className="relative grid min-h-screen overflow-hidden bg-ink lg:grid-cols-2">
    <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-ginger-600/20 blur-[130px]" />
    <section className="relative hidden flex-col justify-between overflow-hidden border-r border-line p-12 lg:flex">
      <div className="flex items-center gap-3 text-lg font-bold tracking-tight">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ginger-500 text-ink shadow-glow"><MessageCircle size={21} strokeWidth={2.5} /></span>
        Ginger Chat
      </div>
      <div className="max-w-lg">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-ginger-300">Private. Immediate. Human.</p>
        <h1 className="text-5xl font-semibold leading-tight tracking-tight text-stone-100">Your conversations, in their own calm space.</h1>
        <p className="mt-6 max-w-md text-base leading-7 text-stone-400">Connect with your team and friends through secure, real-time conversations built to stay out of your way.</p>
      </div>
      <p className="text-sm text-stone-600">© {new Date().getFullYear()} Ginger Chat</p>
    </section>
    <section className="relative flex items-center justify-center p-5 sm:p-10">
      <div className="w-full max-w-md rounded-3xl border border-line bg-panel/85 p-7 shadow-2xl backdrop-blur sm:p-9">
        <div className="mb-9 lg:hidden">
          <div className="flex items-center gap-3 text-lg font-bold"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ginger-500 text-ink"><MessageCircle size={21} strokeWidth={2.5} /></span> Ginger Chat</div>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="mt-2 text-sm text-stone-400">{subtitle}</p>
        {children}
      </div>
    </section>
  </main>
);

export default AuthShell;
