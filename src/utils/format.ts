export function formatINR(amount: number, showDecimals = false): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(amount)
}

export function formatCompactNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num)
}

export function calculateNoShowLoss(
  monthlyAppointments: number,
  avgAppointmentValue: number,
  noShowPercent: number,
): { monthlyLoss: number; annualLoss: number; recoveredWithHalfDrop: number } {
  const safeCount = Math.max(0, Number.isFinite(monthlyAppointments) ? monthlyAppointments : 0)
  const safeVal = Math.max(0, Number.isFinite(avgAppointmentValue) ? avgAppointmentValue : 0)
  const safeRate = Math.min(100, Math.max(0, Number.isFinite(noShowPercent) ? noShowPercent : 0))
  const monthlyLoss = (safeCount * safeVal * safeRate) / 100
  const annualLoss = monthlyLoss * 12
  return {
    monthlyLoss,
    annualLoss,
    recoveredWithHalfDrop: annualLoss * 0.5,
  }
}

export function calculateGST(
  amount: number,
  gstRatePercent: number,
  mode: 'exclusive' | 'inclusive',
): { baseAmount: number; gstAmount: number; totalAmount: number; cgst: number; sgst: number } {
  const safeAmt = Math.max(0, Number.isFinite(amount) ? amount : 0)
  const safeRate = Math.min(100, Math.max(0, Number.isFinite(gstRatePercent) ? gstRatePercent : 0))

  if (mode === 'exclusive') {
    const gstAmount = (safeAmt * safeRate) / 100
    const totalAmount = safeAmt + gstAmount
    return {
      baseAmount: safeAmt,
      gstAmount,
      totalAmount,
      cgst: gstAmount / 2,
      sgst: gstAmount / 2,
    }
  }

  const baseAmount = safeAmt / (1 + safeRate / 100)
  const gstAmount = safeAmt - baseAmount
  return {
    baseAmount,
    gstAmount,
    totalAmount: safeAmt,
    cgst: gstAmount / 2,
    sgst: gstAmount / 2,
  }
}

export function calculatePlanEarnings(
  sessionPrice: number,
  sessionsPerMonth: number,
  gatewayFeePercent = 2.4,
  proBilling: 'annual' | 'monthly' = 'annual',
): {
  monthlyGross: number
  annualGross: number
  starterCommissionMonthly: number
  starterNetMonthly: number
  starterNetAnnual: number
  proSubscriptionMonthly: number
  proNetMonthly: number
  proNetAnnual: number
  annualProSavings: number
} {
  const safePrice = Math.max(0, Number.isFinite(sessionPrice) ? sessionPrice : 0)
  const safeCount = Math.max(0, Number.isFinite(sessionsPerMonth) ? sessionsPerMonth : 0)
  const safeGateway = Math.min(20, Math.max(0, Number.isFinite(gatewayFeePercent) ? gatewayFeePercent : 0))

  const monthlyGross = safePrice * safeCount
  const annualGross = monthlyGross * 12
  const gatewayMonthly = (monthlyGross * safeGateway) / 100

  const starterCommissionMonthly = monthlyGross * 0.09
  const starterNetMonthly = Math.max(0, monthlyGross - starterCommissionMonthly - gatewayMonthly)
  const starterNetAnnual = starterNetMonthly * 12

  const proSubscriptionMonthly = proBilling === 'annual' ? 1199 / 12 : 199
  const proNetMonthly = Math.max(0, monthlyGross - gatewayMonthly - proSubscriptionMonthly)
  const proNetAnnual = Math.max(
    0,
    annualGross - gatewayMonthly * 12 - (proBilling === 'annual' ? 1199 : 199 * 12),
  )

  return {
    monthlyGross,
    annualGross,
    starterCommissionMonthly,
    starterNetMonthly,
    starterNetAnnual,
    proSubscriptionMonthly,
    proNetMonthly,
    proNetAnnual,
    annualProSavings: proNetAnnual - starterNetAnnual,
  }
}
