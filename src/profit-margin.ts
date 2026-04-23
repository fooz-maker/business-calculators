export interface ProfitMarginInputs {
  /** Revenue or selling price */
  revenue: number
  /** Cost of goods sold */
  cost: number
}

export interface ProfitMarginResult {
  /** Revenue minus cost */
  profit: number
  /** (Profit / Revenue) x 100 */
  marginPercent: number
  /** (Profit / Cost) x 100 */
  markupPercent: number
}

export function calculateProfitMargin(inputs: ProfitMarginInputs): ProfitMarginResult {
  const { revenue, cost } = inputs
  const profit = revenue - cost
  const marginPercent = revenue > 0 ? (profit / revenue) * 100 : 0
  const markupPercent = cost > 0 ? (profit / cost) * 100 : 0

  return {
    profit: Math.round(profit * 100) / 100,
    marginPercent: Math.round(marginPercent * 10) / 10,
    markupPercent: Math.round(markupPercent * 10) / 10,
  }
}

export const PROFIT_MARGIN_DEFAULTS: ProfitMarginInputs = {
  revenue: 100,
  cost: 60,
}

export interface MarginBenchmark {
  slug: string
  name: string
  typicalLow: string
  typicalMid: string
  typicalHigh: string
}

/** Industry benchmarks for typical profit margins */
export const MARGIN_BENCHMARKS: MarginBenchmark[] = [
  { slug: 'ecommerce', name: 'E-Commerce', typicalLow: '10-20%', typicalMid: '30-50%', typicalHigh: '60-80%' },
  { slug: 'retail', name: 'Retail', typicalLow: '20-30%', typicalMid: '40-50%', typicalHigh: '55-65%' },
  { slug: 'restaurant', name: 'Restaurants', typicalLow: '3-5% net', typicalMid: '25-35% gross', typicalHigh: '65-75% gross' },
  { slug: 'dropshipping', name: 'Dropshipping', typicalLow: '10-15%', typicalMid: '20-30%', typicalHigh: '40-50%' },
  { slug: 'saas', name: 'SaaS', typicalLow: '60-70%', typicalMid: '75-85%', typicalHigh: '85-95%' },
  { slug: 'amazon-fba', name: 'Amazon FBA', typicalLow: '10-15%', typicalMid: '20-30%', typicalHigh: '35-50%' },
]
