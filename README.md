# business-calculators

Pure TypeScript business calculator functions with industry benchmarks. Zero dependencies, works in any JS/TS environment.

**[Live demos at prodyard.com/tools](https://prodyard.com/tools)**

## Calculators

| Calculator | What it does | Live demo |
|------------|-------------|-----------|
| **ROI Calculator** | Return on investment, annualized ROI, net profit | [Try it](https://prodyard.com/tools/roi-calculator) |
| **Profit Margin Calculator** | Profit margin %, markup %, gross profit | [Try it](https://prodyard.com/tools/profit-margin-calculator) |
| **Freelance Rate Calculator** | Hourly rate from salary, adjusted for taxes and overhead | [Try it](https://prodyard.com/tools/freelance-rate-calculator) |
| **Late Fee Calculator** | Late fees — flat, percentage, or monthly interest | [Try it](https://prodyard.com/tools/late-fee-calculator) |

Each calculator includes industry benchmarks so you can compare your numbers against typical ranges.

## Install

```bash
npm install business-calculators
```

Or just copy the functions you need — each file is self-contained.

## Usage

### ROI Calculator

```typescript
import { calculateRoi } from 'business-calculators'

const result = calculateRoi({
  investment: 10000,  // dollars invested
  returnValue: 13000, // total value returned
  months: 12,         // time period
})

console.log(result.roiPercent)     // 30 (%)
console.log(result.annualizedRoi)  // 30 (% — same when period is 12 months)
console.log(result.profit)         // 3000 ($)

// 6-month investment annualizes differently:
const short = calculateRoi({ investment: 10000, returnValue: 13000, months: 6 })
console.log(short.annualizedRoi) // 69 (%)
```

### Profit Margin Calculator

```typescript
import { calculateProfitMargin } from 'business-calculators'

const result = calculateProfitMargin({
  revenue: 100, // selling price
  cost: 60,     // cost of goods
})

console.log(result.marginPercent) // 40 (%)
console.log(result.markupPercent) // 66.7 (%)
console.log(result.profit)       // 40 ($)
```

### Freelance Rate Calculator

```typescript
import { calculateFreelanceRate } from 'business-calculators'

const result = calculateFreelanceRate({
  desiredIncome: 70000, // annual take-home target
  hoursPerWeek: 40,
  vacationDays: 15,
  sickDays: 5,
  taxRate: 30,       // %
  overheadPct: 15,   // %
  billablePct: 70,   // % of hours that are billable
})

console.log(result.hourlyRate)    // recommended rate
console.log(result.dailyRate)     // 8-hour day rate
console.log(result.billableHours) // annual billable hours
```

### Late Fee Calculator

```typescript
import { calculateLateFee } from 'business-calculators'

// Monthly interest (most common for B2B)
const result = calculateLateFee({
  invoiceAmount: 5000,
  daysOverdue: 30,
  feeMethod: 'monthly_interest',
  feeValue: 1.5, // 1.5% per month
})

console.log(result.feeAmount)          // 75 ($)
console.log(result.totalDue)           // 5075 ($)
console.log(result.effectiveAnnualRate) // 18 (%)

// Also supports 'flat' and 'percentage' methods
```

## Benchmarks

Each calculator exports industry benchmarks:

```typescript
import { MARGIN_BENCHMARKS, ROI_BENCHMARKS, RATE_BENCHMARKS } from 'business-calculators'

// Example: profit margin benchmarks
MARGIN_BENCHMARKS.forEach(b => {
  console.log(`${b.name}: ${b.typicalMid}`)
})
// E-Commerce: 30-50%
// Retail: 40-50%
// Restaurants: 25-35% gross
// SaaS: 75-85%
// ...
```

## API

### `calculateRoi(inputs: RoiInputs): RoiResult`

| Input | Type | Description |
|-------|------|-------------|
| `investment` | number | Total amount invested |
| `returnValue` | number | Total value returned (including original) |
| `months` | number | Investment time period in months |

Returns `{ profit, roiPercent, annualizedRoi }`

### `calculateProfitMargin(inputs: ProfitMarginInputs): ProfitMarginResult`

| Input | Type | Description |
|-------|------|-------------|
| `revenue` | number | Revenue or selling price |
| `cost` | number | Cost of goods sold |

Returns `{ profit, marginPercent, markupPercent }`

### `calculateFreelanceRate(inputs: FreelanceRateInputs): FreelanceRateResult`

| Input | Type | Description |
|-------|------|-------------|
| `desiredIncome` | number | Annual take-home income target |
| `hoursPerWeek` | number | Hours worked per week |
| `vacationDays` | number | Vacation days per year |
| `sickDays` | number | Sick days per year |
| `taxRate` | number | Tax rate (%) |
| `overheadPct` | number | Business overhead (%) |
| `billablePct` | number | Billable hours ratio (%) |

Returns `{ hourlyRate, dailyRate, monthlyIncome, annualGross, billableHours, totalHours, taxAmount, overheadAmount }`

### `calculateLateFee(inputs: LateFeeInputs): LateFeeResult`

| Input | Type | Description |
|-------|------|-------------|
| `invoiceAmount` | number | Original invoice amount |
| `daysOverdue` | number | Days the payment is overdue |
| `feeMethod` | `'flat' \| 'percentage' \| 'monthly_interest'` | Fee calculation method |
| `feeValue` | number | Fee value ($ for flat, % for others) |

Returns `{ feeAmount, totalDue, effectiveAnnualRate }`

## License

MIT — built by [Prodyard](https://prodyard.com)
