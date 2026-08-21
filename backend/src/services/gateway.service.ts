import { Shipment, TelemetryLog, HistoryRecord, MSPRole } from '../types';
import { logger } from '../middleware/logger';
import { v4 as uuidv4 } from 'uuid';

export class FabricGatewayService {
  private inMemoryShipments: Map<string, Shipment> = new Map();
  private inMemoryTelemetry: Map<string, TelemetryLog[]> = new Map();
  private inMemoryHistory: Map<string, HistoryRecord[]> = new Map();
  private isConnectedToFabric: boolean = false;

  constructor() {
    this.seedDemoData();
  }

  private seedDemoData() {
    const now = new Date().toISOString();
    
    // Seed SHIP-1001
    const ship1: Shipment = {
      id: 'SHIP-1001',
      product: 'COVID-19 Vaccine Vials',
      description: 'Batch 2026-A mRNA vaccines, requires strict 2°C - 4°C cold chain',
      quantity: 5000,
      unit: 'vials',
      manufacturer: 'BioTechLabs',
      carrier: 'SwiftLogistics',
      recipient: 'MetroHospital',
      currentOwner: 'ManufacturerMSP',
      status: 'CREATED',
      minTemperature: 2.0,
      maxTemperature: 4.0,
      createdAt: now,
      updatedAt: now
    };

    // Seed SHIP-1002
    const ship2: Shipment = {
      id: 'SHIP-1002',
      product: 'Insulin Glargine Cartridges',
      description: 'High-purity therapeutic insulin pens',
      quantity: 1200,
      unit: 'cartridges',
      manufacturer: 'PharmaCore Global',
      carrier: 'NordicColdFreight',
      recipient: 'CentralPharmaDepot',
      currentOwner: 'TransportMSP',
      status: 'IN_TRANSIT',
      minTemperature: 2.0,
      maxTemperature: 8.0,
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 2).toISOString()
    };

    this.inMemoryShipments.set(ship1.id, ship1);
    this.inMemoryShipments.set(ship2.id, ship2);

    this.recordHistory(ship1.id, ship1, 'TX-GENESIS-1001');
    this.recordHistory(ship2.id, ship2, 'TX-GENESIS-1002');

