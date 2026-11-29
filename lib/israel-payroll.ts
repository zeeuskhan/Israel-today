import { ISRAEL_TAX_2026 } from "./israel-tax-rules";

export function safeNonNegative(value: string | number): number {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export function calculateAnnualIncomeTax(annualTaxableIncome: number, creditPoints = 0): number {
  const income = safeNonNegative(annualTaxableIncome);
  let previousLimit = 0;
  let grossTax = 0;
  for (const bracket of ISRAEL_TAX_2026.annualIncomeTaxBrackets) {
    const taxableSlice = Math.max(0, Math.min(income, bracket.upTo) - previousLimit);
    grossTax += taxableSlice * bracket.rate;
    previousLimit = bracket.upTo;
    if (income <= bracket.upTo) break;
  }
  const credits = safeNonNegative(creditPoints) * ISRAEL_TAX_2026.monthlyCreditPointValue * 12;
  return Math.max(0, grossTax - credits);
}

export function calculateMonthlyEmployeeNationalInsurance(grossMonthly: number): number {
  const gross = safeNonNegative(grossMonthly);
  const rules = ISRAEL_TAX_2026.nationalInsurance;
  const reducedSlice = Math.min(gross, rules.reducedMonthlyCeiling);
  const fullSlice = Math.max(0, Math.min(gross, rules.maximumInsurableMonthlyIncome) - rules.reducedMonthlyCeiling);
  return reducedSlice * rules.employeeCombinedReducedRate + fullSlice * rules.employeeCombinedFullRate;
}

export function calculateGrossToNet(input: {
  grossMonthly: number;
  creditPoints: number;
  employeePensionRate: number;
}) {
  const gross = safeNonNegative(input.grossMonthly);
  const taxMonthly = calculateAnnualIncomeTax(gross * 12, input.creditPoints) / 12;
  const nationalInsurance = calculateMonthlyEmployeeNationalInsurance(gross);
  const employeePension = gross * safeNonNegative(input.employeePensionRate) / 100;
  const deductions = taxMonthly + nationalInsurance + employeePension;
  return {
    grossMonthly: gross,
    taxMonthly,
    nationalInsurance,
    employeePension,
    totalDeductions: deductions,
    netMonthly: Math.max(0, gross - deductions),
    effectiveDeductionRate: gross > 0 ? deductions / gross : 0
  };
}
