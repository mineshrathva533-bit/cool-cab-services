import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { connectDB } from './server/config/db';
import { seedDatabase } from './server/seed';

import authRoutes from './server/routes/authRoutes';
import adminRoutes from './server/routes/adminRoutes';
import hrRoutes from './server/routes/hrRoutes';
import maintenanceRoutes from './server/routes/maintenanceRoutes';
import movementRoutes from './server/routes/movementRoutes';
import financeRoutes from './server/routes/financeRoutes';
import qaRoutes from './server/routes/qaRoutes';
import { errorHandler } from './server/middleware/errorHandler';

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  // Initialize DB Connection
  await connectDB();
  // To seed initial demo data, run `npm run seed`

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Serve file uploads
  const uploadDir = path.join(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  app.use('/uploads', express.static(uploadDir));

  // Health check
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ success: true, status: 'ok', app: 'Cool Cab Services Management System' });
  });

  // Mount API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/hr', hrRoutes);
  app.use('/api/maintenance', maintenanceRoutes);
  app.use('/api/movement', movementRoutes);
  app.use('/api/finance', financeRoutes);
  app.use('/api/qa', qaRoutes);

  // Global error handler
  app.use(errorHandler);

  // Vite middleware for dev / static serving for prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cool Cab Services Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal error starting Cool Cab Services server:', err);
});
