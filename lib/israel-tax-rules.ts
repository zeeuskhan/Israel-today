export const ISRAEL_TAX_2026 = {
  year: 2026,
  monthlyCreditPointValue: 242,
  annualIncomeTaxBrackets: [
    { upTo: 84120, rate: 0.10 },
    { upTo: 120720, rate: 0.14 },
    { upTo: 228000, rate: 0.20 },
    { upTo: 301200, rate: 0.31 },
    { upTo: 560280, rate: 0.35 },
    { upTo: 721560, rate: 0.47 },
    { upTo: Number.POSITIVE_INFINITY, rate: 0.50 }
  ],
  nationalInsurance: {
    reducedMonthlyCeiling: 7703,
    maximumInsurableMonthlyIncome: 51910,
    employeeCombinedReducedRate: 0.0427,
    employeeCombinedFullRate: 0.1217
  },
  mandatoryPension: {
    employee: 0.06,
    employer: 0.065,
    severance: 0.06
  },
  sources: {
    incomeTax: "https://www.gov.il/BlobFolder/dynamiccollectorresultitem/employers-info-300326-1/he/IncomeTax_IncomeTaxEmployersInfo_employers-info-300326-1.pdf",
    monthlyDeductions: "https://www.gov.il/BlobFolder/generalpage/income-tax-monthly-deductions-booklet/he/generalInformation_income-tax-monthly-deductions-booklet_monthly-deductions-booklet-2026.pdf",
    nationalInsurance: "https://www.btl.gov.il/English%20Homepage/Insurance/Ratesandamount/Pages/forSalaried.aspx",
    pension: "https://www.gov.il/en/pages/pension-insurance",
    severance: "https://www.gov.il/en/pages/provisions-for-severance-pay"
  }
} as const;
