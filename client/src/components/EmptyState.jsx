const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div className="mx-auto flex max-w-sm flex-col items-center px-6 text-center">
    {Icon && <div className="mb-5 rounded-2xl bg-ginger-500/10 p-4 text-ginger-300"><Icon size={30} /></div>}
    <h2 className="text-lg font-semibold text-stone-100">{title}</h2>
    {description && <p className="mt-2 text-sm leading-6 text-stone-400">{description}</p>}
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export default EmptyState;
