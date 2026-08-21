# AGENTS.md

## What this repo is
Academic project for the subject **Smart Contract and its Application Development** (2026-27):
- Student: **Ramkumar Akula**, Roll No: **RA2311050010086**
- Project: **ColdTrust** — permissioned Hyperledger Fabric cold-chain traceability + smart-contract enforcement platform.
- `abstract.txt` is the source of truth for scope, architecture, and terminology.

## Deliverables Completed
1. **Go Chaincode** (`chaincode/`): Fabric 2.5.x smart contract with autonomous temperature violation enforcement ($T > \text{maxTemp} \implies \text{COMPROMISED}$).
2. **Consortium Network Setup** (`network/`): 4 Orgs (ManufacturerMSP, TransportMSP, RetailerMSP, RegulatorMSP), Raft ordering, CouchDB world state, `coldchain-channel`.
3. **Backend REST API** (`backend/`): Node.js + TypeScript + Express + Zod + Winston + Swagger + Fabric Gateway adapter.
4. **Frontend Operations Dashboard** (`frontend/`): React 18 + Vite + TailwindCSS + Recharts with Role Switcher, Telemetry Curve, and Audit Trail Explorer.
5. **Formal Academic Report** (`ColdTrust_Smart_Contract_Project_Report_Ramkumar_Akula.docx` & `REPORT.md`): Structured ~25-page Word document with student metadata, diagrams, code listings, and verification logs.

## Hard constraints (Strictly Complied)
- ColdTrust is a **permissioned enterprise Hyperledger Fabric consortium**. Never describe it as public blockchain, Ethereum, or introduce cryptocurrency, tokens, NFTs, wallets, MetaMask, or gas.
- Describe temperature input as **IoT telemetry submitted through the app / REST interface** — never claim data comes directly from physical hardware unless explicitly demonstrated.
- Do not invent performance benchmarks, throughput/latency numbers, security certifications, or deployment results.

## Real Commands to Run & Test

### 1. Chaincode Unit Tests
```bash
cd chaincode
go test -v ./...
```

### 2. Backend REST API (Dev & Tests)
```bash
cd backend
npm install
npm test          # Run automated 11-test Jest integration suite
npm run dev       # Start API on http://localhost:4000 (Swagger: http://localhost:4000/api-docs)
```

### 3. Frontend Operations Console
```bash
cd frontend
npm install
npm run build     # Verify production build
npm run dev       # Start dashboard on http://localhost:3000
```

### 4. Re-generate Academic Word Report & Diagrams
```bash
python3 scripts/generate_diagrams.py
python3 scripts/generate_docx_report.py
```
