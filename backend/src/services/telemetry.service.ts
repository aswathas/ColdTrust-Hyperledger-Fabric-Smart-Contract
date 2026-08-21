import { gatewayService } from './gateway.service';
import { TelemetryLog, Shipment, MSPRole } from '../types';

export class TelemetryService {
  public async recordTelemetry(
    shipmentId: string,
    data: any,
    mspId: MSPRole
  ): Promise<{ telemetry: TelemetryLog; shipment: Shipment }> {
    return gatewayService.recordTelemetry(shipmentId, data, mspId);
  }

  public async getShipmentTelemetry(shipmentId: string): Promise<TelemetryLog[]> {
    return gatewayService.getShipmentTelemetry(shipmentId);
  }
}

export const telemetryService = new TelemetryService();
