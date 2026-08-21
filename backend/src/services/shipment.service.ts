import { gatewayService } from './gateway.service';
import { Shipment, MSPRole, HistoryRecord } from '../types';

export class ShipmentService {
  public async getAllShipments(): Promise<Shipment[]> {
    return gatewayService.getAllShipments();
  }

  public async getShipmentById(id: string): Promise<Shipment | null> {
    return gatewayService.getShipmentById(id);
  }

  public async createShipment(data: any, mspId: MSPRole): Promise<Shipment> {
    return gatewayService.createShipment(data, mspId);
  }

  public async acceptShipment(id: string, carrier: string, mspId: MSPRole): Promise<Shipment> {
    return gatewayService.acceptShipment(id, carrier, mspId);
  }

  public async receiveShipment(id: string, notes: string, mspId: MSPRole): Promise<Shipment> {
    return gatewayService.receiveShipment(id, notes, mspId);
  }

  public async getShipmentHistory(id: string): Promise<HistoryRecord[]> {
    return gatewayService.getShipmentHistory(id);
  }
}

export const shipmentService = new ShipmentService();
