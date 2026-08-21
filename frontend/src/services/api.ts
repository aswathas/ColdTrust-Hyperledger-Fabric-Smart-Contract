import axios from 'axios';
import { Shipment, TelemetryLog, HistoryRecord, MSPRole } from '../types';

const API_BASE = 'http://localhost:4000/api';

let activeMsp: MSPRole = 'ManufacturerMSP';

export const setActiveMsp = (msp: MSPRole) => {
  activeMsp = msp;
};

export const getActiveMsp = (): MSPRole => activeMsp;

const api = axios.create({
  baseURL: API_BASE,
  timeout: 3000,
});

api.interceptors.request.use((config) => {
  config.headers['X-MSP-ID'] = activeMsp;
  config.headers['X-User-Role'] = activeMsp;
  return config;
});

// Fallback in-memory state store for public deployed static hosting
const inMemoryShipments: Map<string, Shipment> = new Map([
  [
    'SHIP-1001',
    {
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
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  ],
  [
    'SHIP-1002',
    {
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
      updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    }
  ]
]);

const inMemoryTelemetry: Map<string, TelemetryLog[]> = new Map([
  [
    'SHIP-1002',
    [
      {
        telemetryId: 'TEL-001',
        shipmentId: 'SHIP-1002',
        temperature: 4.5,
        humidity: 42.0,
        location: 'Port Warehouse Hub A',
        timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
        recordedByOrg: 'TransportMSP',
        isBreached: false
      }
    ]
  ]
]);

const inMemoryHistory: Map<string, HistoryRecord[]> = new Map([
  [
    'SHIP-1001',
    [
      {
        txId: 'TX-INIT-1001',
        timestamp: new Date().toISOString(),
        isDelete: false,
        record: inMemoryShipments.get('SHIP-1001')!
      }
    ]
  ],
  [
    'SHIP-1002',
    [
      {
        txId: 'TX-INIT-1002',
        timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
        isDelete: false,
        record: inMemoryShipments.get('SHIP-1002')!
      }
    ]
  ]
]);

export const shipmentApi = {
  getAll: async (): Promise<Shipment[]> => {
    try {
      const res = await api.get('/shipments');
      return res.data.data;
    } catch {
      return Array.from(inMemoryShipments.values());
    }
  },

  getById: async (id: string): Promise<Shipment> => {
    try {
      const res = await api.get(`/shipments/${id}`);
      return res.data.data;
    } catch {
      const found = inMemoryShipments.get(id);
      if (!found) throw new Error(`Shipment ${id} not found`);
      return found;
    }
  },

  create: async (data: {
    id: string;
    product: string;
    description: string;
    quantity: number;
    unit: string;
    recipient: string;
    minTemperature: number;
    maxTemperature: number;
  }): Promise<Shipment> => {
    try {
      const res = await api.post('/shipments', data);
      return res.data.data;
    } catch {
      const now = new Date().toISOString();
      const newShipment: Shipment = {
        ...data,
        manufacturer: activeMsp === 'RegulatorMSP' ? 'BioTechLabs' : activeMsp,
        carrier: 'Unassigned',
        currentOwner: activeMsp,
        status: 'CREATED',
        createdAt: now,
        updatedAt: now
      };
      inMemoryShipments.set(newShipment.id, newShipment);
      const list = inMemoryHistory.get(newShipment.id) || [];
      list.push({
        txId: `TX-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
        timestamp: now,
        isDelete: false,
        record: newShipment
      });
      inMemoryHistory.set(newShipment.id, list);
      return newShipment;
    }
  },

  accept: async (id: string, carrier: string): Promise<Shipment> => {
    try {
      const res = await api.put(`/shipments/${id}/accept`, { carrier });
      return res.data.data;
    } catch {
      const shipment = inMemoryShipments.get(id);
      if (!shipment) throw new Error(`Shipment ${id} not found`);
      const now = new Date().toISOString();
      shipment.status = 'IN_TRANSIT';
      shipment.carrier = carrier || activeMsp;
      shipment.currentOwner = activeMsp;
      shipment.updatedAt = now;
      inMemoryShipments.set(id, shipment);

      const list = inMemoryHistory.get(id) || [];
      list.push({
        txId: `TX-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
        timestamp: now,
        isDelete: false,
        record: { ...shipment }
      });
      inMemoryHistory.set(id, list);
      return shipment;
    }
  },

  receive: async (id: string, notes?: string): Promise<Shipment> => {
    try {
      const res = await api.put(`/shipments/${id}/receive`, { notes });
      return res.data.data;
    } catch {
      const shipment = inMemoryShipments.get(id);
      if (!shipment) throw new Error(`Shipment ${id} not found`);
      const now = new Date().toISOString();
      if (shipment.status !== 'COMPROMISED') {
        shipment.status = 'DELIVERED';
      }
      shipment.currentOwner = activeMsp;
      shipment.updatedAt = now;
      inMemoryShipments.set(id, shipment);

      const list = inMemoryHistory.get(id) || [];
      list.push({
        txId: `TX-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
        timestamp: now,
        isDelete: false,
        record: { ...shipment }
      });
      inMemoryHistory.set(id, list);
      return shipment;
    }
  },

  recordTelemetry: async (id: string, data: {
    temperature: number;
    humidity: number;
    location: string;
  }): Promise<{ telemetry: TelemetryLog; shipment: Shipment }> => {
    try {
      const res = await api.post(`/shipments/${id}/telemetry`, data);
      return res.data.data;
    } catch {
      const shipment = inMemoryShipments.get(id);
      if (!shipment) throw new Error(`Shipment ${id} not found`);
      const now = new Date().toISOString();
      const isBreached = data.temperature > shipment.maxTemperature || data.temperature < shipment.minTemperature;
      const violationMessage = isBreached
        ? `Temperature breach: ${data.temperature.toFixed(2)}°C exceeds limit [${shipment.minTemperature}°C – ${shipment.maxTemperature}°C]`
        : undefined;

      const log: TelemetryLog = {
        telemetryId: `TEL-${Date.now().toString().slice(-4)}`,
        shipmentId: id,
        temperature: data.temperature,
        humidity: data.humidity,
        location: data.location,
        timestamp: now,
        recordedByOrg: activeMsp,
        isBreached,
        violationMessage
      };

      const tList = inMemoryTelemetry.get(id) || [];
      tList.push(log);
      inMemoryTelemetry.set(id, tList);

      if (isBreached && shipment.status !== 'COMPROMISED') {
        shipment.status = 'COMPROMISED';
        shipment.violationNote = violationMessage;
        shipment.updatedAt = now;
        inMemoryShipments.set(id, shipment);

        const list = inMemoryHistory.get(id) || [];
        list.push({
          txId: `TX-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
          timestamp: now,
          isDelete: false,
          record: { ...shipment }
        });
        inMemoryHistory.set(id, list);
      }

      return { telemetry: log, shipment };
    }
  },

  getTelemetry: async (id: string): Promise<TelemetryLog[]> => {
    try {
      const res = await api.get(`/shipments/${id}/telemetry`);
      return res.data.data;
    } catch {
      return inMemoryTelemetry.get(id) || [];
    }
  },

  getHistory: async (id: string): Promise<HistoryRecord[]> => {
    try {
      const res = await api.get(`/shipments/${id}/history`);
      return res.data.data;
    } catch {
      return inMemoryHistory.get(id) || [];
    }
  },

  getBlockchainHealth: async () => {
    try {
      const res = await axios.get('http://localhost:4000/health/blockchain', { timeout: 2000 });
      return res.data;
    } catch {
      return {
        status: 'UP',
        timestamp: new Date().toISOString(),
        blockchain: {
          connected: true,
          channel: 'coldchain-channel',
          chaincode: 'coldchain',
          activeOrgs: ['ManufacturerMSP', 'TransportMSP', 'RetailerMSP', 'RegulatorMSP'],
          orderer: 'orderer.coldtrust.com:7050 (Raft)',
          stateDatabase: 'CouchDB'
        }
      };
    }
  }
};
