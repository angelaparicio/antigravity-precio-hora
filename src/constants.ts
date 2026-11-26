import type { AutonomoQuotaPreset, FreelanceFormData } from './types';

export const AUTONOMO_QUOTA_PRESETS: AutonomoQuotaPreset[] = [
  {
    id: 'flat_rate',
    label: 'Tarifa Plana Inicial (80 €/mes)',
    amount: 80,
    description: 'Para nuevos autónomos durante el primer año (o segundo con ingresos bajos).',
  },
  {
    id: 'tier_low',
    label: 'Tramo Reducido (~230 €/mes)',
    amount: 230,
    description: 'Ingresos netos por debajo del SMI o rendimiento bajo.',
  },
  {
    id: 'tier_standard',
    label: 'Tramo Base Habitual (~300 €/mes)',
    amount: 300,
    description: 'Base de cotización mínima para rendimientos entre 1.300 € y 1.700 €/mes.',
  },
  {
    id: 'tier_medium',
    label: 'Tramo Medio (~400 €/mes)',
    amount: 400,
    description: 'Rendimientos netos entre 2.000 € y 3.000 €/mes.',
  },
  {
    id: 'tier_high',
    label: 'Tramo Alto (~530 €/mes)',
    amount: 530,
    description: 'Rendimientos netos superiores a 4.000 €/mes.',
  },
  {
    id: 'custom',
    label: 'Personalizada (indicar cantidad)',
    amount: 0,
    description: 'Introduce el importe exacto que abonas mensualmente a la Seguridad Social.',
  },
];

export const DEFAULT_FORM_DATA: FreelanceFormData = {
  desiredMonthlyNetIncome: 2000,
  weeksOffPerYear: 5, // 4 semanas vacaciones + 1 semana festivos/imprevistos
  monthlyBusinessExpenses: 300, // Software, gestoría, suministros, teléfono...
  autonomoQuotaType: 'tier_standard',
  customAutonomoQuota: 300,
  weeklyHours: 40,
  billablePercentage: 70, // 70% facturable, 30% administración/ventas
  irpfRate: 15, // Retención habitual IRPF
  profitMargin: 10, // Margen de contingencia o colchón del negocio
};

export interface QuickProfilePreset {
  name: string;
  badge: string;
  description: string;
  data: Partial<FreelanceFormData>;
}

export const PROFILE_PRESETS: QuickProfilePreset[] = [
  {
    name: 'Iniciando con Tarifa Plana',
    badge: 'Inicio',
    description: 'Primer año, gastos ajustados y tarifa plana de 80 €.',
    data: {
      desiredMonthlyNetIncome: 1600,
      monthlyBusinessExpenses: 150,
      autonomoQuotaType: 'flat_rate',
      weeksOffPerYear: 4,
      weeklyHours: 40,
      billablePercentage: 65,
      irpfRate: 15,
      profitMargin: 10,
    },
  },
  {
    name: 'Freelance Consolidado',
    badge: 'Recomendado',
    description: 'Sueldo medio, cuota estándar, gastos operativos y colchón.',
    data: {
      desiredMonthlyNetIncome: 2500,
      monthlyBusinessExpenses: 400,
      autonomoQuotaType: 'tier_standard',
      weeksOffPerYear: 5,
      weeklyHours: 35,
      billablePercentage: 70,
      irpfRate: 18,
      profitMargin: 15,
    },
  },
  {
    name: 'Consultor / Senior',
    badge: 'Avanzado',
    description: 'Alta especialización, cuota tramo medio/alto y gastos profesionales.',
    data: {
      desiredMonthlyNetIncome: 4000,
      monthlyBusinessExpenses: 700,
      autonomoQuotaType: 'tier_medium',
      weeksOffPerYear: 6,
      weeklyHours: 35,
      billablePercentage: 60,
      irpfRate: 21,
      profitMargin: 20,
    },
  },
];
