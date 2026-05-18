import { Header } from './components/Header';
import { InputState } from './components/InputState';
import { GeneratingState } from './components/GeneratingState';
import { CanvasState } from './components/CanvasState';
import { useMoodboardStore } from './store/useMoodboardStore';

export default function App() {
  const state = useMoodboardStore((s) => s.state);
  return (
    <div className="h-screen flex flex-col bg-surface-950">
      <Header />
      {state === 'input' && <InputState />}
      {state === 'generating' && <GeneratingState />}
      {state === 'canvas' && <CanvasState />}
    </div>
  );
}
