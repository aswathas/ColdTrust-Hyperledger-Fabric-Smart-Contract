import { Request, Response, NextFunction } from 'express';
import { telemetryService } from '../services/telemetry.service';
import { createTelemetrySchema } from '../schemas/shipment.schema';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class TelemetryController {
  public async record(req: Request, res: Response, next: NextFunction) {
    try {
      const authReq = req as AuthenticatedRequest;
      const { id } = req.params;
      const validatedData = createTelemetrySchema.parse(req.body);
      const result = await telemetryService.recordTelemetry(id, validatedData, authReq.mspId);
      
      return res.status(201).json({
        success: true,
        message: result.telemetry.isBreached 
          ? 'Telemetry recorded: SMART CONTRACT ALERT - Temperature breach detected!' 
          : 'Telemetry recorded successfully within safe thermal envelope',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  public async getByShipmentId(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const telemetry = await telemetryService.getShipmentTelemetry(id);
      return res.status(200).json({
        success: true,
        count: telemetry.length,
        data: telemetry
      });
    } catch (error) {
      next(error);
    }
  }
}

export const telemetryController = new TelemetryController();
