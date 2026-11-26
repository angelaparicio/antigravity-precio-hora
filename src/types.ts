export interface FreelanceFormData {
  // Ingresos personales
  desiredMonthlyNetIncome: number;
  weeksOffPerYear: number;

  // Gastos
  monthlyBusinessExpenses: number;
  autonomoQuotaType: 'flat_rate' | 'tier_low' | 'tier_standard' | 'tier_medium' | 'tier_high' | 'custom';
  customAutonomoQuota: number;

  // Horas y disponibilidad
  weeklyHours: number;
  billablePercentage: number;

  // Fiscalidad y seguridad
  irpfRate: number;
  profitMargin: number;
}

export interface AutonomoQuotaPreset {
  id: FreelanceFormData['autonomoQuotaType'];
  label: string;
  amount: number;
  description: string;
}

export interface CalculationResults {
  // Precios por hora
  hourlyRateMinimum: number; // Cubre costes justos
  hourlyRateRecommended: number; // Con margen de beneficio
  hourlyRateWithVat: number; // Con IVA 21%

  // Tarifas por bloques
  dailyRate: number; // Jornada 8h facturable
  halfDailyRate: number; // Media jornada 4h facturable

  // Horas
  annualWorkingWeeks: number;
  annualTotalHours: number;
  annualBillableHours: number;
  annualNonBillableHours: number;
  monthlyBillableHoursAverage: number;

  // Finanzas anuales
  annualNetIncome: number;
  annualBusinessExpenses: number;
  annualAutonomoQuota: number;
  annualIrpf: number;
  annualProfitMargin: number;
  annualTotalGrossRevenueRequired: number;

  // Finanzas mensuales promedio
  monthlyGrossRevenueRequired: number;
  monthlyAutonomoQuota: number;
  monthlyBusinessExpenses: number;
  monthlyIrpf: number;
  monthlyProfitMargin: number;
  monthlyNetIncome: number;
}
