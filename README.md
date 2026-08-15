# Stock SIP & Crypto Analysis App

A Next.js workspace for tracking systematic investment plans (SIP) and analyzing crypto market data.

## Features

- **Dashboard** – portfolio overview with live crypto prices
- **SIP Calculator** – project future value from monthly investments
- **Crypto Analysis** – market snapshot with bullish/bearish signals

## Development

```bash
./scripts/cloud-agent-install.sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm test` | Unit tests |

## Cloud Agent environment

Repository bootstrap is handled by `.cursor/environment.json`:

- `install` runs `./scripts/cloud-agent-install.sh` (`npm ci`)
- `terminals` starts `npm run dev` on port 3000
