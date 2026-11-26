import {
  Banknote,
  Briefcase,
  Clock,
  HelpCircle,
  Receipt,
} from 'lucide-react';
import { AUTONOMO_QUOTA_PRESETS } from '../constants';
import type { FreelanceFormData } from '../types';

interface FormSectionProps {
  formData: FreelanceFormData;
  onChange: (updated: Partial<FreelanceFormData>) => void;
}

export const FormSection = ({ formData, onChange }: FormSectionProps) => {
  const currentQuotaPreset = AUTONOMO_QUOTA_PRESETS.find(
    (p) => p.id === formData.autonomoQuotaType
  );

  return (
    <div className="space-y-6">
      {/* 1. Sueldo y Vacaciones */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
          <Banknote className="w-5 h-5 text-emerald-600" />
          <h2 className="font-bold text-slate-900 text-base">1. Ingresos y Descanso</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center justify-between">
              <span>Sueldo neto mensual deseado (€)</span>
              <span className="text-slate-400 font-normal">Limpio al banco</span>
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                step="50"
                value={formData.desiredMonthlyNetIncome}
                onChange={(e) =>
                  onChange({ desiredMonthlyNetIncome: parseFloat(e.target.value) || 0 })
                }
                className="w-full pl-3 pr-8 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white text-sm"
              />
              <span className="absolute right-3 top-2.5 text-slate-400 font-bold text-sm">€</span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Lo que necesitas recibir en tu cuenta personal cada mes para vivir.
            </p>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center justify-between">
              <span>Semanas de vacaciones y festivos / año</span>
              <span className="text-indigo-600 font-bold">{formData.weeksOffPerYear} sem.</span>
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                max="20"
                value={formData.weeksOffPerYear}
                onChange={(e) =>
                  onChange({ weeksOffPerYear: parseInt(e.target.value, 10) || 0 })
                }
                className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white text-sm"
              />
              <span className="absolute right-3 top-2.5 text-slate-400 font-bold text-xs">sem</span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Suelen ser 4 semanas de vacaciones + 1-2 semanas de festivos o imprevistos.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Gastos y Cuota de Autónomo */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
          <Briefcase className="w-5 h-5 text-indigo-600" />
          <h2 className="font-bold text-slate-900 text-base">2. Gastos del Negocio</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center justify-between">
              <span>Gastos fijos mensuales (€)</span>
              <span className="text-slate-400 font-normal">Sin incluir cuota de autónomo</span>
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                step="10"
                value={formData.monthlyBusinessExpenses}
                onChange={(e) =>
                  onChange({ monthlyBusinessExpenses: parseFloat(e.target.value) || 0 })
                }
                className="w-full pl-3 pr-8 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white text-sm"
              />
              <span className="absolute right-3 top-2.5 text-slate-400 font-bold text-sm">€</span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Gestoría, software, hosting, teléfono/internet, coworking, seguro, etc.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Cuota mensual de autónomo (Seguridad Social)
            </label>
            <select
              value={formData.autonomoQuotaType}
              onChange={(e) =>
                onChange({
                  autonomoQuotaType: e.target.value as FreelanceFormData['autonomoQuotaType'],
                })
              }
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white text-sm cursor-pointer"
            >
              {AUTONOMO_QUOTA_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.label}
                </option>
              ))}
            </select>
            {currentQuotaPreset && (
              <p className="mt-1 text-[11px] text-slate-500">
                {currentQuotaPreset.description}
              </p>
            )}

            {formData.autonomoQuotaType === 'custom' && (
              <div className="mt-2.5 pl-3 border-l-2 border-indigo-400">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Importe exacto mensual (€):
                </label>
                <div className="relative max-w-xs">
                  <input
                    type="number"
                    min="0"
                    step="5"
                    value={formData.customAutonomoQuota}
                    onChange={(e) =>
                      onChange({ customAutonomoQuota: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full pl-3 pr-8 py-2 bg-white border border-slate-300 rounded-lg text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                  <span className="absolute right-3 top-2 text-slate-400 font-bold text-xs">€</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Horas y Tiempo Facturable */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
          <Clock className="w-5 h-5 text-amber-600" />
          <h2 className="font-bold text-slate-900 text-base">3. Horas y Tiempo Facturable</h2>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Horas semanales que quieres trabajar:
              </label>
              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                {formData.weeklyHours} h/semana ({formData.weeklyHours * 4} h/mes)
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="60"
              step="5"
              value={formData.weeklyHours}
              onChange={(e) => onChange({ weeklyHours: parseInt(e.target.value, 10) || 40 })}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-0.5">
              <span>Media jornada (20h)</span>
              <span>Jornada estándar (40h)</span>
              <span>Intensiva (50h+)</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                <span>Porcentaje de tiempo facturable real:</span>
                <span title="El resto del tiempo se dedica a gestión, presupuestos, clientes, formación y llamadas.">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-400 inline cursor-help" />
                </span>
              </label>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full">
                {formData.billablePercentage}% facturable
              </span>
            </div>
            <input
              type="range"
              min="40"
              max="95"
              step="5"
              value={formData.billablePercentage}
              onChange={(e) =>
                onChange({ billablePercentage: parseInt(e.target.value, 10) || 70 })
              }
              className="w-full accent-amber-500 cursor-pointer"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              De {formData.weeklyHours}h semanales trabajadas, facturarás a clientes{' '}
              <strong>{((formData.weeklyHours * formData.billablePercentage) / 100).toFixed(1)}h</strong>. El resto ({((formData.weeklyHours * (100 - formData.billablePercentage)) / 100).toFixed(1)}h) es gestión interna.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Impuestos y Margen de Seguridad */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
          <Receipt className="w-5 h-5 text-rose-600" />
          <h2 className="font-bold text-slate-900 text-base">4. Fiscalidad y Margen de Seguridad</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center justify-between">
              <span>Tipo estimado de IRPF (%)</span>
              <span className="text-slate-400 font-normal">Retención o Mod. 130</span>
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                max="50"
                value={formData.irpfRate}
                onChange={(e) => onChange({ irpfRate: parseFloat(e.target.value) || 0 })}
                className="w-full pl-3 pr-8 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white text-sm"
              />
              <span className="absolute right-3 top-2.5 text-slate-400 font-bold text-sm">%</span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              15% es la retención habitual profesional; 20% es el pago a cuenta del modelo 130.
            </p>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center justify-between">
              <span>Margen de colchón / beneficio (%)</span>
              <span className="text-slate-400 font-normal">Para imprevistos</span>
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                max="50"
                value={formData.profitMargin}
                onChange={(e) => onChange({ profitMargin: parseFloat(e.target.value) || 0 })}
                className="w-full pl-3 pr-8 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white text-sm"
              />
              <span className="absolute right-3 top-2.5 text-slate-400 font-bold text-sm">%</span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              Un 10-15% te permite ahorrar para renovar equipos o compensar periodos flojos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
