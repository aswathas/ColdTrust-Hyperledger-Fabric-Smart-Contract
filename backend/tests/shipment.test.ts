import request from 'supertest';
import app from '../src/app';

describe('ColdTrust REST API & Smart Contract Verification Suite', () => {
  describe('Health Probes', () => {
    it('should return health status UP', async () => {
      const res = await request(app).get('/health');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('UP');
    });

    it('should return blockchain consortium health', async () => {
      const res = await request(app).get('/health/blockchain');
      expect(res.status).toBe(200);
      expect(res.body.blockchain.channel).toBe('coldchain-channel');
      expect(res.body.blockchain.activeOrgs).toContain('ManufacturerMSP');
      expect(res.body.blockchain.activeOrgs).toContain('TransportMSP');
    });
  });

  describe('Shipment Management & Lifecycle Endpoints', () => {
    it('should fetch all shipments on the ledger', async () => {
      const res = await request(app).get('/api/shipments');
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.count).toBeGreaterThanOrEqual(2);
    });

    it('should fetch a specific shipment by ID', async () => {
      const res = await request(app).get('/api/shipments/SHIP-1001');
      expect(res.status).toBe(200);
      expect(res.body.data.id).toBe('SHIP-1001');
      expect(res.body.data.minTemperature).toBe(2.0);
      expect(res.body.data.maxTemperature).toBe(4.0);
    });

    it('should enforce MSP access control: only ManufacturerMSP can create shipments', async () => {
      const payload = {
        id: 'SHIP-FORBIDDEN',
        product: 'Unauthorized Batch',
        quantity: 100,
        unit: 'vials',
        recipient: 'Illegal Clinic',
        minTemperature: 2.0,
        maxTemperature: 8.0
      };

      const res = await request(app)
        .post('/api/shipments')
        .set('X-MSP-ID', 'TransportMSP')
        .send(payload);

      expect(res.status).toBe(500);
      expect(res.body.error).toContain('Unauthorized: Only ManufacturerMSP');
    });

    it('should successfully create a new shipment as ManufacturerMSP', async () => {
      const payload = {
        id: 'SHIP-TEST-99',
        product: 'Rotavirus Vaccine',
        description: 'Pediatric cold-chain vaccine units',
        quantity: 3000,
        unit: 'vials',
        recipient: 'StJudeHospital',
        minTemperature: 2.0,
        maxTemperature: 4.0
      };

      const res = await request(app)
        .post('/api/shipments')
        .set('X-MSP-ID', 'ManufacturerMSP')
        .send(payload);

      expect(res.status).toBe(201);
      expect(res.body.data.id).toBe('SHIP-TEST-99');
      expect(res.body.data.status).toBe('CREATED');
      expect(res.body.data.currentOwner).toBe('ManufacturerMSP');
    });

    it('should allow TransportMSP to accept custody and transition to IN_TRANSIT', async () => {
      const res = await request(app)
        .put('/api/shipments/SHIP-TEST-99/accept')
        .set('X-MSP-ID', 'TransportMSP')
        .send({ carrier: 'SwiftLogistics Express' });

      expect(res.status).toBe(200);
      expect(res.body.data.status).toBe('IN_TRANSIT');
      expect(res.body.data.currentOwner).toBe('TransportMSP');
      expect(res.body.data.carrier).toBe('SwiftLogistics Express');
    });

    it('should record compliant IoT telemetry without triggering breach', async () => {
      const telemetryPayload = {
        temperature: 3.1, // Within [2.0, 4.0]
        humidity: 44.0,
        location: 'Highway Route 40 - Checkpoint 1'
      };

      const res = await request(app)
        .post('/api/shipments/SHIP-TEST-99/telemetry')
        .set('X-MSP-ID', 'TransportMSP')
        .send(telemetryPayload);

      expect(res.status).toBe(201);
      expect(res.body.data.telemetry.isBreached).toBe(false);
      expect(res.body.data.shipment.status).toBe('IN_TRANSIT');
    });

    it('should autonomously trigger smart-contract breach when temperature exceeds max threshold (5.2°C > 4.0°C)', async () => {
      const breachPayload = {
        temperature: 5.2, // Exceeds max 4.0
        humidity: 58.0,
        location: 'Depot Transfer Bay 4 - Cooling Failure'
      };

      const res = await request(app)
        .post('/api/shipments/SHIP-TEST-99/telemetry')
        .set('X-MSP-ID', 'TransportMSP')
        .send(breachPayload);

      expect(res.status).toBe(201);
      expect(res.body.data.telemetry.isBreached).toBe(true);
      expect(res.body.data.telemetry.violationMessage).toContain('5.20°C exceeds max threshold of 4.00°C');
      expect(res.body.data.shipment.status).toBe('COMPROMISED');
      expect(res.body.data.shipment.violationNote).toContain('5.20°C exceeds max threshold');
    });

    it('should fetch complete telemetry history for a shipment', async () => {
      const res = await request(app).get('/api/shipments/SHIP-TEST-99/telemetry');
      expect(res.status).toBe(200);
      expect(res.body.count).toBe(2);
      expect(res.body.data[1].temperature).toBe(5.2);
      expect(res.body.data[1].isBreached).toBe(true);
    });

    it('should fetch cryptographic blockchain transaction audit trail', async () => {
      const res = await request(app).get('/api/shipments/SHIP-TEST-99/history');
      expect(res.status).toBe(200);
      expect(res.body.count).toBeGreaterThanOrEqual(3);
      expect(res.body.data[0].txId).toBeDefined();
      expect(res.body.data[0].timestamp).toBeDefined();
    });
  });
});
