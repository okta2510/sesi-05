const variants = {
  solid: 'bg-slate-900 text-white hover:bg-slate-800',
  available: 'bg-emerald-500 text-white hover:bg-emerald-600',
  preorder: 'bg-amber-500 text-white hover:bg-amber-600',
  disabled: 'bg-slate-200 text-slate-500 cursor-not-allowed',
  ghost: 'bg-white/10 text-white hover:bg-white/20',
};

export default function Button({
  children,
  variant = 'solid',
  className = '',
  disabled = false,
  ...props
}) {
  const resolvedVariant = disabled ? 'disabled' : variant;

  return (
    <button
      type="button"
      disabled={disabled}
      className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${variants[resolvedVariant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
