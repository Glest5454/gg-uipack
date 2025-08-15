import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(app: Express): Promise<Server> {
  // FiveM UI Pack primarily runs on client-side
  // Server only needs to serve static files
  
  // Health check endpoint for monitoring
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'fivem-uipack' });
  });

  const httpServer = createServer(app);
  return httpServer;
}
