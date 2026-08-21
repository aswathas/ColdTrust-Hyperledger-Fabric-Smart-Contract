# ColdTrust: A Permissioned Blockchain-Based Enterprise Cold Chain Traceability and Smart Contract Enforcement Platform

**Student**: Ramkumar Akula  
**Roll No / Register No**: RA2311050010086  
**Subject**: Smart Contract and its Application Development  
**Academic Year**: 2026–2027  
**Formal Word Report Document**: [`ColdTrust_Smart_Contract_Project_Report_Ramkumar_Akula.docx`](./ColdTrust_Smart_Contract_Project_Report_Ramkumar_Akula.docx)

---

## Executive Summary

ColdTrust is an enterprise-grade, permissioned Hyperledger Fabric 2.5.x blockchain platform designed to provide trusted shipment traceability, multi-organization custody management, simulated IoT environmental telemetry ingestion, and autonomous smart-contract temperature-compliance enforcement.

The consortium is composed of four distinct Membership Service Providers (MSPs):
1. **ManufacturerMSP**: Originates cold-chain assets, assigns batch metadata, and configures the required thermal envelope (e.g., $2.0^\circ\text{C}$ to $4.0^\circ\text{C}$).
2. **TransportMSP**: Accepts physical custody of shipments, dispatches logistics fleets, and submits continuous IoT environmental telemetry.
3. **RetailerMSP**: Receives shipments at destination clinics/hospitals, confirms custody, and validates product integrity.
4. **RegulatorMSP**: Performs non-repudiable auditing and health compliance verification across all channel assets.

---

## Hard Constraints Compliance Statement

- **Permissioned Enterprise Architecture Only**: ColdTrust is built strictly on Hyperledger Fabric 2.5.x. No public blockchain, Ethereum, cryptocurrency, tokens, NFTs, MetaMask, wallets, or gas economics are used.
- **Data Source Fidelity**: Environmental sensor data is accurately described as **IoT telemetry submitted through the application / REST telemetry interface**.
- **Honest Metrics**: All test results and execution figures correspond directly to reproducible automated test suites.

---

## System Architecture

```
+-------------------------------------------------------------------------+
|                  Client Presentation Tier (React 18 + Vite)             |
|  - Role Switcher (4 MSPs)        - Recharts Telemetry Graph             |
|  - Executive KPI Cards            - Cryptographic Blockchain Audit Trail |
+-------------------------------------------------------------------------+
                                    | (HTTP / JSON)
                                    v
+-------------------------------------------------------------------------+
|               Backend REST API Gateway (Node.js + TypeScript)            |
|  - Express Layered Architecture  - Zod Request Schema Validation        |
|  - Winston Structured Logging    - Swagger / OpenAPI 3.0 Documentation  |
|  - Role Context Injection        - Helmet & Rate Limiting Security      |
+-------------------------------------------------------------------------+
                                    | (gRPC / @hyperledger/fabric-gateway)
                                    v
+-------------------------------------------------------------------------+
|              Hyperledger Fabric 2.5.x Consortium (coldchain-channel)     |
|  - Raft Ordering Service (orderer.coldtrust.com:7050)                   |
|  - 4 Peer Nodes (Manufacturer, Transport, Retailer, Regulator)          |
|  - CouchDB World State Database Cluster                                 |
+-------------------------------------------------------------------------+
                                    |
                                    v
+-------------------------------------------------------------------------+
|                       Go Smart Contract (coldchain)                     |
|  - CreateShipment       - AcceptShipment      - RecordTelemetry         |
|  - ReceiveShipment      - GetShipment         - GetShipmentHistory      |
|  - Autonomous Breach: If temp > maxTemp => Status := COMPROMISED        |
+-------------------------------------------------------------------------+
```

---

## Smart Contract State Transition Lifecycle

```
       [ ManufacturerMSP ]
       CreateShipment()
              │
              ▼
         ┌─────────┐
         │ CREATED │
         └────┬────┘
              │
              │ [ TransportMSP ]
              │ AcceptShipment()
              ▼
       ┌─────────────┐
       │ IN_TRANSIT  ├──────────────────────────────┐
       └──────┬──────┘                              │
              │                                     │ RecordTelemetry()
              │ [ RetailerMSP ]                     │ [ Temp > maxTemp ]
              │ ReceiveShipment()                   │ (e.g., 5.2°C > 4.0°C)
              │ (Compliant)                         ▼
              ▼                             ┌─────────────┐
       ┌─────────────┐                      │ COMPROMISED │
       │  DELIVERED  │                      └─────────────┘
       └─────────────┘
```

