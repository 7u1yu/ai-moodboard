import { useMoodboardStore } from '../store/useMoodboardStore';

export function Header() {
  const reset = useMoodboardStore((s) => s.reset);
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-surface-950/80 border-b border-surface-700/30">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <button onClick={reset} className="flex items-center gap-2 text-sm text-surface-400 hover:text-surface-200 transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          返回
        </button>
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-surface-200">AI 设计灵感板</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20">多模态 AI × 创意工具</span>
        </div>
        <div className="w-16" />
      </div>
    </header>
  );
}
