import { z } from 'zod';

export const createShipmentSchema = z.object({
  id: z.string().min(3, 'Shipment ID must be at least 3 characters'),
  product: z.string().min(2, 'Product name is required'),
  description: z.string().optional().default(''),
  quantity: z.number().positive('Quantity must be greater than zero'),
  unit: z.string().min(1, 'Unit is required (e.g. vials, doses, kg)'),
  recipient: z.string().min(2, 'Recipient facility/depot is required'),
  minTemperature: z.number({ required_error: 'minTemperature is required' }),
  maxTemperature: z.number({ required_error: 'maxTemperature is required' }),
}).refine(data => data.minTemperature <= data.maxTemperature, {
  message: 'minTemperature cannot exceed maxTemperature',
  path: ['minTemperature']
});

export const acceptShipmentSchema = z.object({
  carrier: z.string().optional().default('SwiftLogistics')
});

export const receiveShipmentSchema = z.object({
  notes: z.string().optional().default('')
});

export const createTelemetrySchema = z.object({
  telemetryId: z.string().optional(),
  temperature: z.number({ required_error: 'temperature reading is required' }),
  humidity: z.number().min(0).max(100, 'Humidity must be between 0 and 100%').default(45.0),
  location: z.string().min(2, 'Location is required'),
  timestamp: z.string().optional()
});
