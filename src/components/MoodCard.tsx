import { motion } from 'framer-motion';
import type { InspirationItem } from '../data/demoInspirations';

interface Props { item: InspirationItem; onRemove: (id: string) => void; }

export function MoodCard({ item, onRemove }: Props) {
  return (
    <motion.div layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
      className="group relative rounded-xl overflow-hidden border border-surface-700/30 bg-surface-900/40 hover:border-amber-500/30 transition-all">
      {/* Visual area */}
      <div className="aspect-square p-3 flex items-center justify-center relative"
        style={{ background: item.type === 'palette'
          ? `linear-gradient(135deg, ${item.colors.join(', ')})`
          : `linear-gradient(135deg, ${item.colors[0]}22, ${item.colors[1] || item.colors[0]}33)` }}>
        <span className="text-4xl relative z-10 drop-shadow-lg">{item.emoji}</span>
        <button onClick={() => onRemove(item.id)}
          className="absolute top-2 right-2 w-6 h-6 rounded-full bg-surface-900/80 border border-surface-700/50 flex items-center justify-center text-surface-500 hover:text-red-400 hover:border-red-400/30 opacity-0 group-hover:opacity-100 transition-all text-xs">×</button>
        {item.type === 'palette' && (
          <div className="absolute bottom-2 left-2 right-2 flex gap-1">
            {item.colors.map((c) => <div key={c} className="flex-1 h-2 rounded-full" style={{ backgroundColor: c }} />)}
          </div>
        )}
      </div>
      {/* Info */}
      <div className="p-3 border-t border-surface-700/20">
        <p className="text-xs font-medium text-surface-200 truncate">{item.title}</p>
        <p className="text-[10px] text-surface-500 truncate mt-0.5">{item.description}</p>
        <span className="inline-block mt-1.5 px-1.5 py-0.5 rounded text-[9px] bg-surface-800 text-surface-400">{item.type}</span>
      </div>
    </motion.div>
  );
}
