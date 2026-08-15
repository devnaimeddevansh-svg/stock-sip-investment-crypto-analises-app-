import { fetchCryptoPrices } from "@/lib/crypto";
import { formatCurrency } from "@/lib/finance";
import {
  DEFAULT_PORTFOLIO,
  portfolioGain,
  portfolioValue,
} from "@/lib/portfolio";

export default async function DashboardPage() {
  const assets = await fetchCryptoPrices();
  const priceMap = Object.fromEntries(
    assets.map((asset) => [asset.symbol, asset.priceInr]),
  );
  const totalValue = portfolioValue(DEFAULT_PORTFOLIO, priceMap);
  const gain = portfolioGain(DEFAULT_PORTFOLIO, priceMap);
  const gainPercent = (gain / (totalValue - gain)) * 100;

  return (
    <div className="grid">
      <section className="grid two">
        <article className="panel">
          <p className="muted">Portfolio value</p>
          <p className="stat-value">{formatCurrency(totalValue)}</p>
          <p className={gain >= 0 ? "positive" : "negative"}>
            {gain >= 0 ? "+" : ""}
            {formatCurrency(gain)} ({gainPercent.toFixed(2)}%)
          </p>
        </article>
        <article className="panel">
          <p className="muted">Tracked assets</p>
          <p className="stat-value">{assets.length}</p>
          <p>Live crypto prices from CoinGecko</p>
        </article>
        <article className="panel">
          <p className="muted">SIP focus</p>
          <p className="stat-value">₹10,000/mo</p>
          <p>12% assumed annual return over 10 years</p>
        </article>
      </section>

      <section className="panel">
        <h2>Holdings</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Asset</th>
              <th>Quantity</th>
              <th>Avg buy</th>
              <th>Current</th>
              <th>P/L</th>
            </tr>
          </thead>
          <tbody>
            {DEFAULT_PORTFOLIO.map((holding) => {
              const current = priceMap[holding.symbol] ?? holding.avgBuyPrice;
              const pnl =
                holding.quantity * current -
                holding.quantity * holding.avgBuyPrice;
              return (
                <tr key={holding.symbol}>
                  <td>
                    <strong>{holding.symbol}</strong>
                    <div className="muted">{holding.name}</div>
                  </td>
                  <td>{holding.quantity}</td>
                  <td>{formatCurrency(holding.avgBuyPrice)}</td>
                  <td>{formatCurrency(current)}</td>
                  <td className={pnl >= 0 ? "positive" : "negative"}>
                    {formatCurrency(pnl)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <section className="panel">
        <h2>Market snapshot</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Asset</th>
              <th>Price (INR)</th>
              <th>24h change</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset) => (
              <tr key={asset.id}>
                <td>
                  <strong>{asset.symbol}</strong>
                  <div className="muted">{asset.name}</div>
                </td>
                <td>{formatCurrency(asset.priceInr)}</td>
                <td className={asset.change24h >= 0 ? "positive" : "negative"}>
                  {asset.change24h.toFixed(2)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
