// Vercel serverless entry: every /api/* request is routed here (see vercel.json)
// and handled by the same Express app that `npm run server` runs locally.
import app from '../server/app.js';

export default app;
