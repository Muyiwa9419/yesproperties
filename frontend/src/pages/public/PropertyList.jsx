import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, PackageSearch, X } from 'lucide-react';
import { propertyApi, categoryApi } from '../../api/mockApi';
import PropertyCard from '../../components/property/PropertyCard';
import { SkeletonCard, Empty, Pagination, Select } from '../../components/ui';

const SORT_OPTIONS = [
  ['newest', 'Newest'], ['price_asc', 'Price: Low to High'], ['price_desc', 'Price: High to Low'],
  ['size_desc', 'Largest first'], ['popular', 'Most viewed'],
];
const CITIES = ['Lagos', 'Abuja'];

export default function PropertyList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    status: searchParams.get('status') || '',
    city: searchParams.get('city') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    beds: searchParams.get('beds') || '',
    baths: searchParams.get('baths') || '',
    sort: searchParams.get('sort') || 'newest',
    page: parseInt(searchParams.get('page')) || 1,
  });

  useEffect(() => { categoryApi.list().then(res => setCategories(res.data)); }, []);

  const fetchProperties = useCallback(() => {
    setLoading(true);
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''));
    propertyApi.list(params).then(res => { setProperties(res.data); setPagination(res.pagination); }).finally(() => setLoading(false));
  }, [filters]);

  useEffect(() => {
    fetchProperties();
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''));
    setSearchParams(params);
    // eslint-disable-next-line
  }, [filters]);

  const updateFilter = (key, value) => setFilters(f => ({ ...f, [key]: value, page: key === 'page' ? value : 1 }));
  const clearFilters = () => setFilters({ search: '', category: '', status: '', city: '', minPrice: '', maxPrice: '', beds: '', baths: '', sort: 'newest', page: 1 });

  const activeCount = [filters.category, filters.status, filters.city, filters.minPrice, filters.maxPrice, filters.beds, filters.baths].filter(Boolean).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="eyebrow mb-2">Listings</p>
          <h1 className="font-display text-3xl font-500 text-charcoal">
            {filters.search ? `Results for "${filters.search}"` : 'All Properties'}
          </h1>
          <p className="text-sm text-charcoal/50 mt-1">{pagination?.total ?? 0} properties found</p>
        </div>
        <button onClick={() => setFiltersOpen(!filtersOpen)} className="btn-outline btn-md lg:hidden">
          <SlidersHorizontal className="w-4 h-4" /> Filters {activeCount > 0 && `(${activeCount})`}
        </button>
      </div>

      <div className="flex gap-8">
        <aside className={`w-72 flex-shrink-0 ${filtersOpen ? 'block' : 'hidden'} lg:block`}>
          <div className="card p-5 space-y-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <span className="font-display font-600 text-charcoal">Filters</span>
              {activeCount > 0 && <button onClick={clearFilters} className="text-xs text-clay-600 hover:text-clay-700">Clear all</button>}
            </div>

            <div>
              <p className="label mb-2.5">Category</p>
              <div className="space-y-1">
                <FilterOption active={!filters.category} label="All categories" onClick={() => updateFilter('category', '')} />
                {categories.map(c => (
                  <FilterOption key={c.slug} active={filters.category === c.slug} label={c.name} onClick={() => updateFilter('category', c.slug)} />
                ))}
              </div>
            </div>

            <div>
              <p className="label mb-2.5">Status</p>
              <div className="flex gap-2">
                {[['', 'All'], ['for-sale', 'For Sale'], ['for-rent', 'For Rent']].map(([val, label]) => (
                  <button key={val} onClick={() => updateFilter('status', val)}
                    className={`flex-1 px-3 py-1.5 text-xs font-medium border transition-colors
                      ${filters.status === val ? 'bg-charcoal text-plaster border-charcoal' : 'border-taupe text-charcoal/70 hover:border-charcoal/40'}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="label mb-2.5">City</p>
              <div className="flex gap-2">
                <FilterPill active={!filters.city} label="All" onClick={() => updateFilter('city', '')} />
                {CITIES.map(c => <FilterPill key={c} active={filters.city === c} label={c} onClick={() => updateFilter('city', c)} />)}
              </div>
            </div>

            <div>
              <p className="label mb-2.5">Price range (₦)</p>
              <div className="flex items-center gap-2">
                <input type="number" placeholder="Min" value={filters.minPrice} onChange={(e) => updateFilter('minPrice', e.target.value)} className="input !py-2 text-sm" />
                <span className="text-taupe">–</span>
                <input type="number" placeholder="Max" value={filters.maxPrice} onChange={(e) => updateFilter('maxPrice', e.target.value)} className="input !py-2 text-sm" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Select label="Min beds" value={filters.beds} onChange={(e) => updateFilter('beds', e.target.value)}>
                <option value="">Any</option>
                {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}+</option>)}
              </Select>
              <Select label="Min baths" value={filters.baths} onChange={(e) => updateFilter('baths', e.target.value)}>
                <option value="">Any</option>
                {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}+</option>)}
              </Select>
            </div>
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <div className="flex justify-end mb-5">
            <Select value={filters.sort} onChange={(e) => updateFilter('sort', e.target.value)} className="!w-auto">
              {SORT_OPTIONS.map(([val, label]) => <option key={val} value={val}>{label}</option>)}
            </Select>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 gap-6">{Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}</div>
          ) : properties.length === 0 ? (
            <Empty icon={PackageSearch} title="No properties match your filters" description="Try widening your search or clearing some filters"
              action={<button onClick={clearFilters} className="btn-outline btn-sm">Clear filters</button>} />
          ) : (
            <>
              <div className="grid sm:grid-cols-2 gap-6">
                {properties.map(p => <PropertyCard key={p.id} property={p} />)}
              </div>
              <Pagination pagination={pagination} onPageChange={(p) => updateFilter('page', p)} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterOption({ active, label, onClick }) {
  return (
    <button onClick={onClick} className={`block w-full text-left text-sm px-2.5 py-1.5 transition-colors
      ${active ? 'bg-clay-50 text-clay-700 font-medium' : 'text-charcoal/70 hover:bg-plaster-dark'}`}>
      {label}
    </button>
  );
}

function FilterPill({ active, label, onClick }) {
  return (
    <button onClick={onClick} className={`px-3 py-1.5 text-xs font-medium border transition-colors
      ${active ? 'bg-charcoal text-plaster border-charcoal' : 'border-taupe text-charcoal/70 hover:border-charcoal/40'}`}>
      {label}
    </button>
  );
}
