import { motion } from 'framer-motion';
import { useMoodboardStore } from '../store/useMoodboardStore';
import { PromptTemplates } from './PromptTemplates';

export function InputState() {
  const freeInput = useMoodboardStore((s) => s.freeInput);
  const setFreeInput = useMoodboardStore((s) => s.setFreeInput);
  const generate = useMoodboardStore((s) => s.generate);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-amber-500/10 flex items-center justify-center text-3xl">🎨</div>
          <h1 className="text-2xl font-display font-bold text-surface-100 mb-2">AI 设计灵感板</h1>
          <p className="text-sm text-surface-400 max-w-md mx-auto">用自然语言描述设计意图，AI 自动生成视觉灵感并智能整理成灵感板</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="p-5 rounded-2xl bg-surface-900/40 border border-surface-700/30">
          <div className="mb-4">
            <label className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-2 block">描述你的设计想法</label>
            <textarea value={freeInput} onChange={(e) => setFreeInput(e.target.value)} rows={3}
              placeholder="例如：想要一个温暖治愈的日式茶室，木色为主，搭配纸质灯具和绿植..." className="w-full px-3 py-2.5 bg-surface-800/40 border border-surface-700/40 rounded-lg text-sm text-surface-200 placeholder-surface-500 outline-none focus:border-amber-500/50 resize-none" />
          </div>
          <PromptTemplates />
        </motion.div>

        <motion.button whileTap={{ scale: 0.97 }} onClick={generate}
          className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-xl text-sm transition-colors flex items-center justify-center gap-2">
          ✨ 生成灵感板
        </motion.button>
      </div>
    </div>
  );
}
