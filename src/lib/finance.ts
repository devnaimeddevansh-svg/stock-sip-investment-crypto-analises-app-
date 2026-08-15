export type SipInput = {
  monthlyAmount: number;
  annualReturnPercent: number;
  years: number;
};

export type SipResult = {
  totalInvested: number;
  estimatedValue: number;
  estimatedGain: number;
};

export function calculateSip({
  monthlyAmount,
  annualReturnPercent,
  years,
}: SipInput): SipResult {
  const months = years * 12;
  const monthlyRate = annualReturnPercent / 100 / 12;
  const totalInvested = monthlyAmount * months;

  let estimatedValue = 0;
  if (monthlyRate === 0) {
    estimatedValue = totalInvested;
  } else {
    estimatedValue =
      monthlyAmount *
      ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
      (1 + monthlyRate);
  }

  return {
    totalInvested,
    estimatedValue,
    estimatedGain: estimatedValue - totalInvested,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(2)}%`;
}
