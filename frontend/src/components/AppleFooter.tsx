import React from 'react';
import { Github, FileText, ExternalLink, GraduationCap, ShieldCheck } from 'lucide-react';

export const AppleFooter: React.FC = () => {
  return (
    <footer className="bg-[#161617] text-[#86868b] border-t border-white/[0.08] text-[12px] pt-14 pb-12 px-4 sm:px-6">
      <div className="max-w-[1068px] mx-auto">
        
        {/* Compliance Notice Box */}
        <div className="pb-8 mb-10 border-b border-white/[0.08] text-[11px] leading-[1.5] text-[#6e6e73] space-y-2">
          <p>
            * ColdTrust is a permissioned enterprise Hyperledger Fabric consortium platform developed strictly for the academic course <strong>Smart Contract and its Application Development (2026–27)</strong>. No public blockchain, Ethereum, cryptocurrency, tokens, NFTs, wallets, MetaMask, or gas mechanisms are utilized.
          </p>
          <p>
            * All temperature telemetry is submitted through the application / REST gateway interface representing simulated IoT sensor readings. All test results reflect verified automated test executions.
          </p>
        </div>

        {/* 5-Column Apple Dense Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Col 1 */}
          <div>
            <h4 className="text-[12px] font-semibold text-[#f5f5f7] tracking-tight mb-3">Platform Architecture</h4>
            <ul className="space-y-2.5 text-[12px]">
              <li>Hyperledger Fabric 2.5.x</li>
              <li>coldchain-channel</li>
              <li>Raft Consensus (CFT)</li>
              <li>CouchDB State Database</li>
              <li>Fabric Gateway SDK</li>
            </ul>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-[12px] font-semibold text-[#f5f5f7] tracking-tight mb-3">Smart Contract (Go)</h4>
            <ul className="space-y-2.5 text-[12px]">
              <li>CreateShipment()</li>
              <li>AcceptShipment()</li>
              <li>RecordTelemetry()</li>
              <li>ReceiveShipment()</li>
              <li>GetShipmentHistory()</li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-[12px] font-semibold text-[#f5f5f7] tracking-tight mb-3">Consortium MSPs</h4>
            <ul className="space-y-2.5 text-[12px]">
              <li>ManufacturerMSP</li>
              <li>TransportMSP</li>
              <li>RetailerMSP</li>
              <li>RegulatorMSP</li>
              <li>OrdererMSP (Raft)</li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="text-[12px] font-semibold text-[#f5f5f7] tracking-tight mb-3">REST Gateway API</h4>
            <ul className="space-y-2.5 text-[12px]">
              <li><a href="http://localhost:4000/api-docs" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center space-x-1"><span>Swagger Docs</span> <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="http://localhost:4000/health" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Health Probes</a></li>
              <li>Zod Schema Validation</li>
              <li>Winston Logging</li>
              <li>Helmet Security</li>
            </ul>
          </div>

          {/* Col 5 */}
          <div>
            <h4 className="text-[12px] font-semibold text-[#f5f5f7] tracking-tight mb-3">Student & Project</h4>
            <ul className="space-y-2.5 text-[12px]">
              <li className="text-white font-medium">Ramkumar Akula</li>
              <li className="font-mono text-cyan-400">RA2311050010086</li>
              <li>Smart Contract Course</li>
              <li>Academic Year 2026-27</li>
              <li><a href="https://github.com/aswathas/ColdTrust-Hyperledger-Fabric-Smart-Contract" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center space-x-1 text-[#2997ff]"><span>GitHub Repo</span> <ExternalLink className="w-3 h-3" /></a></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright & attribution */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#6e6e73] gap-3">
          <div>
            Copyright © 2026 <strong>Ramkumar Akula</strong> (RA2311050010086). ColdTrust Platform.
          </div>
          <div className="flex items-center space-x-4">
            <span>Course: Smart Contract and its Application Development</span>
            <span>•</span>
            <span className="text-[#a1a1a6]">Word Report: 25-Page Formal Docx</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
