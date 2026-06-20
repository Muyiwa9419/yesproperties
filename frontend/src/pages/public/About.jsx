import { COMPANY, AGENTS } from '../../data/mockData';

export default function About() {
  return (
    <div>
      <section className="bg-charcoal text-plaster py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="eyebrow text-clay-300 mb-4">About YES Properties</p>
          <h1 className="font-display text-4xl sm:text-5xl font-500 leading-tight">
            Twelve years of putting clients before commissions.
          </h1>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 grid sm:grid-cols-2 gap-10">
        <div>
          <p className="eyebrow mb-3">Our vision</p>
          <p className="font-display text-xl text-charcoal leading-relaxed">{COMPANY.vision}</p>
        </div>
        <div>
          <p className="eyebrow mb-3">Our mission</p>
          <p className="font-display text-xl text-charcoal leading-relaxed">{COMPANY.mission}</p>
        </div>
      </section>

      <section className="bg-white border-t border-taupe/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <p className="eyebrow mb-2">Core values</p>
          <h2 className="font-display text-2xl sm:text-3xl font-500 text-charcoal mb-10">What guides every transaction</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-taupe/60 border border-taupe/60">
            {COMPANY.values.map((v, i) => (
              <div key={v.title} className="bg-white p-6">
                <p className="font-mono text-xs text-clay-500 mb-2">0{i + 1}</p>
                <p className="font-display text-base font-600 text-charcoal mb-1.5">{v.title}</p>
                <p className="text-sm text-charcoal/60 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {COMPANY.stats.map(s => (
            <div key={s.label} className="text-center">
              <p className="font-mono text-3xl font-500 text-charcoal">{s.value}</p>
              <p className="text-xs text-charcoal/50 uppercase tracking-wide mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <p className="eyebrow mb-2">Our team</p>
        <h2 className="font-display text-2xl sm:text-3xl font-500 text-charcoal mb-10">The people behind every deal</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {AGENTS.map(a => (
            <div key={a.id} className="card overflow-hidden">
              <img src={a.photo} className="w-full aspect-square object-cover" />
              <div className="p-4">
                <p className="font-display font-600 text-charcoal">{a.name}</p>
                <p className="text-xs text-charcoal/50 mb-2">{a.title}</p>
                <p className="text-sm text-charcoal/60 leading-relaxed">{a.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
