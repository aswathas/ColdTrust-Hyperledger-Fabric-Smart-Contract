import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '4000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  channelName: process.env.CHANNEL_NAME || 'coldchain-channel',
  chaincodeName: process.env.CHAINCODE_NAME || 'coldchain',
  defaultMspId: (process.env.DEFAULT_MSP_ID || 'ManufacturerMSP') as any,
  rateLimitWindowMs: 15 * 60 * 1000, // 15 minutes
  rateLimitMax: 1000, // max requests per window
  peerEndpoints: {
    ManufacturerMSP: process.env.PEER_MANUFACTURER || 'localhost:7051',
    TransportMSP: process.env.PEER_TRANSPORT || 'localhost:8051',
    RetailerMSP: process.env.PEER_RETAILER || 'localhost:9051',
    RegulatorMSP: process.env.PEER_REGULATOR || 'localhost:10051',
  }
};
