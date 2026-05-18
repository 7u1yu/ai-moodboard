import { motion, Reorder } from 'framer-motion';
import { useMoodboardStore } from '../store/useMoodboardStore';
import { MoodCard } from './MoodCard';

export function CanvasState() {
  const items = useMoodboardStore((s) => s.items);
  const reorder = useMoodboardStore((s) => s.reorder);
  const removeItem = useMoodboardStore((s) => s.removeItem);
  const generate = useMoodboardStore((s) => s.generate);
  const reset = useMoodboardStore((s) => s.reset);

  const handleExport = () => {
    const grid = document.getElementById('moodboard-grid');
    if (!grid) return;
    alert('灵感板截图已模拟下载（实际部署需引入 html2canvas）');
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-4">
        {/* Toolbar */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-lg font-display font-semibold text-surface-100">灵感画布</h1>
            <p className="text-xs text-surface-500">拖拽卡片调整布局 · 悬停删除不需要的灵感</p>
          </div>
          <div className="flex gap-2">
            <button onClick={generate} className="px-4 py-2 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-xl text-sm hover:bg-amber-500/20 transition-colors">🔄 重新生成</button>
            <button onClick={handleExport} className="px-4 py-2 bg-surface-800/40 border border-surface-700/30 rounded-xl text-sm text-surface-400 hover:text-surface-200 transition-colors">📥 导出灵感板</button>
            <button onClick={reset} className="px-4 py-2 bg-surface-800/40 border border-surface-700/30 rounded-xl text-sm text-surface-400 hover:text-surface-200 transition-colors">← 重新输入</button>
          </div>
        </motion.div>

        {/* Grid */}
        <Reorder.Group axis="y" values={items} onReorder={(vals) => {
          const from = items.findIndex((it) => it.id === vals[0]?.id);
          const to = vals.findIndex((v, i) => v.id !== items[i]?.id);
          if (from !== -1 && to !== -1) reorder(from, to);
        }} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3" id="moodboard-grid">
          {items.map((item) => (
            <Reorder.Item key={item.id} value={item} as="div" className="cursor-grab active:cursor-grabbing">
              <MoodCard item={item} onRemove={removeItem} />
            </Reorder.Item>
          ))}
        </Reorder.Group>

        {items.length === 0 && (
          <div className="text-center py-20 text-surface-500 text-sm">暂无灵感卡片，请重新生成</div>
        )}
      </div>
    </div>
  );
}
