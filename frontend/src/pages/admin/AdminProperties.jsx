import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import { propertyApi, categoryApi, agentApi } from '../../api/mockApi';
import { formatPrice, Empty, PageLoader, StatusBadge, Button, Input, Select, Textarea, Modal } from '../../components/ui';
import { Building2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminProperties() {
  const [properties, setProperties] = useState([]);
  const [categories, setCategories] = useState([]);
  const [agents, setAgents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetchProperties = () => {
    setLoading(true);
    propertyApi.list({ search, limit: 50 }).then(res => setProperties(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchProperties(); }, [search]);
  useEffect(() => {
    categoryApi.list().then(res => setCategories(res.data));
    agentApi.list().then(res => setAgents(res.data));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this property listing?')) return;
    await propertyApi.remove(id);
    toast.success('Property deleted');
    fetchProperties();
  };

  return (
    <div>
      <div className="flex items-end justify-between mb-6">
        <div>
          <p className="eyebrow mb-2">Properties</p>
          <h1 className="font-display text-2xl font-500 text-charcoal">Manage listings</h1>
        </div>
        <Button variant="primary" onClick={() => { setEditing(null); setModalOpen(true); }}><Plus className="w-4 h-4" /> Add property</Button>
      </div>

      <div className="relative max-w-sm mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search properties..." className="input !pl-9" />
      </div>

      {loading ? <PageLoader /> : properties.length === 0 ? (
        <Empty icon={Building2} title="No properties found" />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead><tr>
              <th className="table-th">Property</th><th className="table-th">Category</th>
              <th className="table-th">Price</th><th className="table-th">Status</th>
              <th className="table-th">Views</th><th className="table-th"></th>
            </tr></thead>
            <tbody>
              {properties.map(p => (
                <tr key={p.id} className="table-row">
                  <td className="table-td">
                    <div className="flex items-center gap-2.5">
                      <img src={p.images[0]} className="w-9 h-9 object-cover" />
                      <span className="font-500 line-clamp-1">{p.title}</span>
                    </div>
                  </td>
                  <td className="table-td capitalize">{p.category}</td>
                  <td className="table-td font-mono">{p.priceLabel}</td>
                  <td className="table-td"><StatusBadge status={p.status} /></td>
                  <td className="table-td font-mono">{p.views}</td>
                  <td className="table-td">
                    <div className="flex gap-1">
                      <button onClick={() => { setEditing(p); setModalOpen(true); }} className="btn-ghost btn-sm p-1.5"><Pencil className="w-3.5 h-3.5" /></button>
                      <button onClick={() => handleDelete(p.id)} className="btn-ghost btn-sm p-1.5 text-red-500 hover:bg-red-50"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <PropertyFormModal open={modalOpen} onClose={() => setModalOpen(false)} property={editing}
        categories={categories} agents={agents} onSaved={() => { setModalOpen(false); fetchProperties(); }} />
    </div>
  );
}

function PropertyFormModal({ open, onClose, property, categories, agents, onSaved }) {
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (property) {
      setForm({ ...property, location: { ...property.location } });
    } else {
      setForm({
        title: '', category: categories[0]?.slug || '', status: 'for-sale', price: '', priceLabel: '',
        location: { area: '', city: 'Lagos', state: 'Lagos', lat: 6.45, lng: 3.45 },
        beds: 0, baths: 0, sizeSqm: '', parking: 0, description: '', amenities: [], agentId: agents[0]?.id || '', featured: false,
      });
    }
  }, [property, open, categories, agents]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, priceLabel: form.priceLabel || `₦${Number(form.price).toLocaleString()}`, amenities: typeof form.amenities === 'string' ? form.amenities.split(',').map(s => s.trim()).filter(Boolean) : form.amenities };
      if (property) await propertyApi.update(property.id, payload);
      else await propertyApi.create(payload);
      toast.success(property ? 'Property updated' : 'Property created');
      onSaved();
    } catch {
      toast.error('Could not save property');
    } finally {
      setSaving(false);
    }
  };

  if (!form.location) return null;

  return (
    <Modal open={open} onClose={onClose} title={property ? 'Edit property' : 'New property'} size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <div className="grid grid-cols-2 gap-3">
          <Select label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            {categories.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </Select>
          <Select label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="for-sale">For Sale</option>
            <option value="for-rent">For Rent</option>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Price (₦)" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <Input label="Price label (optional)" value={form.priceLabel} onChange={(e) => setForm({ ...form, priceLabel: e.target.value })} placeholder="auto-generated if blank" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Area" value={form.location.area} onChange={(e) => setForm({ ...form, location: { ...form.location, area: e.target.value } })} required />
          <Select label="City" value={form.location.city} onChange={(e) => setForm({ ...form, location: { ...form.location, city: e.target.value } })}>
            <option value="Lagos">Lagos</option>
            <option value="Abuja">Abuja</option>
          </Select>
        </div>
        <div className="grid grid-cols-4 gap-3">
          <Input label="Beds" type="number" value={form.beds} onChange={(e) => setForm({ ...form, beds: Number(e.target.value) })} />
          <Input label="Baths" type="number" value={form.baths} onChange={(e) => setForm({ ...form, baths: Number(e.target.value) })} />
          <Input label="Size (sqm)" type="number" value={form.sizeSqm} onChange={(e) => setForm({ ...form, sizeSqm: Number(e.target.value) })} required />
          <Input label="Parking" type="number" value={form.parking} onChange={(e) => setForm({ ...form, parking: Number(e.target.value) })} />
        </div>
        <Select label="Listing agent" value={form.agentId} onChange={(e) => setForm({ ...form, agentId: e.target.value })}>
          {agents.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
        </Select>
        <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
        <Input label="Amenities (comma-separated)" value={Array.isArray(form.amenities) ? form.amenities.join(', ') : form.amenities}
          onChange={(e) => setForm({ ...form, amenities: e.target.value })} />
        <label className="flex items-center gap-2 text-sm text-charcoal/70">
          <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="accent-clay-500" />
          Feature this property on the homepage
        </label>
        <Button type="submit" variant="primary" className="w-full" loading={saving}>{property ? 'Save changes' : 'Create property'}</Button>
      </form>
    </Modal>
  );
}
