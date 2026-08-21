import { Request, Response, NextFunction } from 'express';
import { shipmentService } from '../services/shipment.service';
import { createShipmentSchema, acceptShipmentSchema, receiveShipmentSchema } from '../schemas/shipment.schema';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export class ShipmentController {
  public async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const shipments = await shipmentService.getAllShipments();
      return res.status(200).json({
        success: true,
        count: shipments.length,
        data: shipments
      });
    } catch (error) {
      next(error);
    }
  }

  public async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const shipment = await shipmentService.getShipmentById(id);
      if (!shipment) {
        return res.status(404).json({
          success: false,
          error: `Shipment with ID ${id} not found`
        });
      }
      return res.status(200).json({
        success: true,
        data: shipment
      });
    } catch (error) {
      next(error);
    }
  }

  public async create(req: Request, res: Response, next: NextFunction) {
    try {
      const authReq = req as AuthenticatedRequest;
      const validatedData = createShipmentSchema.parse(req.body);
      const newShipment = await shipmentService.createShipment(validatedData, authReq.mspId);
      return res.status(201).json({
        success: true,
        message: 'Shipment created successfully on blockchain ledger',
        data: newShipment
      });
    } catch (error) {
      next(error);
    }
  }

  public async accept(req: Request, res: Response, next: NextFunction) {
    try {
      const authReq = req as AuthenticatedRequest;
      const { id } = req.params;
      const { carrier } = acceptShipmentSchema.parse(req.body);
      const updatedShipment = await shipmentService.acceptShipment(id, carrier, authReq.mspId);
      return res.status(200).json({
        success: true,
        message: 'Shipment accepted into custody (status: IN_TRANSIT)',
        data: updatedShipment
      });
    } catch (error) {
      next(error);
    }
  }

  public async receive(req: Request, res: Response, next: NextFunction) {
    try {
      const authReq = req as AuthenticatedRequest;
      const { id } = req.params;
      const { notes } = receiveShipmentSchema.parse(req.body);
      const updatedShipment = await shipmentService.receiveShipment(id, notes, authReq.mspId);
      return res.status(200).json({
        success: true,
        message: 'Shipment received and finalized',
        data: updatedShipment
      });
    } catch (error) {
      next(error);
    }
  }

  public async getHistory(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const history = await shipmentService.getShipmentHistory(id);
      return res.status(200).json({
        success: true,
        count: history.length,
        data: history
      });
    } catch (error) {
      next(error);
    }
  }
}

export const shipmentController = new ShipmentController();
