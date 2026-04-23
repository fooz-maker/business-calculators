export interface FreelanceRateInputs {
  /** Desired annual take-home income */
  desiredIncome: number
  /** Hours worked per week */
  hoursPerWeek: number
  /** Vacation days per year */
  vacationDays: number
  /** Sick days per year */
  sickDays: number
  /** Tax rate percentage (e.g., 30 for 30%) */
  taxRate: number
  /** Business overhead percentage (e.g., 15 for 15%) */
  overheadPct: number
  /** Percentage of hours that are billable (e.g., 70 for 70%) */
  billablePct: number
}

export interface FreelanceRateResult {
  /** Recommended hourly rate */
  hourlyRate: number
  /** Daily rate (8 hours) */
  dailyRate: number
  /** Monthly gross income needed */
  monthlyIncome: number
  /** Annual gross income needed */
  annualGross: number
  /** Total billable hours per year */
  billableHours: number
  /** Total working hours per year */
  totalHours: number
  /** Annual tax amount */
  taxAmount: number
  /** Annual overhead amount */
  overheadAmount: number
}

export function calculateFreelanceRate(inputs: FreelanceRateInputs): FreelanceRateResult {
  const vacationWeeks = inputs.vacationDays / 5
  const sickWeeks = inputs.sickDays / 5
  const workingWeeks = 52 - vacationWeeks - sickWeeks
  const totalHours = workingWeeks * inputs.hoursPerWeek
  const billableHours = totalHours * (inputs.billablePct / 100)
  const preTaxNeeded = inputs.desiredIncome / (1 - inputs.taxRate / 100)
  const withOverhead = preTaxNeeded * (1 + inputs.overheadPct / 100)
  const hourlyRate = withOverhead / billableHours

  return {
    hourlyRate: Math.round(hourlyRate * 100) / 100,
    dailyRate: Math.round(hourlyRate * 8 * 100) / 100,
    monthlyIncome: Math.round((withOverhead / 12) * 100) / 100,
    annualGross: Math.round(withOverhead * 100) / 100,
    billableHours: Math.round(billableHours),
    totalHours: Math.round(totalHours),
    taxAmount: Math.round((preTaxNeeded - inputs.desiredIncome) * 100) / 100,
    overheadAmount: Math.round((withOverhead - preTaxNeeded) * 100) / 100,
  }
}

export const FREELANCE_RATE_DEFAULTS: FreelanceRateInputs = {
  desiredIncome: 70000,
  hoursPerWeek: 40,
  vacationDays: 15,
  sickDays: 5,
  taxRate: 30,
  overheadPct: 15,
  billablePct: 70,
}

export interface RateBenchmark {
  slug: string
  name: string
  rateLow: number
  rateMid: number
  rateHigh: number
}

/** Hourly rate benchmarks by profession (USD) */
export const RATE_BENCHMARKS: RateBenchmark[] = [
  { slug: 'graphic-designer', name: 'Graphic Designer', rateLow: 35, rateMid: 65, rateHigh: 120 },
  { slug: 'social-media-manager', name: 'Social Media Manager', rateLow: 25, rateMid: 50, rateHigh: 100 },
  { slug: 'video-editor', name: 'Video Editor', rateLow: 30, rateMid: 60, rateHigh: 130 },
  { slug: 'copywriter', name: 'Copywriter', rateLow: 30, rateMid: 65, rateHigh: 150 },
  { slug: 'web-developer', name: 'Web Developer', rateLow: 50, rateMid: 95, rateHigh: 175 },
  { slug: 'bookkeeper', name: 'Bookkeeper', rateLow: 25, rateMid: 42, rateHigh: 75 },
  { slug: 'marketing-consultant', name: 'Marketing Consultant', rateLow: 50, rateMid: 100, rateHigh: 200 },
  { slug: 'writer', name: 'Writer', rateLow: 25, rateMid: 50, rateHigh: 100 },
]
