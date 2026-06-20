import { Link, useNavigate } from 'react-router-dom';
import { X, Scale } from 'lucide-react';
import useCompareStore from '../../store/compareStore';
import { formatPrice, Empty } from '../../components/ui';

const ROWS = [
  { label: 'Price', key: (p) => p.priceLabel },
  { label: 'Status', key: (p) => p.status === 'for-sale' ? 'For Sale' : 'For Rent' },
  { label: 'Category', key: (p) => p.category, capitalize: true },
  { label: 'Location', key: (p) => `${p.location.area}, ${p.location.city}` },
  { label: 'Bedrooms', key: (p) => p.beds || '—' },
  { label: 'Bathrooms', key: (p) => p.baths || '—' },
  { label: 'Size', key: (p) => `${p.sizeSqm} m²` },
  { label: 'Year built', key: (p) => p.yearBuilt || '—' },
  { label: 'Parking', key: (p) => p.parking },
  { label: 'Views', key: (p) => p.views.toLocaleString() },
];

export default function Compare() {
  const { items, remove, clear } = useCompareStore();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20">
        <Empty icon={Scale} title="Nothing to compare yet"
          description="Add 2-3 properties from any listing page to compare them side by side"
          action={<Link to="/properties" className="btn-primary btn-md">Browse listings</Link>} />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="eyebrow mb-2">Comparison</p>
          <h1 className="font-display text-3xl font-500 text-charcoal">Comparing {items.length} properties</h1>
        </div>
        <button onClick={clear} className="btn-outline btn-sm">Clear all</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[640px]">
          <thead>
            <tr>
              <th className="w-40"></th>
              {items.map(p => (
                <th key={p.id} className="p-3 text-left">
                  <div className="relative">
                    <button onClick={() => remove(p.id)} className="absolute top-1.5 right-1.5 w-6 h-6 bg-white/90 flex items-center justify-center z-10">
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <img src={p.images[0]} className="w-full h-32 object-cover mb-2" />
                    <Link to={`/properties/${p.slug}`} className="font-display text-sm font-600 text-charcoal hover:text-clay-600 line-clamp-2 block">
                      {p.title}
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(row => (
              <tr key={row.label} className="border-t border-taupe/60">
                <td className="table-th !py-3.5">{row.label}</td>
                {items.map(p => (
                  <td key={p.id} className={`table-td !py-3.5 font-mono ${row.capitalize ? 'capitalize' : ''}`}>
                    {row.key(p)}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-taupe/60">
              <td className="table-th !py-3.5">Amenities</td>
              {items.map(p => (
                <td key={p.id} className="table-td !py-3.5">
                  <ul className="space-y-1">
                    {p.amenities.slice(0, 4).map(a => (
                      <li key={a} className="flex items-center gap-1.5 text-xs">
                        <span className="w-1 h-1 bg-clay-400" /> {a}
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
