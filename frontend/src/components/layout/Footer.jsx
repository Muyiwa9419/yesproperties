import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { COMPANY } from '../../data/mockData';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-plaster/90 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-plaster flex items-center justify-center">
                <span className="text-charcoal font-display font-700 text-sm">Y</span>
              </div>
              <span className="font-display font-600 text-lg text-plaster">YES Properties</span>
            </div>
            <p className="text-sm text-plaster/60 max-w-xs leading-relaxed mb-5">{COMPANY.mission}</p>
            <div className="space-y-2 text-sm text-plaster/70">
              <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> {COMPANY.email}</p>
              {COMPANY.offices.map(o => (
                <p key={o.city} className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> {o.phone} ({o.city})</p>
              ))}
            </div>
          </div>

          <FooterCol title="Explore" links={[
            ['All Listings', '/properties'],
            ['Investments', '/investments'],
            ['Insights', '/blog'],
            ['About Us', '/about'],
          ]} />
          <FooterCol title="Categories" links={[
            ['Residential', '/properties?category=residential'],
            ['Luxury Homes', '/properties?category=luxury'],
            ['Commercial', '/properties?category=commercial'],
            ['Lands', '/properties?category=lands'],
          ]} />
          <FooterCol title="Account" links={[
            ['Sign in', '/login'],
            ['Register', '/register'],
            ['Favorites', '/account/favorites'],
            ['Contact', '/contact'],
          ]} />
        </div>

        <div className="border-t border-plaster/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between gap-3">
          <p className="text-xs text-plaster/40">© {new Date().getFullYear()} YES Properties. All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-xs text-plaster/40">
            <MapPin className="w-3 h-3" /> Lagos · Abuja
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <p className="eyebrow text-plaster/50 mb-3.5">{title}</p>
      <ul className="space-y-2.5">
        {links.map(([label, to]) => (
          <li key={label}><Link to={to} className="text-sm text-plaster/70 hover:text-plaster transition-colors">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
