#!/bin/bash
# ColdTrust Hyperledger Fabric Network Management Script

MODE=$1
CHANNEL_NAME="coldchain-channel"
CC_NAME="coldchain"

function printHelp() {
  echo "Usage: ./network.sh [up|down|restart|generate|createChannel|deployCC]"
  echo "  up             - Bring up Fabric consortium containers (Orderer + 4 Peers + 4 CouchDBs)"
  echo "  down           - Stop and remove all network containers and volumes"
  echo "  restart        - Restart the network"
  echo "  generate       - Generate crypto material and channel genesis block"
  echo "  createChannel  - Create channel 'coldchain-channel' and join all 4 MSP peers"
  echo "  deployCC       - Package, install, approve, and commit coldchain Go chaincode"
}

if [ "$MODE" == "up" ]; then
  echo "Starting ColdTrust Fabric Consortium..."
  docker compose -f docker-compose.yaml up -d
  echo "Consortium active on channel: $CHANNEL_NAME"
elif [ "$MODE" == "down" ]; then
  echo "Stopping ColdTrust Fabric Consortium..."
  docker compose -f docker-compose.yaml down -v --remove-orphans
elif [ "$MODE" == "restart" ]; then
  docker compose -f docker-compose.yaml restart
else
  printHelp
fi
