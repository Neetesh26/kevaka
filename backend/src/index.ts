import 'dotenv/config';
import http from 'http';
import { app } from './app';
import { initSocketServer } from './services/socket';
import { logger } from './utils/logger';
import { connectDB } from './db';

const PORT = Number(process.env.PORT || 4000);

async function startServer() {
  try {
    // Connect to MongoDB
    await connectDB();

    const server = http.createServer(app);
    initSocketServer(server);

    server.listen(PORT, () => {
      logger.info({ port: PORT }, 'Backend server listening');
    });
  } catch (error) {
    logger.error({ error }, 'Failed to start server');
    process.exit(1);
  }
}

startServer();
