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
});

api.interceptors.request.use((config) => {
  config.headers['X-MSP-ID'] = activeMsp;
  config.headers['X-User-Role'] = activeMsp;
  return config;
});

export const shipmentApi = {
  getAll: async (): Promise<Shipment[]> => {
    const res = await api.get('/shipments');
    return res.data.data;
  },

  getById: async (id: string): Promise<Shipment> => {
    const res = await api.get(`/shipments/${id}`);
    return res.data.data;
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
    const res = await api.post('/shipments', data);
    return res.data.data;
  },

  accept: async (id: string, carrier: string): Promise<Shipment> => {
    const res = await api.put(`/shipments/${id}/accept`, { carrier });
    return res.data.data;
  },

  receive: async (id: string, notes?: string): Promise<Shipment> => {
    const res = await api.put(`/shipments/${id}/receive`, { notes });
    return res.data.data;
  },

  recordTelemetry: async (id: string, data: {
    temperature: number;
    humidity: number;
    location: string;
  }): Promise<{ telemetry: TelemetryLog; shipment: Shipment }> => {
    const res = await api.post(`/shipments/${id}/telemetry`, data);
    return res.data.data;
  },

  getTelemetry: async (id: string): Promise<TelemetryLog[]> => {
    const res = await api.get(`/shipments/${id}/telemetry`);
    return res.data.data;
  },

  getHistory: async (id: string): Promise<HistoryRecord[]> => {
    const res = await api.get(`/shipments/${id}/history`);
    return res.data.data;
  },

  getBlockchainHealth: async () => {
    const res = await axios.get('http://localhost:4000/health/blockchain');
    return res.data;
  }
};
