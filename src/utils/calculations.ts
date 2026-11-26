import { AUTONOMO_QUOTA_PRESETS } from '../constants';
import type { CalculationResults, FreelanceFormData } from '../types';

export function getEffectiveAutonomoQuota(formData: FreelanceFormData): number {
  if (formData.autonomoQuotaType === 'custom') {
    return Math.max(0, formData.customAutonomoQuota || 0);
  }
  const preset = AUTONOMO_QUOTA_PRESETS.find((p) => p.id === formData.autonomoQuotaType);
  return preset ? preset.amount : 0;
}

export function calculateFreelanceRates(formData: FreelanceFormData): CalculationResults {
  const desiredNetMonthly = Math.max(0, formData.desiredMonthlyNetIncome);
  const annualNetIncome = desiredNetMonthly * 12;

  const monthlyQuota = getEffectiveAutonomoQuota(formData);
  const annualAutonomoQuota = monthlyQuota * 12;

  const monthlyBusinessExpenses = Math.max(0, formData.monthlyBusinessExpenses);
  const annualBusinessExpenses = monthlyBusinessExpenses * 12;

  // IRPF y rendimientos
  const irpfFraction = Math.min(Math.max(formData.irpfRate, 0), 99) / 100;
  const taxableBaseRequiredAnnual = irpfFraction < 1 ? annualNetIncome / (1 - irpfFraction) : annualNetIncome;
  const annualIrpf = Math.max(0, taxableBaseRequiredAnnual - annualNetIncome);

  // Facturación bruta mínima sin margen
  const baseGrossRevenueAnnual = taxableBaseRequiredAnnual + annualBusinessExpenses + annualAutonomoQuota;

  // Margen de beneficio o colchón
  const marginFraction = Math.max(0, formData.profitMargin) / 100;
  const annualProfitMargin = baseGrossRevenueAnnual * marginFraction;
  const annualTotalGrossRevenueRequired = baseGrossRevenueAnnual + annualProfitMargin;

  // Horas y semanas
  const weeksOff = Math.min(Math.max(formData.weeksOffPerYear, 0), 51);
  const annualWorkingWeeks = Math.max(1, 52 - weeksOff);
  const weeklyHours = Math.max(1, formData.weeklyHours);
  const annualTotalHours = annualWorkingWeeks * weeklyHours;

  const billableRate = Math.min(Math.max(formData.billablePercentage, 5), 100) / 100;
  const annualBillableHours = Math.max(1, annualTotalHours * billableRate);
  const annualNonBillableHours = Math.max(0, annualTotalHours - annualBillableHours);
  const monthlyBillableHoursAverage = annualBillableHours / 12;

  // Precios por hora (Base Imponible)
  const hourlyRateMinimum = baseGrossRevenueAnnual / annualBillableHours;
  const hourlyRateRecommended = annualTotalGrossRevenueRequired / annualBillableHours;
  const hourlyRateWithVat = hourlyRateRecommended * 1.21; // 21% IVA en España

  // Tarifas jornada completa (8 horas) y media (4 horas)
  const dailyRate = hourlyRateRecommended * 8;
  const halfDailyRate = hourlyRateRecommended * 4;

  // Promedios mensuales
  const monthlyGrossRevenueRequired = annualTotalGrossRevenueRequired / 12;
  const monthlyIrpf = annualIrpf / 12;
  const monthlyProfitMargin = annualProfitMargin / 12;

  return {
    hourlyRateMinimum,
    hourlyRateRecommended,
    hourlyRateWithVat,
    dailyRate,
    halfDailyRate,
    annualWorkingWeeks,
    annualTotalHours,
    annualBillableHours,
    annualNonBillableHours,
    monthlyBillableHoursAverage,
    annualNetIncome,
    annualBusinessExpenses,
    annualAutonomoQuota,
    annualIrpf,
    annualProfitMargin,
    annualTotalGrossRevenueRequired,
    monthlyGrossRevenueRequired,
    monthlyAutonomoQuota: monthlyQuota,
    monthlyBusinessExpenses,
    monthlyIrpf,
    monthlyProfitMargin,
    monthlyNetIncome: desiredNetMonthly,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(amount: number, decimals: number = 0): string {
  return new Intl.NumberFormat('es-ES', {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(amount);
}
