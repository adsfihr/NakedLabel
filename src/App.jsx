import { ScanLine } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-brand-light flex flex-col items-center justify-center p-6">
      
      {/* Header / Logo */}
      <div className="text-center max-w-md w-full mb-10">
        <h1 className="text-5xl font-extrabold tracking-tight mb-2">
          <span>Naked</span>
          <span className="text-status-safe">Label</span>
        </h1>
        <p className="text-slate-400 text-sm font-medium">
          Don't trust the box. See the truth.
        </p>
      </div>

      {/* Main Action Area */}
      <div className="w-full max-w-sm space-y-4">
        {/* O botão que vai acionar a câmera nativa do celular */}
        <button 
          className="w-full bg-status-safe hover:bg-emerald-600 text-brand-dark font-bold text-lg py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-emerald-900/20 active:scale-95"
        >
          <ScanLine size={28} />
          <span>Scan Food Label</span>
        </button>

        <p className="text-center text-slate-500 text-xs mt-4">
          3 free scans remaining
        </p>
      </div>

    </div>
  );
}

export default App;