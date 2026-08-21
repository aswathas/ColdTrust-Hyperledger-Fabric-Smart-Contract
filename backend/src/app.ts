import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import { swaggerDocument } from './docs/swagger';
import shipmentRoutes from './routes/shipment.routes';
import healthRoutes from './routes/health.routes';
import { mspContextMiddleware } from './middleware/auth.middleware';
import { errorHandler } from './middleware/error.middleware';
import { logger } from './middleware/logger';

const app = express();

// Security Middlewares
app.use(helmet());
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-MSP-ID', 'X-User-Role']
}));

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
  message: { success: false, error: 'Too many requests, please try again later.' }
});
app.use(limiter);

// Body Parsers
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Request Logger
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.url} - IP: ${req.ip}`);
  next();
});

// Identity & Role Context Middleware
app.use(mspContextMiddleware);

// API Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Route Handlers
app.use('/api/shipments', shipmentRoutes);
app.use('/health', healthRoutes);

// Base route
app.get('/', (req, res) => {
  res.json({
    project: 'ColdTrust Cold-Chain Traceability & Smart Contract Enforcement Platform',
    developer: 'Ramkumar Akula (RA2311050010086)',
    subject: 'Smart Contract and its Application Development',
    docs: '/api-docs',
    health: '/health'
  });
});

// Centralized Error Handling
app.use(errorHandler);

export default app;
