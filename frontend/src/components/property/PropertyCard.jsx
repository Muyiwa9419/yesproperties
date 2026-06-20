import { Link } from 'react-router-dom';
import { Heart, Scale } from 'lucide-react';
import { useState, useEffect } from 'react';
import SpecStrip from './SpecStrip';
import { formatPrice } from '../ui';
import useAuthStore from '../../store/authStore';
import useCompareStore from '../../store/compareStore';
import { favoritesApi } from '../../api/mockApi';
import toast from 'react-hot-toast';

export default function PropertyCard({ property, wide = false }) {
  const { user, isAuthenticated } = useAuthStore();
  const { add, remove, has, isFull } = useCompareStore();
  const [isFav, setIsFav] = useState(false);
  const inCompare = has(property.id);

  useEffect(() => {
    if (isAuthenticated) favoritesApi.isFavorite(user.id, property.id).then(setIsFav);
  }, [isAuthenticated, user, property.id]);

  const handleFavorite = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return toast.error('Sign in to save properties');
    const { data } = await favoritesApi.toggle(user.id, property.id);
    setIsFav(data.isFavorite);
    toast.success(data.isFavorite ? 'Saved to favorites' : 'Removed from favorites');
  };

  const handleCompare = (e) => {
    e.preventDefault();
    if (inCompare) return remove(property.id);
    if (isFull()) return toast.error('You can compare up to 3 properties at a time');
    add(property);
    toast.success('Added to comparison');
  };

  return (
    <Link to={`/properties/${property.slug}`}
      className={`card-hover group block overflow-hidden ${wide ? 'sm:flex' : ''}`}>
      <div className={`relative overflow-hidden bg-taupe/30 ${wide ? 'sm:w-2/5 aspect-[4/3] sm:aspect-auto' : 'aspect-[4/3]'}`}>
        <img src={property.images[0]} alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={property.status === 'for-sale' ? 'badge-clay bg-white/95' : 'badge-sage bg-white/95'}>
            {property.status === 'for-sale' ? 'For Sale' : 'For Rent'}
          </span>
        </div>
        <div className="absolute top-3 right-3 flex gap-1.5">
          <button onClick={handleFavorite}
            className={`w-8 h-8 flex items-center justify-center bg-white/95 hover:bg-white transition-colors
                       ${isFav ? 'text-clay-500' : 'text-charcoal/50'}`}>
            <Heart className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
          </button>
          <button onClick={handleCompare}
            className={`w-8 h-8 flex items-center justify-center bg-white/95 hover:bg-white transition-colors
                       ${inCompare ? 'text-sage-600' : 'text-charcoal/50'}`}>
            <Scale className="w-4 h-4" fill={inCompare ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <div className={`p-4 ${wide ? 'sm:flex-1' : ''}`}>
        <p className="eyebrow mb-1.5">{property.location.area}, {property.location.city}</p>
        <h3 className="font-display text-lg font-600 text-charcoal leading-snug mb-1.5 group-hover:text-clay-600 transition-colors">
          {property.title}
        </h3>
        <p className="font-mono text-base font-500 text-charcoal">{property.priceLabel}</p>
        <SpecStrip beds={property.beds} baths={property.baths} sizeSqm={property.sizeSqm} />
      </div>
    </Link>
  );
}
