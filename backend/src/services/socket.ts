import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';
import { redis } from '../utils/redis';
import { logger } from '../utils/logger';

let io: Server;

export function initSocketServer(server: HttpServer) {
  io = new Server(server, {
    cors: { origin: '*' },
    pingInterval: 10000,
    pingTimeout: 5000
  });

  io.on('connection', (socket: Socket) => {
    logger.info({ id: socket.id }, 'Client connected');
    socket.on('disconnect', () => logger.info({ id: socket.id }, 'Client disconnected'));
  });

  subscribeToAlerts();
  startBroadcastLoop();
}

function subscribeToAlerts() {
  const subscriber = redis.duplicate();
  subscriber.subscribe('alert:events', 'price:events', (err) => {
    if (err) logger.error({ err }, 'Failed to subscribe to alert or price channels');
  });
  subscriber.on('message', (channel, message) => {
    try {
      const payload = JSON.parse(message);
      if (channel === 'alert:events') {
        broadcastAlert(payload);
      } else {
        broadcastPriceUpdate(payload);
      }
    } catch {
      logger.warn('Invalid message payload');
    }
  });
}

async function startBroadcastLoop() {
  setInterval(async () => {
    const snapshot = await redis.get('latest:snapshot');
    if (snapshot) {
      broadcastPriceUpdate(JSON.parse(snapshot));
    }
  }, 11000);
}

export function broadcastPriceUpdate(payload: unknown) {
  io?.emit('price:update', payload);
}

export function broadcastAlert(payload: unknown) {
  io?.emit('alert:triggered', payload);
}
