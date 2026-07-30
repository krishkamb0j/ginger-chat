const LoadingSpinner = ({ label = 'Loading...' }) => (
  <div className="flex min-h-40 items-center justify-center gap-3 text-sm text-stone-400">
    <span className="h-5 w-5 animate-spin rounded-full border-2 border-ginger-400 border-t-transparent" />
    <span>{label}</span>
  </div>
);

export default LoadingSpinner;
