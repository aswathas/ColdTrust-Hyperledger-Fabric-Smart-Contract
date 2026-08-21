import { Router } from 'express';
import { shipmentController } from '../controllers/shipment.controller';
import { telemetryController } from '../controllers/telemetry.controller';

const router = Router();

router.get('/', shipmentController.getAll.bind(shipmentController));
router.post('/', shipmentController.create.bind(shipmentController));
router.get('/:id', shipmentController.getById.bind(shipmentController));
router.put('/:id/accept', shipmentController.accept.bind(shipmentController));
router.put('/:id/receive', shipmentController.receive.bind(shipmentController));
router.get('/:id/history', shipmentController.getHistory.bind(shipmentController));

// Nested telemetry routes under shipment
router.post('/:id/telemetry', telemetryController.record.bind(telemetryController));
router.get('/:id/telemetry', telemetryController.getByShipmentId.bind(telemetryController));

export default router;
