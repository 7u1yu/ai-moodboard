import { motion } from 'framer-motion';
import { useMoodboardStore } from '../store/useMoodboardStore';
import { STYLE_TEMPLATES } from '../data/demoInspirations';

export function PromptTemplates() {
  const style = useMoodboardStore((s) => s.style);
  const colorTags = useMoodboardStore((s) => s.colorTags);
  const materialTags = useMoodboardStore((s) => s.materialTags);
  const moodTags = useMoodboardStore((s) => s.moodTags);
  const setStyle = useMoodboardStore((s) => s.setStyle);
  const toggleTag = useMoodboardStore((s) => s.toggleTag);

  const getTags = (id: string) => id === 'color' ? colorTags : id === 'material' ? materialTags : id === 'mood' ? moodTags : [];

  return (
    <div className="space-y-3">
      {STYLE_TEMPLATES.map((tmpl) => (
        <div key={tmpl.id}>
          <div className="flex items-center gap-1.5 mb-1.5">
            <span>{tmpl.icon}</span>
            <span className="text-[11px] font-medium text-surface-400">{tmpl.label}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {tmpl.options.map((opt) => {
              const isStyle = tmpl.id === 'style';
              const active = isStyle ? style === opt : (getTags(tmpl.id) as string[]).includes(opt);
              return (
                <motion.button key={opt} whileTap={{ scale: 0.95 }}
                  onClick={() => isStyle ? setStyle(style === opt ? '' : opt) : toggleTag(tmpl.id as 'colorTags' | 'materialTags' | 'moodTags', opt)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                    active ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30' : 'bg-surface-800/40 text-surface-500 border border-surface-700/30 hover:border-surface-600/50 hover:text-surface-300'
                  }`}>{opt}</motion.button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
