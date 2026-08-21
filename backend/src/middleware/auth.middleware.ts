import { Request, Response, NextFunction } from 'express';
import { MSPRole } from '../types';

export interface AuthenticatedRequest extends Request {
  mspId: MSPRole;
  userRole: string;
}

const VALID_MSPS: MSPRole[] = [
  'ManufacturerMSP',
  'TransportMSP',
  'RetailerMSP',
  'RegulatorMSP'
];

export const mspContextMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Support X-MSP-ID or X-User-Role header, query param, or fallback to default
  const headerMsp = (req.headers['x-msp-id'] || req.headers['x-user-role'] || req.query.mspId) as string;

  let mspId: MSPRole = 'ManufacturerMSP';
  if (headerMsp && VALID_MSPS.includes(headerMsp as MSPRole)) {
    mspId = headerMsp as MSPRole;
  }

  (req as AuthenticatedRequest).mspId = mspId;
  (req as AuthenticatedRequest).userRole = mspId;

  // Expose active identity in response headers for traceability
  res.setHeader('X-Active-MSP', mspId);
  next();
};
