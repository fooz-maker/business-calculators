export interface RoiInputs {
  /** Total amount invested */
  investment: number
  /** Total value returned (including original investment) */
  returnValue: number
  /** Investment time period in months */
  months: number
}

export interface RoiResult {
  /** Net profit (return - investment) */
  profit: number
  /** ROI percentage: (profit / investment) x 100 */
  roiPercent: number
  /** Annualized ROI: ((1 + ROI)^(12/months) - 1) x 100 */
  annualizedRoi: number
}

export function calculateRoi(inputs: RoiInputs): RoiResult {
  const { investment, returnValue, months } = inputs
  const profit = returnValue - investment
  const roiPercent = investment > 0 ? (profit / investment) * 100 : 0

  let annualizedRoi = 0
  if (investment > 0 && months > 0 && returnValue > 0) {
    const totalReturn = returnValue / investment
    annualizedRoi = (Math.pow(totalReturn, 12 / months) - 1) * 100
  }

  return {
    profit: Math.round(profit * 100) / 100,
    roiPercent: Math.round(roiPercent * 10) / 10,
    annualizedRoi: Math.round(annualizedRoi * 10) / 10,
  }
}

export const ROI_DEFAULTS: RoiInputs = {
  investment: 10000,
  returnValue: 13000,
  months: 12,
}

export interface RoiBenchmark {
  slug: string
  name: string
  typicalLow: string
  typicalMid: string
  typicalHigh: string
}

/** Industry benchmarks for typical ROI ranges */
export const ROI_BENCHMARKS: RoiBenchmark[] = [
  { slug: 'real-estate', name: 'Real Estate', typicalLow: '2-5%', typicalMid: '8-12%', typicalHigh: '15-25%' },
  { slug: 'marketing', name: 'Marketing Campaigns', typicalLow: '50-100%', typicalMid: '200-500%', typicalHigh: '500-1000%+' },
  { slug: 'ecommerce', name: 'E-Commerce', typicalLow: '20-50%', typicalMid: '100-200%', typicalHigh: '300-500%' },
  { slug: 'google-ads', name: 'Google Ads / PPC', typicalLow: '100-200%', typicalMid: '200-400%', typicalHigh: '400-800%' },
  { slug: 'seo', name: 'SEO Investment', typicalLow: '50-100%', typicalMid: '200-500%', typicalHigh: '500-1200%' },
  { slug: 'saas', name: 'SaaS Tools', typicalLow: '50-100%', typicalMid: '200-500%', typicalHigh: '500-1000%+' },
]
