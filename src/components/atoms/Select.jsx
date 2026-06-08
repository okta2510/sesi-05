export default function Select({ className = '', children, ...props }) {
  return (
    <select
      className={`rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400 ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}
