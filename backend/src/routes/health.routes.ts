import { Router } from 'express';
import { healthController } from '../controllers/health.controller';

const router = Router();

router.get('/', healthController.getHealth.bind(healthController));
router.get('/blockchain', healthController.getBlockchainHealth.bind(healthController));
router.get('/database', healthController.getDatabaseHealth.bind(healthController));

export default router;
