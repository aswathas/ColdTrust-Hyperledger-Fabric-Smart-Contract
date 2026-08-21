# ColdTrust: Enterprise Hyperledger Fabric Cold-Chain Traceability & Smart Contract Enforcement Platform

[![Hyperledger Fabric](https://img.shields.io/badge/Hyperledger%20Fabric-v2.5%20LTS-2F3134?logo=hyperledger&logoColor=white)](https://hyperledger-fabric.readthedocs.io/)
[![Go Chaincode](https://img.shields.io/badge/Go%20Chaincode-v1.24-00ADD8?logo=go&logoColor=white)](https://golang.org)
[![TypeScript Gateway](https://img.shields.io/badge/TypeScript%20REST%20API-v5.4-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React 18 Dashboard](https://img.shields.io/badge/React%2018-Apple%20Design%20System-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Consensus](https://img.shields.io/badge/Consensus-Raft%20(CFT)-0284C7)](https://raft.github.io/)
[![CouchDB](https://img.shields.io/badge/World%20State-CouchDB-E42528?logo=apachecouchdb&logoColor=white)](https://couchdb.apache.org/)
[![Tests](https://img.shields.io/badge/Integration%20Tests-11%2F11%20Passed-10B981)](#-automated-verification-test-logs)

---

## 🎓 Academic Submission Metadata

| Field | Details |
| :--- | :--- |
| **Student Name** | **Ramkumar Akula** |
| **Register / Roll Number** | **RA2311050010086** |
| **Course / Subject** | **Smart Contract and its Application Development** |
| **Academic Year** | **2026 – 2027** |
| **Project Title** | **ColdTrust: A Permissioned Blockchain-Based Enterprise Cold Chain Traceability and Smart Contract Enforcement Platform** |
| **Formal Word Report** | [`ColdTrust_Smart_Contract_Project_Report_Ramkumar_Akula.docx`](./ColdTrust_Smart_Contract_Project_Report_Ramkumar_Akula.docx) *(~25-Page Formal Document)* |
| **Comprehensive Report** | [`REPORT.md`](./REPORT.md) |
| **GitHub Repository** | [https://github.com/aswathas/ColdTrust-Hyperledger-Fabric-Smart-Contract](https://github.com/aswathas/ColdTrust-Hyperledger-Fabric-Smart-Contract) |

---

## 📌 Executive Summary

**ColdTrust** is a permissioned blockchain platform engineered on **Hyperledger Fabric 2.5.x** that provides tamper-evident supply-chain traceability, multi-organization custody management, simulated IoT environmental telemetry ingestion, and **autonomous smart-contract temperature-compliance enforcement**.

Sensitive medical products—such as mRNA vaccines, insulin glargine, and monoclonal antibodies—require strict storage envelopes (e.g., $2.0^\circ\text{C}$ to $4.0^\circ\text{C}$). ColdTrust eliminates fragmented organizational data silos by federating stakeholders across four permissioned consortium organizations on the channel `coldchain-channel`:
1. **`ManufacturerMSP`**: Mints cold-chain batches, assigns lot metadata, and configures thermal boundaries.
2. **`TransportMSP`**: Accepts custody and logs environmental IoT telemetry during transit.
3. **`RetailerMSP`**: Confirms delivery receipt and verifies tamper-evident product integrity.
4. **`RegulatorMSP`**: Conducts independent compliance audits across immutable ledger records.

Whenever ingested sensor telemetry violates the thermal envelope (e.g., an excursion of $5.2^\circ\text{C} > 4.0^\circ\text{C}$), the smart contract **autonomously flips the shipment state from `IN_TRANSIT` to `COMPROMISED`** on the distributed ledger, permanently logging the violation without human interference.

---

## 🛡️ Hard Constraints & Architecture Demarcation

In strict compliance with syllabus requirements:
1. **Permissioned Enterprise Architecture Only**: ColdTrust is built exclusively on Hyperledger Fabric 2.5.x. It does **NOT** use public blockchains, Ethereum, cryptocurrency, tokens, NFTs, MetaMask, wallets, or gas transaction fees.
2. **Telemetry Ingestion Fidelity**: Sensor data is accurately modeled as **IoT telemetry submitted through the application / REST gateway interface**.
3. **Reproducible Test Metrics**: All verification logs reflect automated unit and integration test executions.

---

## 🏛️ System Architecture

```
+-----------------------------------------------------------------------------------+
|              Presentation Tier: Apple-Inspired Operations Console                 |
|  - SF Pro Typography           - Canvas Hero Video Animation Engine               |
|  - Role Switcher (4 MSPs)      - Recharts Thermal Telemetry Curve                 |
|  - Bento Grid Simulator        - Cryptographic Audit Trail Explorer               |
+-----------------------------------------------------------------------------------+
                                         │ (HTTP / JSON)
                                         ▼
+-----------------------------------------------------------------------------------+
|               API Gateway Tier: Node.js + TypeScript + Express                    |
|  - Layered Routes/Controllers  - Zod Request Schema Validation                    |
|  - Winston Structured Logger   - Swagger / OpenAPI 3.0 Interactive Docs           |
|  - Role Context Middleware     - Helmet Security & Rate Limiting                  |
+-----------------------------------------------------------------------------------+
                                         │ (gRPC / @hyperledger/fabric-gateway)
                                         ▼
+-----------------------------------------------------------------------------------+
|              Hyperledger Fabric 2.5.x Consortium (coldchain-channel)              |
|  - Raft Ordering Service (orderer.coldtrust.com:7050)                             |
|  - 4 Peer Nodes (Manufacturer, Transport, Retailer, Regulator)                   |
|  - CouchDB State Databases Cluster                                                |
+-----------------------------------------------------------------------------------+
                                         │
                                         ▼
+-----------------------------------------------------------------------------------+
|                      Go Smart Contract Chaincode (coldchain)                      |
|  - CreateShipment()            - AcceptShipment()       - RecordTelemetry()       |
|  - ReceiveShipment()           - GetShipment()          - GetShipmentHistory()    |
|  - Autonomous Threshold Rule:  If T > maxTemp => Status := COMPROMISED            |
+-----------------------------------------------------------------------------------+
```

---

## 🔄 Smart Contract State Transition Lifecycle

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

## 🧪 Experimental Scenarios

### Scenario A: Verified Compliant Cold-Chain Voyage
1. **Manufacturer** mints batch `SHIP-1001` (Thermal Envelope: $2.0^\circ\text{C}$ to $4.0^\circ\text{C}$, Product: `COVID-19 Vaccine Vials`).
2. **TransportMSP** accepts custody $\implies$ Status advances to `IN_TRANSIT`.
3. **IoT Sensor Feeder** submits normal reading: $3.1^\circ\text{C}$ (Within envelope $[2.0^\circ\text{C}-4.0^\circ\text{C}]$). Status remains `IN_TRANSIT`.
4. **RetailerMSP** confirms delivery at hospital destination $\implies$ Status: `DELIVERED`, Compliance: $100\%$.

### Scenario B: Thermal Excursion & Autonomous Breach
1. **Manufacturer** mints batch `SHIP-BREACH-002` (Max Temperature: $4.0^\circ\text{C}$).
2. **TransportMSP** dispatches fleet $\implies$ Status: `IN_TRANSIT`.
3. **IoT Sensor Feeder** ingests reading 1: $3.0^\circ\text{C}$ (Compliant).
4. **IoT Sensor Feeder** ingests reading 2: $5.2^\circ\text{C}$ (Compressor failure).
5. **Smart Contract Action**: $5.20^\circ\text{C} > 4.00^\circ\text{C}$ triggers autonomous state mutation to **`COMPROMISED`**.
6. **Result**: Asset is locked against normal delivery; violation note and transaction block hash are permanently committed to the ledger.

---

## ⚡ REST API Endpoints

Interactive Swagger Documentation is hosted at: `http://localhost:4000/api-docs`

| Method | Endpoint | Authorized MSP | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/shipments` | Any Consortium MSP | Query all shipments on ledger |
| `POST` | `/api/shipments` | `ManufacturerMSP` | Mint new cold-chain batch |
| `GET` | `/api/shipments/:id` | Any Consortium MSP | Fetch shipment state by asset ID |
| `PUT` | `/api/shipments/:id/accept` | `TransportMSP` | Accept custody and advance to `IN_TRANSIT` |
| `POST` | `/api/shipments/:id/telemetry` | `TransportMSP` | Ingest sensor reading and evaluate breach |
| `GET` | `/api/shipments/:id/telemetry` | Any Consortium MSP | Query telemetry history for shipment |
| `PUT` | `/api/shipments/:id/receive` | `RetailerMSP` | Confirm delivery receipt at destination |
| `GET` | `/api/shipments/:id/history` | Any Consortium MSP | Query cryptographic `GetHistoryForKey` audit trail |
| `GET` | `/health` | Public | Inspect API service status |
| `GET` | `/health/blockchain` | Public | Inspect consortium channel & orderer health |

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js `v20+` & npm
- Go `v1.20+`
- Python `3.10+` (for report generation)

### 1. Clone Repository
```bash
git clone https://github.com/aswathas/ColdTrust-Hyperledger-Fabric-Smart-Contract.git
cd ColdTrust-Hyperledger-Fabric-Smart-Contract
```

### 2. Run Go Chaincode Unit Tests
```bash
cd chaincode
go test -v ./...
```

### 3. Start Backend REST API Gateway
```bash
cd ../backend
npm install
npm test          # Run 11-test automated integration suite
npm run dev       # Starts server on http://localhost:4000
```

### 4. Start Apple Operations Console
```bash
cd ../frontend
npm install
npm run dev       # Starts dashboard on http://localhost:3000
```

### 5. Re-Generate Academic Word Report
```bash
cd ..
python3 scripts/generate_diagrams.py
python3 scripts/generate_docx_report.py
```

---

## 📊 Automated Verification Test Logs

### Chaincode Unit Tests (`chaincode/`)
```
=== RUN   TestSmartContractDataStructures
--- PASS: TestSmartContractDataStructures (0.00s)
=== RUN   TestTemperatureComplianceBusinessRules
=== RUN   TestTemperatureComplianceBusinessRules/Compliant_Temperature:_In_Range_[2.0°C_-_4.0°C]
=== RUN   TestTemperatureComplianceBusinessRules/High_Temperature_Excursion:_5.2°C_>_4.0°C_=>_Transitions_to_COMPROMISED
=== RUN   TestTemperatureComplianceBusinessRules/Sub-zero_/_Under_Minimum_Excursion:_0.8°C_<_2.0°C_=>_Transitions_to_COMPROMISED
=== RUN   TestTemperatureComplianceBusinessRules/Lifecycle_Progression:_CREATED_->_IN_TRANSIT_->_DELIVERED
--- PASS: TestTemperatureComplianceBusinessRules (0.00s)
PASS
ok      coldtrust/chaincode     0.083s
```

### Backend Integration Tests (`backend/`)
```
PASS tests/shipment.test.ts
  ColdTrust REST API & Smart Contract Verification Suite
    Health Probes
      ✓ should return health status UP (202 ms)
      ✓ should return blockchain consortium health (24 ms)
    Shipment Management & Lifecycle Endpoints
      ✓ should fetch all shipments on the ledger (20 ms)
      ✓ should fetch a specific shipment by ID (16 ms)
      ✓ should enforce MSP access control: only ManufacturerMSP can create shipments (258 ms)
      ✓ should successfully create a new shipment as ManufacturerMSP (16 ms)
      ✓ should allow TransportMSP to accept custody and transition to IN_TRANSIT (33 ms)
      ✓ should record compliant IoT telemetry without triggering breach (30 ms)
      ✓ should autonomously trigger smart-contract breach when temperature exceeds max threshold (5.2°C > 4.0°C) (18 ms)
      ✓ should fetch complete telemetry history for a shipment (11 ms)
      ✓ should fetch cryptographic blockchain transaction audit trail (16 ms)

Test Suites: 1 passed, 1 total
Tests:       11 passed, 11 total
```

---

## 📂 Repository Directory Structure

```
.
├── ColdTrust_Smart_Contract_Project_Report_Ramkumar_Akula.docx  # ~25-page formal Word report
├── REPORT.md                                                  # Comprehensive markdown report
├── README.md                                                  # GitHub project documentation
├── DESIGN.md                                                  # Apple Design System tokens & guidelines
├── abstract.txt                                               # Subject syllabus & project charter
├── AGENTS.md                                                  # Execution rules and commands
├── chaincode/                                                 # Go Hyperledger Fabric Chaincode
│   ├── go.mod & go.sum
│   ├── models.go                                              # Shipment, Telemetry, History structs
│   ├── smartcontract.go                                       # Access control & autonomous breach engine
│   ├── smartcontract_test.go                                  # Go unit test suite
│   └── main.go
├── network/                                                   # Fabric Consortium Topology
│   ├── crypto-config.yaml                                     # Crypto generation for 4 MSPs
│   ├── configtx.yaml                                          # Channel & Raft orderer profile
│   ├── docker-compose.yaml                                    # Orderer, 4 Peers, 4 CouchDBs
│   ├── network.sh                                             # Network orchestration script
│   └── connection-profiles/                                   # 4 MSP connection profiles
├── backend/                                                   # Express + TypeScript REST API
│   ├── package.json & tsconfig.json
│   ├── src/
│   │   ├── app.ts & server.ts
│   │   ├── controllers/                                       # Shipment, Telemetry, Health
│   │   ├── services/                                          # Gateway, Shipment, Telemetry
│   │   ├── middleware/                                        # Auth/Role, Winston logger, Error
│   │   ├── schemas/                                           # Zod validation schemas
│   │   ├── types/                                             # TypeScript interfaces
│   │   └── docs/                                              # OpenAPI / Swagger specification
│   └── tests/                                                 # Jest integration test suite
├── frontend/                                                  # React 18 + Vite Apple Console
│   ├── package.json & vite.config.ts
│   ├── src/
│   │   ├── App.tsx & main.tsx
│   │   ├── components/
│   │   │   ├── AppleGlobalNav.tsx                             # 44px slim black bar with student info
│   │   │   ├── AppleSubNav.tsx                                # 52px frosted glass bar with role switcher
│   │   │   ├── AppleHeroVideo.tsx                             # Dynamic Canvas particle video engine
│   │   │   ├── AppleBentoGrid.tsx                             # Interactive threshold slider & bento
│   │   │   ├── AppleArchitectureSection.tsx                   # 4-Org consortium layout
│   │   │   ├── AppleDocsSection.tsx                           # In-app interactive documentation
│   │   │   ├── AppleFooter.tsx                                # 5-column Apple dense link footer
│   │   │   ├── KpiCards.tsx & ShipmentTable.tsx
│   │   │   ├── ShipmentDetailsModal.tsx                       # Recharts curve & cryptographic history
│   │   │   └── Modals (Create, Accept, Telemetry, Receive)
│   │   └── services/api.ts
├── docs/images/                                               # Generated architectural diagrams
└── scripts/
    ├── generate_docx_report.py                                # Python-Docx 25-page report generator
    └── generate_diagrams.py                                   # Matplotlib diagram generator
```

---

## 📜 License & Academic Declaration

This project was developed by **Ramkumar Akula** (Roll No: **RA2311050010086**) for the academic course **Smart Contract and its Application Development** (Academic Year 2026–2027). All rights reserved.
