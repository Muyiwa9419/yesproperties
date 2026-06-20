import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, MapPin } from 'lucide-react';
import { propertyApi, categoryApi, miscApi } from '../../api/mockApi';
import PropertyCard from '../../components/property/PropertyCard';
import { SkeletonCard } from '../../components/ui';
import { COMPANY } from '../../data/mockData';

export default function Home() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    Promise.all([propertyApi.featured(6), categoryApi.list(), miscApi.testimonials()])
      .then(([f, c, t]) => { setFeatured(f.data); setCategories(c.data); setTestimonials(t.data); })
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/properties${search ? `?search=${encodeURIComponent(search)}` : ''}`);
  };

  return (
    <div>
      {/* ── Editorial hero ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=1080&fit=crop&q=80"
            className="w-full h-full object-cover" alt="" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20 lg:pt-40 lg:pb-32">
          <p className="eyebrow text-clay-300 mb-5">Lagos · Abuja · Premium Real Estate</p>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-500 text-plaster leading-[0.98] tracking-tight mb-7 max-w-3xl">
            Property, read like a dossier — not a listing.
          </h1>
          <p className="text-plaster/75 text-lg max-w-xl mb-10 leading-relaxed">
            Every home we represent comes with the specifics that matter: size, status, and story — so you decide with facts, not just photographs.
          </p>

          <form onSubmit={handleSearch} className="bg-plaster/95 backdrop-blur-sm p-2 flex flex-col sm:flex-row gap-2 max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
              <input value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by area, e.g. Lekki, Ikoyi, Gwarinpa..."
                className="w-full pl-10 pr-4 py-3 text-sm bg-transparent focus:outline-none text-charcoal placeholder:text-charcoal/40" />
            </div>
            <button type="submit" className="btn-primary btn-md flex-shrink-0">
              Search listings <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>

      {/* ── Stats bar ────────────────────────────────────────────────────── */}
      <section className="border-b border-taupe/60 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPANY.stats.map(s => (
              <div key={s.label}>
                <p className="font-mono text-2xl sm:text-3xl font-500 text-charcoal">{s.value}</p>
                <p className="text-xs text-charcoal/50 uppercase tracking-wide mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ───────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="eyebrow mb-2">Browse by type</p>
            <h2 className="font-display text-2xl sm:text-3xl font-500 text-charcoal">What are you looking for?</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-taupe/60 border border-taupe/60">
          {categories.map(cat => (
            <Link key={cat.slug} to={`/properties?category=${cat.slug}`}
              className="bg-white p-6 hover:bg-clay-50 transition-colors group">
              <p className="font-display text-base font-600 text-charcoal mb-1 group-hover:text-clay-600 transition-colors">{cat.name}</p>
              <p className="text-xs text-charcoal/50 leading-relaxed">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured listings ────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="eyebrow mb-2">Featured</p>
            <h2 className="font-display text-2xl sm:text-3xl font-500 text-charcoal">Current standout listings</h2>
          </div>
          <Link to="/properties" className="text-sm font-medium text-clay-600 hover:text-clay-700 flex items-center gap-1 flex-shrink-0">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : featured.map(p => <PropertyCard key={p.id} property={p} />)}
        </div>
      </section>

      {/* ── Investment CTA ───────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-sage-500 p-10 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="max-w-lg">
            <p className="eyebrow text-sage-100 mb-2">Investment opportunities</p>
            <h3 className="font-display text-2xl font-500 text-white mb-2">Put real numbers behind your next investment.</h3>
            <p className="text-sage-50/90 text-sm leading-relaxed">Projected ROI, payment plans and completion timelines — laid out before you commit, not after.</p>
          </div>
          <Link to="/investments" className="btn-md bg-white text-sage-700 hover:bg-sage-50 font-600 flex-shrink-0">
            View opportunities <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      {testimonials.length > 0 && (
        <section className="bg-white border-t border-taupe/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
            <p className="eyebrow mb-2">What clients say</p>
            <h2 className="font-display text-2xl sm:text-3xl font-500 text-charcoal mb-10">Trusted by buyers and investors alike</h2>
            <div className="grid sm:grid-cols-3 gap-8">
              {testimonials.map(t => (
                <div key={t.id} className="border-l-2 border-clay-400 pl-5">
                  <p className="text-sm text-charcoal/80 leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-2.5">
                    <img src={t.avatar} className="w-8 h-8 object-cover" />
                    <div>
                      <p className="text-sm font-600 text-charcoal">{t.name}</p>
                      <p className="text-xs text-charcoal/50">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
