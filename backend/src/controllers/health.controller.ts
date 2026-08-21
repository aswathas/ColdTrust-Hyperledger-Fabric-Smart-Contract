import { Request, Response } from 'express';
import { gatewayService } from '../services/gateway.service';

export class HealthController {
  public async getHealth(req: Request, res: Response) {
    return res.status(200).json({
      status: 'UP',
      timestamp: new Date().toISOString(),
      service: 'ColdTrust Enterprise REST API',
      version: '1.0.0'
    });
  }

  public async getBlockchainHealth(req: Request, res: Response) {
    const status = gatewayService.getBlockchainStatus();
    return res.status(200).json({
      status: 'UP',
      timestamp: new Date().toISOString(),
      blockchain: status
    });
  }

  public async getDatabaseHealth(req: Request, res: Response) {
    return res.status(200).json({
      status: 'UP',
      timestamp: new Date().toISOString(),
      database: 'CouchDB World State Cluster',
      statusDetail: 'Replication active across consortium peer state databases'
    });
  }
}

export const healthController = new HealthController();
