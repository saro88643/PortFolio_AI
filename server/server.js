const app = require('./src/app');
const env = require('./src/config/environment');
const { connectDB, disconnectDB } = require('./src/config/database');
const logger = require('./src/utils/logger');

let server;

const startServer = async () => {
  try {
    logger.info('Initializing ProFolio AI server lifecycle...');

    // 1. Establish Database Connection prior to binding HTTP listener
    await connectDB();

    // 2. Start Express Server
    server = app.listen(env.PORT, () => {
      logger.info(`🚀 ProFolio AI Server running on port ${env.PORT} in ${env.NODE_ENV} mode`);
      logger.info(`🔗 API Health Check: http://localhost:${env.PORT}/api/v1/health`);
      logger.info(`🔗 API Readiness Check: http://localhost:${env.PORT}/api/v1/ready`);
    });
  } catch (error) {
    logger.error(`Failed to initialize application server: ${error.message}`);
    if (env.NODE_ENV !== 'test') {
      process.exit(1);
    }
  }
};

const handleGracefulShutdown = (signal) => {
  logger.warn(`Received ${signal} signal. Initiating graceful shutdown...`);
  if (server) {
    server.close(async () => {
      logger.info('HTTP server closed successfully.');
      await disconnectDB();
      logger.info('Graceful shutdown completed. Exiting process.');
      process.exit(0);
    });
  } else {
    disconnectDB().then(() => process.exit(0));
  }
};

process.on('SIGTERM', () => handleGracefulShutdown('SIGTERM'));
process.on('SIGINT', () => handleGracefulShutdown('SIGINT'));

process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Promise Rejection caught:', err);
  if (server) {
    server.close(async () => {
      await disconnectDB();
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});

startServer();
