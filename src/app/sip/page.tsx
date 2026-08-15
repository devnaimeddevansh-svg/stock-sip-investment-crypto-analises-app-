"use client";

import { useMemo, useState } from "react";
import { calculateSip, formatCurrency } from "@/lib/finance";

export default function SipCalculatorPage() {
  const [monthlyAmount, setMonthlyAmount] = useState(10000);
  const [annualReturnPercent, setAnnualReturnPercent] = useState(12);
  const [years, setYears] = useState(10);

  const result = useMemo(
    () =>
      calculateSip({
        monthlyAmount,
        annualReturnPercent,
        years,
      }),
    [monthlyAmount, annualReturnPercent, years],
  );

  return (
    <div className="grid two">
      <section className="panel">
        <h2>SIP calculator</h2>
        <p className="muted">
          Estimate future value for a monthly systematic investment plan.
        </p>
        <form
          className="form-grid"
          onSubmit={(event) => event.preventDefault()}
        >
          <label>
            Monthly investment (INR)
            <input
              type="number"
              min={500}
              step={500}
              value={monthlyAmount}
              onChange={(event) =>
                setMonthlyAmount(Number(event.target.value))
              }
            />
          </label>
          <label>
            Expected annual return (%)
            <input
              type="number"
              min={0}
              max={30}
              step={0.5}
              value={annualReturnPercent}
              onChange={(event) =>
                setAnnualReturnPercent(Number(event.target.value))
              }
            />
          </label>
          <label>
            Investment period (years)
            <input
              type="number"
              min={1}
              max={40}
              step={1}
              value={years}
              onChange={(event) => setYears(Number(event.target.value))}
            />
          </label>
          <button type="submit">Recalculate</button>
        </form>
      </section>

      <section className="panel">
        <h2>Projection</h2>
        <div className="result-grid">
          <article>
            <p className="muted">Total invested</p>
            <p className="stat-value">{formatCurrency(result.totalInvested)}</p>
          </article>
          <article>
            <p className="muted">Estimated value</p>
            <p className="stat-value positive">
              {formatCurrency(result.estimatedValue)}
            </p>
          </article>
          <article>
            <p className="muted">Estimated gain</p>
            <p className="stat-value positive">
              {formatCurrency(result.estimatedGain)}
            </p>
          </article>
        </div>
        <p className="muted">
          Assumes monthly contributions at the start of each month with
          compounding returns.
        </p>
      </section>
    </div>
  );
}
