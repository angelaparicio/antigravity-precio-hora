import { CalendarDays, CheckCircle2, Clock4 } from 'lucide-react';
import type { CalculationResults, FreelanceFormData } from '../types';
import { formatNumber } from '../utils/calculations';

interface HoursBreakdownProps {
  results: CalculationResults;
  formData: FreelanceFormData;
}

export const HoursBreakdown = ({ results, formData }: HoursBreakdownProps) => {
  const weeklyBillableHours = (formData.weeklyHours * formData.billablePercentage) / 100;
  const weeklyNonBillableHours = formData.weeklyHours - weeklyBillableHours;

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-5">
      <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
        <Clock4 className="w-5 h-5 text-amber-500" />
        <h3 className="font-bold text-slate-900 text-base">Radiografía de tu Tiempo Real</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Horas facturables */}
        <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/60">
          <div className="flex items-center gap-1.5 text-amber-800 text-xs font-bold mb-1">
            <CheckCircle2 className="w-4 h-4 text-amber-600" />
            Horas Facturables a Clientes
          </div>
          <div className="text-2xl font-black text-amber-950">
            {formatNumber(results.annualBillableHours)} h
            <span className="text-xs font-normal text-amber-700"> / año</span>
          </div>
          <div className="text-xs text-amber-800/80 mt-1">
            ~{formatNumber(results.monthlyBillableHoursAverage, 1)} h/mes ({formatNumber(weeklyBillableHours, 1)} h/sem)
          </div>
          <p className="text-[11px] text-amber-700/90 mt-2">
            Son las únicas horas por las que ingresas dinero directamente.
          </p>
        </div>

        {/* Horas de gestión no facturables */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div className="flex items-center gap-1.5 text-slate-700 text-xs font-bold mb-1">
            <Clock4 className="w-4 h-4 text-slate-500" />
            Horas de Gestión y Ventas
          </div>
          <div className="text-2xl font-black text-slate-900">
            {formatNumber(results.annualNonBillableHours)} h
            <span className="text-xs font-normal text-slate-500"> / año</span>
          </div>
          <div className="text-xs text-slate-600 mt-1">
            ~{formatNumber(results.annualNonBillableHours / 12, 1)} h/mes ({formatNumber(weeklyNonBillableHours, 1)} h/sem)
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            Presupuestos, reuniones comerciales, contabilidad y formación.
          </p>
        </div>

        {/* Semanas de vacaciones y descanso */}
        <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-200/60">
          <div className="flex items-center gap-1.5 text-indigo-800 text-xs font-bold mb-1">
            <CalendarDays className="w-4 h-4 text-indigo-600" />
            Descanso y Vacaciones
          </div>
          <div className="text-2xl font-black text-indigo-950">
            {formData.weeksOffPerYear} sem.
            <span className="text-xs font-normal text-indigo-700"> / año</span>
          </div>
          <div className="text-xs text-indigo-800/80 mt-1">
            {results.annualWorkingWeeks} semanas laborables al año
          </div>
          <p className="text-[11px] text-indigo-700/90 mt-2">
            Cubiertas íntegramente dentro de tu tarifa por hora calculada.
          </p>
        </div>
      </div>
    </div>
  );
};
