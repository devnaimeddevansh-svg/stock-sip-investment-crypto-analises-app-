import { fetchCryptoPrices } from "@/lib/crypto";
import { formatCurrency } from "@/lib/finance";

export default async function CryptoAnalysisPage() {
  const assets = await fetchCryptoPrices();
  const sorted = [...assets].sort((a, b) => b.change24h - a.change24h);
  const topGainer = sorted[0];
  const topLoser = sorted[sorted.length - 1];
  const averageChange =
    assets.reduce((sum, asset) => sum + asset.change24h, 0) / assets.length;

  return (
    <div className="grid">
      <section className="grid two">
        <article className="panel">
          <p className="muted">Top gainer (24h)</p>
          <p className="stat-value positive">{topGainer.symbol}</p>
          <p>{topGainer.change24h.toFixed(2)}%</p>
        </article>
        <article className="panel">
          <p className="muted">Top loser (24h)</p>
          <p className="stat-value negative">{topLoser.symbol}</p>
          <p>{topLoser.change24h.toFixed(2)}%</p>
        </article>
        <article className="panel">
          <p className="muted">Average 24h move</p>
          <p className="stat-value">{averageChange.toFixed(2)}%</p>
          <p>Across tracked assets</p>
        </article>
      </section>

      <section className="panel">
        <h2>Crypto market analysis</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Asset</th>
              <th>Price</th>
              <th>24h</th>
              <th>Market cap</th>
              <th>Signal</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((asset) => {
              const signal =
                asset.change24h > 2
                  ? "Bullish"
                  : asset.change24h < -2
                    ? "Bearish"
                    : "Neutral";
              return (
                <tr key={asset.id}>
                  <td>
                    <strong>{asset.symbol}</strong>
                    <div className="muted">{asset.name}</div>
                  </td>
                  <td>{formatCurrency(asset.priceInr)}</td>
                  <td className={asset.change24h >= 0 ? "positive" : "negative"}>
                    {asset.change24h.toFixed(2)}%
                  </td>
                  <td>{formatCurrency(asset.marketCapInr)}</td>
                  <td>
                    <span className="badge">{signal}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}
