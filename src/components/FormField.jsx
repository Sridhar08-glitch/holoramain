export default function FormField({ id, label, type = 'text', placeholder, required = false, hint, value, onChange, autoComplete }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-brand-purple dark:text-white">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/30 dark:focus:border-brand-gold dark:focus:ring-brand-gold/20"
      />
      {hint && <p className="mt-1.5 text-xs text-slate-500 dark:text-white/50">{hint}</p>}
    </div>
  )
}