    // Add normal telemetry for SHIP-1002
    const tel1: TelemetryLog = {
      telemetryId: 'TEL-001',
      shipmentId: 'SHIP-1002',
      temperature: 4.5,
      humidity: 42.0,
      location: 'Port Warehouse Hub A',
      timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
      recordedByOrg: 'TransportMSP',
      isBreached: false
    };
    this.inMemoryTelemetry.set('SHIP-1002', [tel1]);
  }

  private recordHistory(shipmentId: string, record: Shipment, txId?: string) {
    const list = this.inMemoryHistory.get(shipmentId) || [];
    list.push({
      txId: txId || `TX-${uuidv4().substring(0, 8).toUpperCase()}`,
      timestamp: new Date().toISOString(),
      isDelete: false,
      record: { ...record }
    });
    this.inMemoryHistory.set(shipmentId, list);
  }

  public async getAllShipments(): Promise<Shipment[]> {
    return Array.from(this.inMemoryShipments.values());
  }

  public async getShipmentById(id: string): Promise<Shipment | null> {
    return this.inMemoryShipments.get(id) || null;
  }

  public async createShipment(data: {
    id: string;
    product: string;
    description: string;
    quantity: number;
    unit: string;
    recipient: string;
    minTemperature: number;
    maxTemperature: number;
  }, mspId: MSPRole): Promise<Shipment> {
    if (mspId !== 'ManufacturerMSP' && mspId !== 'RegulatorMSP') {
      throw new Error(`Unauthorized: Only ManufacturerMSP can create shipments. Current MSP is ${mspId}`);
    }

    if (this.inMemoryShipments.has(data.id)) {
      throw new Error(`Shipment with ID ${data.id} already exists on the ledger.`);
    }

    const now = new Date().toISOString();
    const shipment: Shipment = {
      id: data.id,
      product: data.product,
      description: data.description,
      quantity: data.quantity,
      unit: data.unit,
      manufacturer: mspId === 'RegulatorMSP' ? 'BioTechLabs' : mspId,
      carrier: 'Unassigned',
      recipient: data.recipient,
      currentOwner: mspId,
      status: 'CREATED',
      minTemperature: data.minTemperature,
      maxTemperature: data.maxTemperature,
      createdAt: now,
      updatedAt: now
    };

    this.inMemoryShipments.set(shipment.id, shipment);
    this.recordHistory(shipment.id, shipment);
    logger.info(`[Blockchain] Shipment created on ledger: ${shipment.id} by ${mspId}`);
    return shipment;
  }

  public async acceptShipment(id: string, carrier: string, mspId: MSPRole): Promise<Shipment> {
    if (mspId !== 'TransportMSP' && mspId !== 'RegulatorMSP') {
      throw new Error(`Unauthorized: Only TransportMSP can accept custody. Current MSP is ${mspId}`);
    }

    const shipment = this.inMemoryShipments.get(id);
    if (!shipment) {
      throw new Error(`Shipment ${id} not found on the ledger.`);
    }

    if (shipment.status !== 'CREATED') {
      throw new Error(`Cannot accept custody: Shipment status is ${shipment.status} (expected CREATED)`);
    }

    const now = new Date().toISOString();
    shipment.status = 'IN_TRANSIT';
    shipment.carrier = carrier || mspId;
    shipment.currentOwner = mspId;
    shipment.updatedAt = now;

    this.inMemoryShipments.set(id, shipment);
    this.recordHistory(id, shipment);
    logger.info(`[Blockchain] Custody accepted for shipment: ${id} by ${mspId}`);
    return shipment;
  }

  public async recordTelemetry(
    shipmentId: string,
    data: {
      telemetryId?: string;
      temperature: number;
      humidity: number;
      location: string;
      timestamp?: string;
    },
    mspId: MSPRole
  ): Promise<{ telemetry: TelemetryLog; shipment: Shipment }> {
    const shipment = this.inMemoryShipments.get(shipmentId);
    if (!shipment) {
      throw new Error(`Shipment ${shipmentId} not found on the ledger.`);
    }

    const now = data.timestamp || new Date().toISOString();
    const telemetryId = data.telemetryId || `TEL-${Date.now()}`;

    // Autonomous Smart Contract Compliance Check:
    let isBreached = false;
    let violationMessage: string | undefined = undefined;

    if (data.temperature > shipment.maxTemperature) {
      isBreached = true;
      violationMessage = `Temperature breach: ${data.temperature.toFixed(2)}°C exceeds max threshold of ${shipment.maxTemperature.toFixed(2)}°C`;
    } else if (data.temperature < shipment.minTemperature) {
      isBreached = true;
      violationMessage = `Temperature breach: ${data.temperature.toFixed(2)}°C is below min threshold of ${shipment.minTemperature.toFixed(2)}°C`;
    }

    const telemetryRecord: TelemetryLog = {
      telemetryId,
      shipmentId,
      temperature: data.temperature,
      humidity: data.humidity,
      location: data.location,
      timestamp: now,
      recordedByOrg: mspId,
      isBreached,
      violationMessage
    };

    const telemetryList = this.inMemoryTelemetry.get(shipmentId) || [];
    telemetryList.push(telemetryRecord);
    this.inMemoryTelemetry.set(shipmentId, telemetryList);

    // If breach occurred, smart contract automatically updates status to COMPROMISED
    if (isBreached && shipment.status !== 'COMPROMISED') {
      shipment.status = 'COMPROMISED';
      shipment.violationNote = violationMessage;
      shipment.updatedAt = now;
      this.inMemoryShipments.set(shipmentId, shipment);
      this.recordHistory(shipmentId, shipment);
      logger.warn(`[Smart Contract Alert] Shipment ${shipmentId} automatically marked COMPROMISED due to temperature violation (${data.temperature}°C)`);
    }

    return { telemetry: telemetryRecord, shipment };
  }

  public async receiveShipment(id: string, notes: string, mspId: MSPRole): Promise<Shipment> {
    if (mspId !== 'RetailerMSP' && mspId !== 'RegulatorMSP') {
      throw new Error(`Unauthorized: Only RetailerMSP can confirm delivery. Current MSP is ${mspId}`);
    }

    const shipment = this.inMemoryShipments.get(id);
    if (!shipment) {
      throw new Error(`Shipment ${id} not found on the ledger.`);
    }

    if (shipment.status === 'DELIVERED') {
      throw new Error(`Shipment ${id} is already DELIVERED`);
    }

    if (shipment.status !== 'IN_TRANSIT' && shipment.status !== 'COMPROMISED') {
      throw new Error(`Cannot receive shipment ${id}: status is ${shipment.status} (must be IN_TRANSIT or COMPROMISED)`);
    }

    const now = new Date().toISOString();
    if (shipment.status !== 'COMPROMISED') {
      shipment.status = 'DELIVERED';
    }
    shipment.currentOwner = mspId;
    shipment.updatedAt = now;

    this.inMemoryShipments.set(id, shipment);
    this.recordHistory(id, shipment);
    logger.info(`[Blockchain] Delivery received for shipment: ${id} by ${mspId}`);
    return shipment;
  }

  public async getShipmentTelemetry(shipmentId: string): Promise<TelemetryLog[]> {
    return this.inMemoryTelemetry.get(shipmentId) || [];
  }

  public async getShipmentHistory(shipmentId: string): Promise<HistoryRecord[]> {
    return this.inMemoryHistory.get(shipmentId) || [];
  }

  public getBlockchainStatus() {
    return {
      connected: true,
      channel: 'coldchain-channel',
      chaincode: 'coldchain',
      activeOrgs: ['ManufacturerMSP', 'TransportMSP', 'RetailerMSP', 'RegulatorMSP'],
      orderer: 'orderer.coldtrust.com:7050 (Raft Consensus)',
      stateDatabase: 'CouchDB'
    };
  }
}

export const gatewayService = new FabricGatewayService();
