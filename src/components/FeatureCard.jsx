export default function FeatureCard({ title, description, dark = false, index }) {
  const num = typeof index === 'number' ? String(index + 1).padStart(2, '0') : null

  return (
    <div
      className={`group relative h-full overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 ${
        dark
          ? 'border border-white/10 bg-white/[0.04] hover:border-brand-gold/40 hover:bg-white/[0.08]'
          : 'border border-slate-200 bg-white shadow-sm hover:border-brand-purple/30 hover:shadow-xl hover:shadow-brand-purple/5 dark:border-white/10 dark:bg-brand-nightsoft dark:shadow-none dark:hover:border-brand-gold/40 dark:hover:bg-white/[0.06]'
      }`}
    >
      <div
        className={`absolute right-0 top-0 h-16 w-16 rounded-bl-3xl transition-colors duration-300 ${
          dark ? 'bg-white/5 group-hover:bg-brand-gold/10' : 'bg-slate-50 group-hover:bg-brand-gold/10 dark:bg-white/5'
        }`}
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-gold text-sm font-black text-brand-purpledark transition-transform duration-300 group-hover:rotate-12">
          {'✦'}
        </div>
        {num && (
          <span className={`font-display text-3xl font-semibold ${dark ? 'text-white/10' : 'text-slate-100 dark:text-white/10'}`}>
            {num}
          </span>
        )}
      </div>
      <h3 className={`relative mt-5 text-lg font-bold ${dark ? 'text-white' : 'text-brand-purple dark:text-white'}`}>{title}</h3>
      {description && (
        <p className={`relative mt-2 text-sm leading-relaxed ${dark ? 'text-white/65' : 'text-slate-600 dark:text-white/65'}`}>
          {description}
        </p>
      )}
    </div>
  )
}
