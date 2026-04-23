import { calculateRoi, calculateProfitMargin, calculateFreelanceRate, calculateLateFee } from './index'

let passed = 0
let failed = 0

function assert(name: string, actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) === JSON.stringify(expected)) {
    passed++
  } else {
    failed++
    console.error(`FAIL: ${name}`)
    console.error(`  expected: ${JSON.stringify(expected)}`)
    console.error(`  actual:   ${JSON.stringify(actual)}`)
  }
}

// ROI
const roi = calculateRoi({ investment: 10000, returnValue: 13000, months: 12 })
assert('ROI profit', roi.profit, 3000)
assert('ROI percent', roi.roiPercent, 30)
assert('ROI annualized (12mo)', roi.annualizedRoi, 30)

const roi6 = calculateRoi({ investment: 10000, returnValue: 13000, months: 6 })
assert('ROI annualized (6mo)', roi6.annualizedRoi, 69)

// Profit Margin
const margin = calculateProfitMargin({ revenue: 100, cost: 60 })
assert('Margin profit', margin.profit, 40)
assert('Margin percent', margin.marginPercent, 40)
assert('Markup percent', margin.markupPercent, 66.7)

// Freelance Rate
const rate = calculateFreelanceRate({
  desiredIncome: 70000, hoursPerWeek: 40, vacationDays: 15,
  sickDays: 5, taxRate: 30, overheadPct: 15, billablePct: 70,
})
assert('Hourly rate > $50', rate.hourlyRate > 50, true)
assert('Billable hours < total', rate.billableHours < rate.totalHours, true)

// Late Fee
const fee = calculateLateFee({ invoiceAmount: 5000, daysOverdue: 30, feeMethod: 'monthly_interest', feeValue: 1.5 })
assert('Late fee amount', fee.feeAmount, 75)
assert('Total due', fee.totalDue, 5075)

const flat = calculateLateFee({ invoiceAmount: 5000, daysOverdue: 30, feeMethod: 'flat', feeValue: 25 })
assert('Flat fee', flat.feeAmount, 25)

console.log(`\n${passed} passed, ${failed} failed`)
process.exit(failed > 0 ? 1 : 0)
