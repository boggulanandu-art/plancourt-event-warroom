import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSimulatedCustomTrial } from './src/lib/demoData.ts';
import type { EventBrief, TrialResult, WhatIfScenarioType } from './src/lib/types.ts';
import { applyWhatIfChallenge } from './src/lib/whatIf.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const parsedPort = Number.parseInt(process.env.PORT ?? '', 10);
const PORT = Number.isInteger(parsedPort) && parsedPort > 0 ? parsedPort : 3000;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      engine: 'simulated',
    });
  });

  app.post('/api/trial/run', (req, res) => {
    const brief = req.body?.brief as EventBrief | undefined;
    if (!brief || !brief.eventName || !brief.budgetInr || !brief.guests) {
      res.status(400).json({ error: 'Invalid event brief payload.', code: 'BAD_REQUEST' });
      return;
    }
    const result = buildSimulatedCustomTrial(brief);
    res.json(result);
  });

  app.post('/api/trial/what-if', (req, res) => {
    const trial = req.body?.trial as TrialResult | undefined;
    const scenario = req.body?.scenario as WhatIfScenarioType | undefined;

    if (!trial || (scenario !== 'REDUCE_BUDGET_20' && scenario !== 'INCREASE_GUESTS_50')) {
      res.status(400).json({ error: 'Invalid What-If request.' });
      return;
    }

    res.json(applyWhatIfChallenge(trial, scenario));
  });

  const distDir = path.resolve(__dirname, 'dist');
  const distIndexHtml = path.join(distDir, 'index.html');
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    Boolean(process.env.K_SERVICE) ||
    (process.env.NODE_ENV !== 'development' && fs.existsSync(distIndexHtml));

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      if (fs.existsSync(distIndexHtml)) {
        res.sendFile(distIndexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PlanCourt server listening on http://0.0.0.0:${PORT} (${isProduction ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start PlanCourt server:', err);
  process.exit(1);
});
