import { BedDouble, Bath, Maximize, MapPin } from 'lucide-react';

/**
 * The "spec strip" — a thin mono-font data bar styled like an architectural
 * blueprint annotation. This is the signature recurring element across
 * property cards, detail pages, and comparison tables.
 */
export default function SpecStrip({ beds, baths, sizeSqm, area, compact = false }) {
  const items = [];
  if (beds !== undefined && beds !== null) items.push({ icon: BedDouble, value: beds === 0 ? '—' : beds });
  if (baths !== undefined && baths !== null) items.push({ icon: Bath, value: baths === 0 ? '—' : baths });
  if (sizeSqm) items.push({ icon: Maximize, value: `${sizeSqm}m²` });
  if (area) items.push({ icon: MapPin, value: area });

  return (
    <div className={compact ? 'spec-strip text-[10px] gap-2.5' : 'spec-strip'}>
      {items.map((item, i) => (
        <span key={i}>
          <item.icon className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
          {item.value}
          {i < items.length - 1 && <span className="divider mx-1">/</span>}
        </span>
      ))}
    </div>
  );
}
