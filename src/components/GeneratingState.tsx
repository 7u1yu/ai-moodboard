import { motion } from 'framer-motion';

export function GeneratingState() {
  return (
    <div className="flex-1 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="relative w-20 h-20 mx-auto mb-6">
          {[0,1,2].map((i) => (
            <motion.div key={i} className="absolute inset-0 rounded-full border-2 border-amber-400/20"
              animate={{ scale: [0.8, 1.5], opacity: [0.6, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: i*0.4 }} />
          ))}
          <div className="absolute inset-2 rounded-full bg-amber-500/10 flex items-center justify-center text-2xl">🎨</div>
        </div>
        <h3 className="text-lg font-display font-semibold text-surface-100 mb-2">AI 正在生成灵感...</h3>
        <p className="text-sm text-surface-400">分析设计意图 · 匹配视觉参考 · 生成色彩方案 · 构建灵感画布</p>
        <div className="mt-4 w-40 h-1 mx-auto bg-surface-800 rounded-full overflow-hidden">
          <motion.div className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full"
            initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2.5, ease: 'easeInOut' }} />
        </div>
      </div>
    </div>
  );
}
