import { useMemo, useState } from 'react';
import { FinancialBreakdown } from './components/FinancialBreakdown';
import { FormSection } from './components/FormSection';
import { Header } from './components/Header';
import { HoursBreakdown } from './components/HoursBreakdown';
import { ResultsSummary } from './components/ResultsSummary';
import { DEFAULT_FORM_DATA, PROFILE_PRESETS } from './constants';
import type { FreelanceFormData } from './types';
import { calculateFreelanceRates } from './utils/calculations';

export function App() {
  const [formData, setFormData] = useState<FreelanceFormData>(DEFAULT_FORM_DATA);

  const handleFormChange = (updated: Partial<FreelanceFormData>) => {
    setFormData((prev) => ({ ...prev, ...updated }));
  };

  const handleSelectPreset = (presetData: Partial<FreelanceFormData>) => {
    setFormData((prev) => ({ ...prev, ...presetData }));
  };

  const results = useMemo(() => {
    return calculateFreelanceRates(formData);
  }, [formData]);

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 px-4 py-8 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <Header presets={PROFILE_PRESETS} onSelectPreset={handleSelectPreset} />

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Columna Izquierda: Formulario de Parámetros */}
          <div className="lg:col-span-5 space-y-6">
            <FormSection formData={formData} onChange={handleFormChange} />
          </div>

          {/* Columna Derecha: Resultados y Desgloses */}
          <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-6">
            <ResultsSummary results={results} />
            <FinancialBreakdown results={results} />
            <HoursBreakdown results={results} formData={formData} />
          </div>
        </main>

        <footer className="mt-14 pt-6 border-t border-slate-200 text-center text-xs text-slate-400">
          <p>
            Calculadora Precio/Hora para Autónomos • Desarrollada con React 19, TypeScript y Tailwind CSS
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