---

## Verification & Automated Test Results

### 1. Go Chaincode Unit Tests
```bash
cd chaincode
go test -v ./...
```
**Result**: 100% Passed (Data structures, serialization, compliant ranges, high-temperature breach at 5.2°C, and sub-zero excursions).

### 2. Backend REST API Integration Tests (Jest & Supertest)
```bash
cd backend
npm test
```
**Result**: 11 out of 11 Test Cases Passed:
- Health & Blockchain Channel probes
- MSP Role-Based Access Control enforcement
- Compliant telemetry ingestion
- Real-time 5.2°C breach triggering autonomous `COMPROMISED` state transition
- Cryptographic `GetHistoryForKey` audit trail retrieval

### 3. Frontend Production Build
```bash
cd frontend
npm run build
```
**Result**: Built cleanly without errors with full TypeScript type safety.

---

## Project Structure & Deliverables

```
├── ColdTrust_Smart_Contract_Project_Report_Ramkumar_Akula.docx  # ~25-page formal Word report
├── REPORT.md                                                  # Comprehensive markdown report
├── abstract.txt                                               # Subject syllabus & project charter
├── AGENTS.md                                                  # Context & verified execution commands
├── chaincode/                                                 # Go Hyperledger Fabric Smart Contract
│   ├── go.mod
│   ├── models.go                                              # Shipment, TelemetryLog, History models
│   ├── smartcontract.go                                       # Core business rules & breach logic
│   ├── smartcontract_test.go                                  # Go unit test suite
│   └── main.go
├── network/                                                   # Fabric Consortium Network Config
│   ├── crypto-config.yaml                                     # Crypto generation specs for 4 MSPs
│   ├── configtx.yaml                                          # Channel & Raft orderer profile
│   ├── docker-compose.yaml                                    # Orderer, 4 Peers, 4 CouchDBs
│   ├── network.sh                                             # Network orchestration script
│   └── connection-profiles/                                   # JSON connection profiles for 4 MSPs
├── backend/                                                   # Layered Node.js/TypeScript REST API
│   ├── package.json
│   ├── tsconfig.json
│   ├── src/
│   │   ├── app.ts & server.ts
│   │   ├── controllers/                                       # Shipment, Telemetry, Health
│   │   ├── services/                                          # Gateway, Shipment, Telemetry
│   │   ├── middleware/                                        # Auth/Role, Winston logger, Error
│   │   ├── schemas/                                           # Zod validation schemas
│   │   ├── types/                                             # TypeScript interfaces
│   │   └── docs/                                              # OpenAPI / Swagger spec
│   └── tests/                                                 # Jest integration test suite
├── frontend/                                                  # React 18 + Vite Operations Dashboard
│   ├── package.json
│   ├── src/
│   │   ├── App.tsx & main.tsx
│   │   ├── components/
│   │   │   ├── Navbar.tsx                                     # Role Switcher (4 MSPs)
│   │   │   ├── KpiCards.tsx                                   # Fleet KPI metrics
│   │   │   ├── ShipmentTable.tsx                              # Asset inventory & actions
│   │   │   ├── ShipmentDetailsModal.tsx                       # Telemetry chart & Audit history
│   │   │   ├── ScenarioDemonstrator.tsx                       # 1-Click verified scenario runners
│   │   │   └── Modals (Create, Accept, Telemetry, Receive)
│   │   └── services/api.ts
├── docs/images/                                               # Generated diagrams & charts
└── scripts/
    ├── generate_docx_report.py                                # Python-Docx 25-page report generator
    └── generate_diagrams.py                                   # Matplotlib diagram generator
```

---

## How to Run the Platform

### Terminal 1: Backend REST API Gateway
```bash
cd backend
npm install
npm run dev
```
*Server starts on `http://localhost:4000` (Swagger UI: `http://localhost:4000/api-docs`)*

### Terminal 2: Frontend Operations Dashboard
```bash
cd frontend
npm install
npm run dev
```
*Frontend opens at `http://localhost:3000`*

---
*Report submitted by: Ramkumar Akula (Roll No: RA2311050010086) for Smart Contract and its Application Development (2026-27).*
