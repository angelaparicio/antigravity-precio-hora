import { useState } from 'react';
import {
  Check,
  Copy,
  DollarSign,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import type { CalculationResults } from '../types';
import { formatCurrency, formatNumber } from '../utils/calculations';

interface ResultsSummaryProps {
  results: CalculationResults;
}

export const ResultsSummary = ({ results }: ResultsSummaryProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopySummary = () => {
    const text = `📊 Mis Tarifas de Autónomo:
• Tarifa Hora Recomendada: ${formatCurrency(results.hourlyRateRecommended)} / h (Base)
• Tarifa Hora con IVA (21%): ${formatCurrency(results.hourlyRateWithVat)} / h
• Tarifa Jornada Completa (8h): ${formatCurrency(results.dailyRate)} (Base)
• Tarifa Media Jornada (4h): ${formatCurrency(results.halfDailyRate)} (Base)
• Mínimo de supervivencia: ${formatCurrency(results.hourlyRateMinimum)} / h
• Facturación mensual objetivo: ${formatCurrency(results.monthlyGrossRevenueRequired)} / mes`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Tarjeta Principal: Precio Recomendado */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-xl border border-indigo-700/50">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            Tarifa Sostenible Recomendada
          </span>
          <button
            type="button"
            onClick={handleCopySummary}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all backdrop-blur-sm cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>¡Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar Tarifas</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl sm:text-5xl font-black tracking-tight text-white">
              {formatCurrency(results.hourlyRateRecommended)}
            </span>
            <span className="text-indigo-200 text-lg font-medium">/ hora</span>
          </div>
          <p className="mt-1 text-xs text-indigo-200/90 font-medium">
            Base imponible (sin IVA). Cubre tu sueldo neto deseado ({formatCurrency(results.monthlyNetIncome)}/mes), gastos, cuota, IRPF y colchón.
          </p>
        </div>

        {/* Tarifas derivadas */}
        <div className="mt-6 pt-5 border-t border-indigo-700/60 grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="bg-white/5 rounded-xl p-3 border border-white/10 backdrop-blur-sm">
            <span className="block text-[11px] text-indigo-200">Con IVA (+21%)</span>
            <span className="text-lg font-bold text-white">
              {formatCurrency(results.hourlyRateWithVat)}
            </span>
            <span className="block text-[10px] text-indigo-300">Para clientes particulares</span>
          </div>

          <div className="bg-white/5 rounded-xl p-3 border border-white/10 backdrop-blur-sm">
            <span className="block text-[11px] text-indigo-200">Jornada 8h</span>
            <span className="text-lg font-bold text-white">
              {formatCurrency(results.dailyRate)}
            </span>
            <span className="block text-[10px] text-indigo-300">Base imponible</span>
          </div>

          <div className="bg-white/5 rounded-xl p-3 border border-white/10 backdrop-blur-sm col-span-2 sm:col-span-1">
            <span className="block text-[11px] text-indigo-200">Mínimo supervivencia</span>
            <span className="text-lg font-bold text-amber-300">
              {formatCurrency(results.hourlyRateMinimum)}
            </span>
            <span className="block text-[10px] text-indigo-300">Sin margen ni ahorro</span>
          </div>
        </div>
      </div>

      {/* Facturación Mensual y Anual necesaria */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Facturación Mensual Bruta
            </span>
            <TrendingUp className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">
            {formatCurrency(results.monthlyGrossRevenueRequired)}
            <span className="text-xs text-slate-400 font-normal"> / mes</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Debes facturar esto en promedio al mes para lograr tu objetivo.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Facturación Anual Total
            </span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">
            {formatCurrency(results.annualTotalGrossRevenueRequired)}
            <span className="text-xs text-slate-400 font-normal"> / año</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Trabajando {results.annualWorkingWeeks} semanas y facturando{' '}
            {formatNumber(results.annualBillableHours)}h al año.
          </p>
        </div>
      </div>
    </div>
  );
};
