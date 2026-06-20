import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, Scale, Phone, Mail, ChevronRight, Calendar, MessageSquare, Star } from 'lucide-react';
import { propertyApi, favoritesApi } from '../../api/mockApi';
import { formatPrice, PageLoader, StatusBadge } from '../../components/ui';
import SpecStrip from '../../components/property/SpecStrip';
import PropertyCard from '../../components/property/PropertyCard';
import MortgageCalculator from '../../components/property/MortgageCalculator';
import PropertyMap from '../../components/property/PropertyMap';
import InquiryModal from '../../components/property/InquiryModal';
import ScheduleInspectionModal from '../../components/property/ScheduleInspectionModal';
import useAuthStore from '../../store/authStore';
import useCompareStore from '../../store/compareStore';
import toast from 'react-hot-toast';

export default function PropertyDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();
  const { add, remove, has, isFull } = useCompareStore();

  const [property, setProperty] = useState(null);
  const [related, setRelated] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isFav, setIsFav] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inspectionOpen, setInspectionOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    propertyApi.get(slug).then(res => {
      setProperty(res.data);
      propertyApi.related(res.data).then(r => setRelated(r.data));
      if (isAuthenticated) favoritesApi.isFavorite(user.id, res.data.id).then(setIsFav);
    }).finally(() => setLoading(false));
    setSelectedImage(0);
  }, [slug, isAuthenticated, user]);

  if (loading) return <PageLoader />;
  if (!property) return null;

  const inCompare = has(property.id);

  const handleFavorite = async () => {
    if (!isAuthenticated) return toast.error('Sign in to save properties');
    const { data } = await favoritesApi.toggle(user.id, property.id);
    setIsFav(data.isFavorite);
    toast.success(data.isFavorite ? 'Saved to favorites' : 'Removed from favorites');
  };

  const handleCompare = () => {
    if (inCompare) return remove(property.id);
    if (isFull()) return toast.error('You can compare up to 3 properties at a time');
    add(property);
    toast.success('Added to comparison');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs text-charcoal/40 mb-6 font-mono">
        <Link to="/properties" className="hover:text-charcoal">Listings</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to={`/properties?category=${property.category}`} className="hover:text-charcoal capitalize">{property.category}</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-charcoal/70 truncate">{property.title}</span>
      </div>

      {/* Gallery */}
      <div className="mb-8">
        <div className="aspect-[16/9] bg-taupe/30 overflow-hidden mb-2.5">
          <img src={property.images[selectedImage]} alt={property.title} className="w-full h-full object-cover" />
        </div>
        {property.images.length > 1 && (
          <div className="flex gap-2.5 overflow-x-auto">
            {property.images.map((img, i) => (
              <button key={i} onClick={() => setSelectedImage(i)}
                className={`w-24 h-16 flex-shrink-0 overflow-hidden border-2 ${selectedImage === i ? 'border-clay-500' : 'border-transparent'}`}>
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Main content */}
        <div className="lg:col-span-2">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusBadge status={property.status} />
                {property.featured && <span className="badge-clay">Featured</span>}
              </div>
              <h1 className="font-display text-3xl font-500 text-charcoal leading-tight mb-1.5">{property.title}</h1>
              <p className="text-sm text-charcoal/50">{property.location.area}, {property.location.city}, {property.location.state}</p>
            </div>
            <div className="flex gap-1.5 flex-shrink-0">
              <button onClick={handleFavorite} className={`w-10 h-10 flex items-center justify-center border transition-colors
                ${isFav ? 'bg-clay-50 border-clay-300 text-clay-600' : 'border-taupe text-charcoal/50 hover:border-charcoal/30'}`}>
                <Heart className="w-4.5 h-4.5" fill={isFav ? 'currentColor' : 'none'} />
              </button>
              <button onClick={handleCompare} className={`w-10 h-10 flex items-center justify-center border transition-colors
                ${inCompare ? 'bg-sage-50 border-sage-300 text-sage-600' : 'border-taupe text-charcoal/50 hover:border-charcoal/30'}`}>
                <Scale className="w-4.5 h-4.5" fill={inCompare ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          <p className="font-mono text-2xl font-500 text-charcoal mb-4">{property.priceLabel}</p>
          <SpecStrip beds={property.beds} baths={property.baths} sizeSqm={property.sizeSqm} />

          <div className="border-t border-taupe/60 mt-6 pt-6">
            <h2 className="font-display text-lg font-600 text-charcoal mb-3">Description</h2>
            <p className="text-sm text-charcoal/70 leading-relaxed">{property.description}</p>
          </div>

          <div className="border-t border-taupe/60 mt-6 pt-6">
            <h2 className="font-display text-lg font-600 text-charcoal mb-3">Amenities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {property.amenities.map(a => (
                <div key={a} className="flex items-center gap-2 text-sm text-charcoal/70">
                  <span className="w-1.5 h-1.5 bg-clay-400 flex-shrink-0" /> {a}
                </div>
              ))}
            </div>
          </div>

          {property.investment && (
            <div className="border-t border-taupe/60 mt-6 pt-6">
              <h2 className="font-display text-lg font-600 text-charcoal mb-3">Investment details</h2>
              <div className="grid grid-cols-2 gap-4">
                <InvestStat label="Expected ROI" value={`${property.investment.expectedROI}%`} />
                <InvestStat label="Completion" value={property.investment.completionDate} />
                <InvestStat label="Min. investment" value={formatPrice(property.investment.minInvestment)} />
                <InvestStat label="Units available" value={`${property.investment.unitsAvailable} / ${property.investment.unitsTotal}`} />
              </div>
            </div>
          )}

          <div className="border-t border-taupe/60 mt-6 pt-6">
            <PropertyMap location={property.location} title={property.title} />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Agent card */}
          <div className="card p-5">
            <p className="eyebrow mb-3">Listed by</p>
            <div className="flex items-center gap-3 mb-4">
              <img src={property.agent.photo} className="w-12 h-12 object-cover flex-shrink-0" />
              <div>
                <p className="font-600 text-charcoal text-sm">{property.agent.name}</p>
                <p className="text-xs text-charcoal/50">{property.agent.title}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <Star className="w-3 h-3 text-clay-500 fill-clay-500" />
                  <span className="text-xs text-charcoal/60">{property.agent.rating} · {property.agent.listingsCount} listings</span>
                </div>
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <a href={`tel:${property.agent.phone}`} className="flex items-center gap-2 text-sm text-charcoal/70 hover:text-clay-600">
                <Phone className="w-3.5 h-3.5" /> {property.agent.phone}
              </a>
              <a href={`mailto:${property.agent.email}`} className="flex items-center gap-2 text-sm text-charcoal/70 hover:text-clay-600">
                <Mail className="w-3.5 h-3.5" /> {property.agent.email}
              </a>
            </div>
            <div className="space-y-2">
              <button onClick={() => setInquiryOpen(true)} className="btn-primary btn-md w-full">
                <MessageSquare className="w-4 h-4" /> Send inquiry
              </button>
              <button onClick={() => setInspectionOpen(true)} className="btn-sage btn-md w-full">
                <Calendar className="w-4 h-4" /> Schedule inspection
              </button>
            </div>
          </div>

          {property.status === 'for-sale' && <MortgageCalculator propertyPrice={property.price} />}
        </div>
      </div>

      {/* Related properties */}
      {related.length > 0 && (
        <div className="border-t border-taupe/60 mt-16 pt-10">
          <h2 className="font-display text-2xl font-500 text-charcoal mb-6">Similar properties</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {related.map(p => <PropertyCard key={p.id} property={p} />)}
          </div>
        </div>
      )}

      <InquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} property={property} />
      <ScheduleInspectionModal open={inspectionOpen} onClose={() => setInspectionOpen(false)} property={property} />
    </div>
  );
}

function InvestStat({ label, value }) {
  return (
    <div className="bg-sage-50 border border-sage-200 p-3.5">
      <p className="text-xs text-sage-600 uppercase tracking-wide mb-1">{label}</p>
      <p className="font-mono text-base font-600 text-sage-700">{value}</p>
    </div>
  );
}
