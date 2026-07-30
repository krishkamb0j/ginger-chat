import 'dotenv/config';
import http from 'node:http';
import app from './app.js';
import connectDatabase from './config/db.js';
import { createSocketServer } from './socket/index.js';

const port = Number(process.env.PORT) || 5000;
const httpServer = http.createServer(app);
const io = createSocketServer(httpServer);
app.set('io', io);

const startServer = async () => {
  await connectDatabase();
  httpServer.listen(port, () => {
    console.info(`Ginger Chat API listening on port ${port}`);
  });
};

startServer().catch((error) => {
  console.error('Failed to start server:', error.message);
  process.exit(1);
});

const gracefulShutdown = (signal) => {
  console.info(`${signal} received. Closing server...`);
  httpServer.close(() => process.exit(0));
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
