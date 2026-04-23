export type FeeMethod = 'flat' | 'percentage' | 'monthly_interest'

export interface LateFeeInputs {
  /** Original invoice amount */
  invoiceAmount: number
  /** Number of days the payment is overdue */
  daysOverdue: number
  /** Fee calculation method */
  feeMethod: FeeMethod
  /** Fee value: dollar amount for flat, percentage for others */
  feeValue: number
}

export interface LateFeeResult {
  /** Calculated late fee amount */
  feeAmount: number
  /** Total amount due (invoice + fee) */
  totalDue: number
  /** Effective annual rate of the fee */
  effectiveAnnualRate: number
}

export function calculateLateFee(inputs: LateFeeInputs): LateFeeResult {
  const { invoiceAmount, daysOverdue, feeMethod, feeValue } = inputs

  let feeAmount = 0

  switch (feeMethod) {
    case 'flat':
      feeAmount = feeValue
      break
    case 'percentage':
      feeAmount = invoiceAmount * (feeValue / 100)
      break
    case 'monthly_interest': {
      const months = daysOverdue / 30
      feeAmount = invoiceAmount * (feeValue / 100) * months
      break
    }
  }

  const totalDue = invoiceAmount + feeAmount
  const effectiveAnnualRate =
    invoiceAmount > 0 && daysOverdue > 0
      ? (feeAmount / invoiceAmount) * (365 / daysOverdue) * 100
      : 0

  return {
    feeAmount: Math.round(feeAmount * 100) / 100,
    totalDue: Math.round(totalDue * 100) / 100,
    effectiveAnnualRate: Math.round(effectiveAnnualRate * 10) / 10,
  }
}

export const LATE_FEE_DEFAULTS: LateFeeInputs = {
  invoiceAmount: 5000,
  daysOverdue: 30,
  feeMethod: 'monthly_interest',
  feeValue: 1.5,
}

export interface FeeBenchmark {
  slug: string
  name: string
  typicalMethod: FeeMethod
  typicalRate: string
}

/** Late fee benchmarks by industry */
export const FEE_BENCHMARKS: FeeBenchmark[] = [
  { slug: 'freelancer', name: 'Freelancers', typicalMethod: 'monthly_interest', typicalRate: '1.5%/mo' },
  { slug: 'contractor', name: 'Contractors', typicalMethod: 'monthly_interest', typicalRate: '1.5%/mo + lien rights' },
  { slug: 'consultant', name: 'Consultants', typicalMethod: 'monthly_interest', typicalRate: '1.5%/mo' },
  { slug: 'small-business', name: 'Small Business', typicalMethod: 'monthly_interest', typicalRate: '1.5%/mo' },
  { slug: 'creative-agency', name: 'Creative Agency', typicalMethod: 'monthly_interest', typicalRate: '1.5%/mo + kill fee' },
  { slug: 'saas', name: 'SaaS', typicalMethod: 'flat', typicalRate: '$25 flat' },
]
