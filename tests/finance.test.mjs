import test from "node:test";
import assert from "node:assert/strict";

function calculateSip({ monthlyAmount, annualReturnPercent, years }) {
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

test("calculateSip returns expected totals for zero return", () => {
  const result = calculateSip({
    monthlyAmount: 1000,
    annualReturnPercent: 0,
    years: 1,
  });

  assert.equal(result.totalInvested, 12000);
  assert.equal(result.estimatedValue, 12000);
  assert.equal(result.estimatedGain, 0);
});

test("calculateSip compounds monthly contributions", () => {
  const result = calculateSip({
    monthlyAmount: 10000,
    annualReturnPercent: 12,
    years: 10,
  });

  assert.ok(result.estimatedValue > result.totalInvested);
  assert.equal(result.totalInvested, 1200000);
});
