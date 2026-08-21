import app from './app';
import { config } from './config';
import { logger } from './middleware/logger';

const server = app.listen(config.port, () => {
  logger.info(`=======================================================`);
  logger.info(`ColdTrust Backend REST API Gateway is running`);
  logger.info(`Port: ${config.port} | Mode: ${config.nodeEnv}`);
  logger.info(`Swagger API Docs: http://localhost:${config.port}/api-docs`);
  logger.info(`Health Endpoint: http://localhost:${config.port}/health`);
  logger.info(`Consortium Channel: ${config.channelName}`);
  logger.info(`Chaincode: ${config.chaincodeName}`);
  logger.info(`=======================================================`);
});

process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
  });
});

export default server;
