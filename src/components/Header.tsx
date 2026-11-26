import { Calculator, Sparkles } from 'lucide-react';

interface HeaderProps {
  onSelectPreset: (presetData: any) => void;
  presets: Array<{
    name: string;
    badge: string;
    description: string;
    data: any;
  }>;
}

export const Header = ({ onSelectPreset, presets }: HeaderProps) => {
  return (
    <header className="mb-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-200">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Calculadora Precio / Hora
            </h1>
            <p className="text-sm text-slate-500 font-medium">
              Calcula tu tarifa profesional como autónomo de forma realista y rentable
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-slate-100 p-1.5 rounded-xl">
          <span className="px-2 py-1 text-slate-500 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            Cargar plantilla:
          </span>
          {presets.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => onSelectPreset(preset.data)}
              className="px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 border border-slate-200 shadow-sm transition-all text-xs font-medium cursor-pointer"
              title={preset.description}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
