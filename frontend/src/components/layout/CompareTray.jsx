import { useNavigate } from 'react-router-dom';
import { X, Scale } from 'lucide-react';
import useCompareStore from '../../store/compareStore';

export default function CompareTray() {
  const { items, remove, clear } = useCompareStore();
  const navigate = useNavigate();

  if (items.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-charcoal text-plaster border-t border-plaster/10 animate-fade-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center gap-4">
        <div className="flex items-center gap-2 flex-shrink-0">
          <Scale className="w-4 h-4 text-clay-300" />
          <span className="text-sm font-medium">Compare ({items.length}/3)</span>
        </div>

        <div className="flex items-center gap-2 flex-1 overflow-x-auto scrollbar-hide">
          {items.map(p => (
            <div key={p.id} className="flex items-center gap-2 bg-plaster/10 px-2.5 py-1.5 flex-shrink-0">
              <img src={p.images[0]} className="w-6 h-6 object-cover" />
              <span className="text-xs whitespace-nowrap max-w-[120px] truncate">{p.title}</span>
              <button onClick={() => remove(p.id)} className="text-plaster/50 hover:text-plaster">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button onClick={clear} className="text-xs text-plaster/60 hover:text-plaster px-2">Clear</button>
          <button
            onClick={() => navigate('/compare')}
            disabled={items.length < 2}
            className="btn-clay btn-sm disabled:opacity-40">
            Compare now
          </button>
        </div>
      </div>
    </div>
  );
}
