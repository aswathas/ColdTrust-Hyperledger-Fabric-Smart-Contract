export type MSPRole = 'ManufacturerMSP' | 'TransportMSP' | 'RetailerMSP' | 'RegulatorMSP';

export type ShipmentStatus = 'CREATED' | 'IN_TRANSIT' | 'DELIVERED' | 'COMPROMISED';

export interface Shipment {
  id: string;
  product: string;
  description: string;
  quantity: number;
  unit: string;
  manufacturer: string;
  carrier: string;
  recipient: string;
  currentOwner: string;
  status: ShipmentStatus;
  minTemperature: number;
  maxTemperature: number;
  createdAt: string;
  updatedAt: string;
  violationNote?: string;
}

export interface TelemetryLog {
  telemetryId: string;
  shipmentId: string;
  temperature: number;
  humidity: number;
  location: string;
  timestamp: string;
  recordedByOrg: string;
  isBreached: boolean;
  violationMessage?: string;
}

export interface HistoryRecord {
  txId: string;
  timestamp: string;
  isDelete: boolean;
  record: Shipment;
}
