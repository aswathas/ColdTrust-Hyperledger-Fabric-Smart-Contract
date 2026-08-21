export const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'ColdTrust Cold-Chain Traceability & Smart Contract REST API',
    version: '1.0.0',
    description: 'Enterprise REST API gateway for permissioned Hyperledger Fabric cold chain traceability, custody transfer, and automated temperature compliance enforcement.',
    contact: {
      name: 'Ramkumar Akula',
      email: 'RA2311050010086'
    }
  },
  servers: [
    {
      url: 'http://localhost:4000',
      description: 'Local Enterprise API Gateway'
    }
  ],
  tags: [
    { name: 'Shipments', description: 'Cold-chain shipment lifecycle operations' },
    { name: 'Telemetry', description: 'IoT sensor temperature and humidity ingestion' },
    { name: 'Health', description: 'Consortium node and ledger health probes' }
  ],
  paths: {
    '/api/shipments': {
      get: {
        tags: ['Shipments'],
        summary: 'Query all shipments on ledger',
        responses: {
          '200': { description: 'List of shipments retrieved' }
        }
      },
      post: {
        tags: ['Shipments'],
        summary: 'Create a new shipment (ManufacturerMSP only)',
        parameters: [
          {
            name: 'X-MSP-ID',
            in: 'header',
            required: false,
            schema: { type: 'string', default: 'ManufacturerMSP' }
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['id', 'product', 'quantity', 'unit', 'recipient', 'minTemperature', 'maxTemperature'],
                properties: {
                  id: { type: 'string', example: 'SHIP-1003' },
                  product: { type: 'string', example: 'Polio Oral Vaccines' },
                  description: { type: 'string', example: 'Refrigerated vaccine batches' },
                  quantity: { type: 'number', example: 2500 },
                  unit: { type: 'string', example: 'doses' },
                  recipient: { type: 'string', example: 'RegionalHealthClinic' },
                  minTemperature: { type: 'number', example: 2.0 },
                  maxTemperature: { type: 'number', example: 8.0 }
                }
              }
            }
          }
        },
        responses: {
          '201': { description: 'Shipment created on ledger' }
        }
      }
    },
    '/api/shipments/{id}': {
      get: {
        tags: ['Shipments'],
        summary: 'Get shipment by ID',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          '200': { description: 'Shipment details' },
          '404': { description: 'Shipment not found' }
        }
      }
    },
    '/api/shipments/{id}/accept': {
      put: {
        tags: ['Shipments'],
        summary: 'Accept custody and dispatch shipment (TransportMSP only)',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'X-MSP-ID', in: 'header', required: false, schema: { type: 'string', default: 'TransportMSP' } }
        ],
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  carrier: { type: 'string', example: 'SwiftLogistics Express' }
                }
              }
            }
          }
        },
        responses: {
          '200': { description: 'Custody accepted' }
        }
      }
    },
    '/api/shipments/{id}/telemetry': {
      post: {
        tags: ['Telemetry'],
        summary: 'Submit IoT environmental telemetry (Smart contract threshold check)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['temperature', 'location'],
                properties: {
                  temperature: { type: 'number', example: 5.2 },
                  humidity: { type: 'number', example: 48.5 },
                  location: { type: 'string', example: 'Highway Depot Checkpoint 3' }
                }
              }
            }
          }
        },
        responses: {
          '201': { description: 'Telemetry recorded & contract evaluated' }
        }
      },
      get: {
        tags: ['Telemetry'],
        summary: 'Get all telemetry logs for a shipment',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          '200': { description: 'Telemetry log list' }
        }
      }
    },
    '/api/shipments/{id}/receive': {
      put: {
        tags: ['Shipments'],
        summary: 'Confirm delivery receipt (RetailerMSP only)',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          { name: 'X-MSP-ID', in: 'header', required: false, schema: { type: 'string', default: 'RetailerMSP' } }
        ],
        responses: {
          '200': { description: 'Delivery confirmed' }
        }
      }
    },
    '/api/shipments/{id}/history': {
      get: {
        tags: ['Shipments'],
        summary: 'Query immutable cryptographic transaction history',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          '200': { description: 'Audit trail history records' }
        }
      }
    },
    '/health': {
      get: {
        tags: ['Health'],
        summary: 'API service health',
        responses: { '200': { description: 'Service operational' } }
      }
    },
    '/health/blockchain': {
      get: {
        tags: ['Health'],
        summary: 'Fabric consortium network status',
        responses: { '200': { description: 'Consortium active' } }
      }
    }
  }
};
