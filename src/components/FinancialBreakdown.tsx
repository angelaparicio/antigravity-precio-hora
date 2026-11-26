import { useState } from 'react';
import { PieChart } from 'lucide-react';
import type { CalculationResults } from '../types';
import { formatCurrency, formatNumber } from '../utils/calculations';

interface FinancialBreakdownProps {
  results: CalculationResults;
}

export const FinancialBreakdown = ({ results }: FinancialBreakdownProps) => {
  const [viewMode, setViewMode] = useState<'monthly' | 'annual'>('monthly');

  const total =
    viewMode === 'monthly'
      ? results.monthlyGrossRevenueRequired
      : results.annualTotalGrossRevenueRequired;

  const items = [
    {
      label: 'Tu Sueldo Neto (Limpio)',
      amount: viewMode === 'monthly' ? results.monthlyNetIncome : results.annualNetIncome,
      colorBg: 'bg-emerald-500',
      colorText: 'text-emerald-700',
      description: 'Dinero real que ingresas para tus gastos personales',
    },
    {
      label: 'Gastos del Negocio',
      amount:
        viewMode === 'monthly'
          ? results.monthlyBusinessExpenses
          : results.annualBusinessExpenses,
      colorBg: 'bg-blue-500',
      colorText: 'text-blue-700',
      description: 'Herramientas, software, suministros y gestoría',
    },
    {
      label: 'Seguridad Social (Cuota Autónomo)',
      amount:
        viewMode === 'monthly' ? results.monthlyAutonomoQuota : results.annualAutonomoQuota,
      colorBg: 'bg-indigo-500',
      colorText: 'text-indigo-700',
      description: 'Cotización para sanidad, jubilación y coberturas',
    },
    {
      label: 'Hacienda (IRPF estimado)',
      amount: viewMode === 'monthly' ? results.monthlyIrpf : results.annualIrpf,
      colorBg: 'bg-rose-500',
      colorText: 'text-rose-700',
      description: 'Retenciones y pagos fraccionados',
    },
    {
      label: 'Colchón de Beneficio / Ahorro',
      amount:
        viewMode === 'monthly' ? results.monthlyProfitMargin : results.annualProfitMargin,
      colorBg: 'bg-amber-500',
      colorText: 'text-amber-700',
      description: 'Fondo para imprevistos, equipos o periodos con menos trabajo',
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <PieChart className="w-5 h-5 text-indigo-600" />
          <h3 className="font-bold text-slate-900 text-base">¿A dónde va cada euro que facturas?</h3>
        </div>

        <div className="inline-flex p-1 bg-slate-100 rounded-xl text-xs font-semibold self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('monthly')}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              viewMode === 'monthly'
                ? 'bg-white text-indigo-700 shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Vista Mensual
          </button>
          <button
            type="button"
            onClick={() => setViewMode('annual')}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              viewMode === 'annual'
                ? 'bg-white text-indigo-700 shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Vista Anual
          </button>
        </div>
      </div>

      {/* Barra de progreso apilada */}
      <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden flex shadow-inner">
        {items.map((item) => {
          const percentage = total > 0 ? (item.amount / total) * 100 : 0;
          return (
            <div
              key={item.label}
              style={{ width: `${percentage}%` }}
              className={`${item.colorBg} transition-all duration-300 relative group`}
              title={`${item.label}: ${percentage.toFixed(1)}%`}
            />
          );
        })}
      </div>

      {/* Desglose en tarjetas/filas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        {items.map((item) => {
          const percentage = total > 0 ? (item.amount / total) * 100 : 0;
          return (
            <div
              key={item.label}
              className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${item.colorBg}`} />
                  <span className="text-xs font-bold text-slate-800">{item.label}</span>
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  {formatNumber(percentage, 1)}%
                </span>
              </div>
              <div className="text-lg font-black text-slate-900">
                {formatCurrency(item.amount)}
                <span className="text-xs font-normal text-slate-400">
                  {' '}
                  / {viewMode === 'monthly' ? 'mes' : 'año'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">{item.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
