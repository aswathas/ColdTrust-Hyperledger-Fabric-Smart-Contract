import React, { useState } from 'react';
import { BookOpen, ShieldCheck, Code2, Layers, Cpu, Server, CheckCircle2, AlertTriangle, FileText, Download, Terminal, Database } from 'lucide-react';

export const AppleDocsSection: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'overview' | 'consortium' | 'chaincode' | 'breach' | 'api' | 'academic'>('overview');

  return (
    <section id="documentation" className="py-20 px-4 sm:px-6 bg-[#000000] text-white border-t border-white/[0.08]">
      <div className="max-w-[1160px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-[760px] mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/[0.08] text-[#2997ff] text-[12px] font-medium mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Interactive Technical Documentation & Syllabus Specifications</span>
          </div>
          <h2 className="text-[34px] sm:text-[44px] font-semibold tracking-tight leading-[1.1] text-white">
            Architecture, Smart Contracts & API Reference
          </h2>
          <p className="text-[16px] text-[#86868b] leading-[1.47] mt-3">
            Comprehensive developer manual and academic verification specifications for the ColdTrust permissioned platform.
          </p>
        </div>

        {/* 2-Column Documentation Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Navigation Sidebar (4 cols) */}
          <div className="lg:col-span-4 apple-glass rounded-[22px] p-4 space-y-1.5 sticky top-[110px]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 px-3 py-2 block">
              Documentation Index
            </span>

            {[
              { id: 'overview', label: '1. Executive Architecture', icon: Layers },
              { id: 'consortium', label: '2. 4-Org Consortium & Raft', icon: Server },
              { id: 'chaincode', label: '3. Go Smart Contract (Chaincode)', icon: Code2 },
              { id: 'breach', label: '4. Autonomous Breach Logic', icon: AlertTriangle },
              { id: 'api', label: '5. Layered REST API Gateway', icon: Terminal },
              { id: 'academic', label: '6. Academic Verification & Student Info', icon: GraduationCapIcon },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSection(tab.id as any)}
                  className={`w-full flex items-center space-x-3 px-3.5 py-3 rounded-xl text-[13px] font-medium transition-all text-left ${
                    active
                      ? 'bg-[#0071e3] text-white shadow-md font-semibold'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}

            <div className="pt-4 mt-4 border-t border-white/[0.08] px-3">
              <a
                href="ColdTrust_Smart_Contract_Project_Report_Ramkumar_Akula.docx"
                download
                className="w-full py-2.5 px-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white text-[12px] font-medium flex items-center justify-center space-x-2 transition-all text-cyan-300"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Download Report (.docx)</span>
              </a>
            </div>
          </div>

          {/* Right Content Viewport (8 cols) */}
          <div className="lg:col-span-8 apple-glass rounded-[24px] p-6 sm:p-9 text-[14px] leading-[1.6] text-neutral-300 space-y-6">
            
            {/* 1. OVERVIEW */}
            {activeSection === 'overview' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="flex items-center space-x-2 text-[#2997ff] text-[13px] font-semibold">
                  <Layers className="w-4 h-4" />
                  <span>Section 1 • System Architecture</span>
                </div>
                <h3 className="text-[26px] font-semibold text-white tracking-tight">
                  Enterprise Cold-Chain Blockchain Architecture
                </h3>
                <p>
                  ColdTrust establishes an enterprise permissioned Hyperledger Fabric 2.5 consortium that tracks vaccine batches, insulin cartridges, and sensitive biologicals across multi-party logistics lifecycles.
                </p>

                <div className="p-4 rounded-xl bg-black/60 border border-white/[0.08] space-y-2">
                  <h4 className="text-white font-semibold text-[14px] flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Hard Architectural Constraints</span>
                  </h4>
                  <ul className="text-[13px] text-neutral-400 space-y-1 list-disc list-inside">
                    <li><strong className="text-white">Permissioned Only:</strong> Zero cryptocurrency, tokens, NFTs, MetaMask, or gas fees.</li>
                    <li><strong className="text-white">Data Fidelity:</strong> Modeled as IoT environmental telemetry submitted via the REST API gateway.</li>
                    <li><strong className="text-white">Deterministic Finality:</strong> Sub-second transaction commits via Raft consensus.</li>
                  </ul>
                </div>

                <div className="pt-2">
                  <h4 className="text-white font-semibold text-[15px] mb-2">5-Tier Enterprise Topology</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12px] font-mono">
                    <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800">
                      <span className="text-cyan-400 font-bold block">1. Presentation Tier</span>
                      React 18 + Vite + TailwindCSS Apple Design Dashboard
                    </div>
                    <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800">
                      <span className="text-blue-400 font-bold block">2. Gateway Tier</span>
                      Node.js + Express + TypeScript + Zod Validation
                    </div>
                    <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800">
                      <span className="text-amber-400 font-bold block">3. Fabric Adapter</span>
                      @hyperledger/fabric-gateway + gRPC Client
                    </div>
                    <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800">
                      <span className="text-emerald-400 font-bold block">4. Smart Contract Tier</span>
                      Go Chaincode (coldchain) with Threshold Engine
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. CONSORTIUM */}
            {activeSection === 'consortium' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="flex items-center space-x-2 text-amber-400 text-[13px] font-semibold">
                  <Server className="w-4 h-4" />
                  <span>Section 2 • Consortium Topology</span>
                </div>
                <h3 className="text-[26px] font-semibold text-white tracking-tight">
                  4-Organization Governance on <code className="text-cyan-400 font-mono text-[22px]">coldchain-channel</code>
                </h3>
                <p>
                  Each organization runs peer nodes with private CouchDB state stores and participates in transaction endorsement and ordering.
                </p>

                <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
                  <table className="w-full text-left text-[12px]">
                    <thead className="bg-black text-neutral-400 font-semibold uppercase text-[10px]">
                      <tr>
                        <th className="p-3">MSP Identity</th>
                        <th className="p-3">Domain</th>
                        <th className="p-3">Endpoint</th>
                        <th className="p-3">Authorized Methods</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] font-mono text-neutral-300">
                      <tr>
                        <td className="p-3 text-blue-400 font-bold">ManufacturerMSP</td>
                        <td className="p-3 text-neutral-400">manufacturer.coldtrust.com</td>
                        <td className="p-3">localhost:7051</td>
                        <td className="p-3 text-white">CreateShipment()</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-amber-400 font-bold">TransportMSP</td>
                        <td className="p-3 text-neutral-400">transport.coldtrust.com</td>
                        <td className="p-3">localhost:8051</td>
                        <td className="p-3 text-white">AcceptShipment(), RecordTelemetry()</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-emerald-400 font-bold">RetailerMSP</td>
                        <td className="p-3 text-neutral-400">retailer.coldtrust.com</td>
                        <td className="p-3">localhost:9051</td>
                        <td className="p-3 text-white">ReceiveShipment()</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-purple-400 font-bold">RegulatorMSP</td>
                        <td className="p-3 text-neutral-400">regulator.coldtrust.com</td>
                        <td className="p-3">localhost:10051</td>
                        <td className="p-3 text-white">GetHistoryForKey(), AuditAll()</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 3. CHAINCODE */}
            {activeSection === 'chaincode' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="flex items-center space-x-2 text-cyan-400 text-[13px] font-semibold">
                  <Code2 className="w-4 h-4" />
                  <span>Section 3 • Go Smart Contract</span>
                </div>
                <h3 className="text-[26px] font-semibold text-white tracking-tight">
                  Go Chaincode Implementation (<code className="text-cyan-400 font-mono text-[22px]">chaincode/</code>)
                </h3>
                <p>
                  Built with <code className="text-cyan-300">fabric-contract-api-go</code>, the contract enforces deterministic state validation:
                </p>

                <div className="p-4 rounded-xl bg-black font-mono text-[12px] text-cyan-200 overflow-x-auto border border-white/[0.08]">
                  <pre>{`type Shipment struct {
    ID             string         \`json:"id"\`
    Product        string         \`json:"product"\`
    Quantity       int            \`json:"quantity"\`
    Unit           string         \`json:"unit"\`
    CurrentOwner   string         \`json:"currentOwner"\`
    Status         ShipmentStatus \`json:"status"\` // CREATED | IN_TRANSIT | DELIVERED | COMPROMISED
    MinTemperature float64        \`json:"minTemperature"\`
    MaxTemperature float64        \`json:"maxTemperature"\`
    ViolationNote  string         \`json:"violationNote,omitempty"\`
}`}</pre>
                </div>
              </div>
            )}

            {/* 4. BREACH LOGIC */}
            {activeSection === 'breach' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="flex items-center space-x-2 text-rose-400 text-[13px] font-semibold">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Section 4 • Breach Enforcement</span>
                </div>
                <h3 className="text-[26px] font-semibold text-white tracking-tight">
                  Autonomous Temperature Breach Rule
                </h3>
                <p>
                  When IoT sensor telemetry is ingested, the smart contract evaluates whether the ambient reading falls outside the configured envelope:
                </p>

                <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-800 text-rose-300 space-y-2 text-[13px]">
                  <strong className="text-rose-200 block font-mono text-[14px]">
                    If Temperature &gt; MaxTemperature OR Temperature &lt; MinTemperature:
                  </strong>
                  <p>
                    1. <code className="text-white font-mono font-bold">isBreached := true</code><br />
                    2. <code className="text-white font-mono font-bold">shipment.Status = "COMPROMISED"</code><br />
                    3. <code className="text-white font-mono font-bold">shipment.ViolationNote = "5.20°C exceeds max threshold of 4.00°C"</code><br />
                    4. Ledger world state is updated and an immutable transaction block is committed.
                  </p>
                </div>
              </div>
            )}

            {/* 5. REST API */}
            {activeSection === 'api' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="flex items-center space-x-2 text-emerald-400 text-[13px] font-semibold">
                  <Terminal className="w-4 h-4" />
                  <span>Section 5 • REST API Reference</span>
                </div>
                <h3 className="text-[26px] font-semibold text-white tracking-tight">
                  REST Gateway Endpoints (<code className="text-cyan-400 font-mono text-[22px]">http://localhost:4000</code>)
                </h3>

                <div className="space-y-2 text-[12px] font-mono">
                  <div className="p-3 rounded-xl bg-black border border-white/[0.08] flex items-center justify-between">
                    <span className="text-cyan-400 font-bold">GET /api/shipments</span>
                    <span className="text-neutral-400">Query all assets on ledger</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black border border-white/[0.08] flex items-center justify-between">
                    <span className="text-blue-400 font-bold">POST /api/shipments</span>
                    <span className="text-neutral-400">Mint new cold-chain batch</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black border border-white/[0.08] flex items-center justify-between">
                    <span className="text-amber-400 font-bold">PUT /api/shipments/:id/accept</span>
                    <span className="text-neutral-400">Accept custody (TransportMSP)</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black border border-white/[0.08] flex items-center justify-between">
                    <span className="text-rose-400 font-bold">POST /api/shipments/:id/telemetry</span>
                    <span className="text-neutral-400">Submit IoT reading & check breach</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black border border-white/[0.08] flex items-center justify-between">
                    <span className="text-emerald-400 font-bold">PUT /api/shipments/:id/receive</span>
                    <span className="text-neutral-400">Confirm delivery (RetailerMSP)</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black border border-white/[0.08] flex items-center justify-between">
                    <span className="text-purple-400 font-bold">GET /api/shipments/:id/history</span>
                    <span className="text-neutral-400">Cryptographic audit trail</span>
                  </div>
                </div>
              </div>
            )}

            {/* 6. ACADEMIC */}
            {activeSection === 'academic' && (
              <div className="space-y-5 animate-fadeIn">
                <div className="flex items-center space-x-2 text-cyan-400 text-[13px] font-semibold">
                  <FileText className="w-4 h-4" />
                  <span>Section 6 • Student & Course Metadata</span>
                </div>
                <h3 className="text-[26px] font-semibold text-white tracking-tight">
                  Academic Project Verification
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                  <div className="p-4 rounded-xl bg-black border border-white/[0.08]">
                    <span className="text-neutral-500 uppercase tracking-wider block text-[11px] font-bold">Student Name</span>
                    <span className="text-[16px] font-bold text-white mt-1 block">Ramkumar Akula</span>
                  </div>
                  <div className="p-4 rounded-xl bg-black border border-white/[0.08]">
                    <span className="text-neutral-500 uppercase tracking-wider block text-[11px] font-bold">Register / Roll No</span>
                    <span className="text-[16px] font-mono font-bold text-cyan-400 mt-1 block">RA2311050010086</span>
                  </div>
                  <div className="p-4 rounded-xl bg-black border border-white/[0.08]">
                    <span className="text-neutral-500 uppercase tracking-wider block text-[11px] font-bold">Course Title</span>
                    <span className="text-[14px] font-semibold text-white mt-1 block">Smart Contract and its Application Development</span>
                  </div>
                  <div className="p-4 rounded-xl bg-black border border-white/[0.08]">
                    <span className="text-neutral-500 uppercase tracking-wider block text-[11px] font-bold">Academic Year</span>
                    <span className="text-[14px] font-semibold text-cyan-300 mt-1 block">2026 – 2027</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/80 text-[13px] text-cyan-200">
                  <strong>Formal Academic Word Report:</strong> ~25-page structured document with cover page, bonafide certificate, declaration, abstract, 8 chapters, code listings, and verification logs saved as <code className="text-white font-bold">ColdTrust_Smart_Contract_Project_Report_Ramkumar_Akula.docx</code>.
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};

const GraduationCapIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);
