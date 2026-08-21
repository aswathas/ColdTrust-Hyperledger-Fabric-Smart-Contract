import React, { useState, useEffect } from 'react';
import { MSPRole, Shipment } from './types';
import { shipmentApi, setActiveMsp } from './services/api';
import { AppleGlobalNav } from './components/AppleGlobalNav';
import { AppleSubNav } from './components/AppleSubNav';
import { AppleHeroVideo } from './components/AppleHeroVideo';
import { AppleBentoGrid } from './components/AppleBentoGrid';
import { AppleArchitectureSection } from './components/AppleArchitectureSection';
import { AppleDocsSection } from './components/AppleDocsSection';
import { AppleFooter } from './components/AppleFooter';
import { KpiCards } from './components/KpiCards';
import { ScenarioDemonstrator } from './components/ScenarioDemonstrator';
import { ShipmentTable } from './components/ShipmentTable';
import { ShipmentDetailsModal } from './components/ShipmentDetailsModal';
import { CreateShipmentModal } from './components/CreateShipmentModal';
import { AcceptShipmentModal } from './components/AcceptShipmentModal';
import { TelemetryModal } from './components/TelemetryModal';
import { ReceiveShipmentModal } from './components/ReceiveShipmentModal';
import { RefreshCw, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';

export const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<'showcase' | 'console' | 'docs'>('showcase');
  const [activeMsp, setActiveMspState] = useState<MSPRole>('ManufacturerMSP');
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Modal States
  const [selectedShipmentId, setSelectedShipmentId] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);
  const [acceptingShipment, setAcceptingShipment] = useState<Shipment | null>(null);
  const [telemetryShipment, setTelemetryShipment] = useState<Shipment | null>(null);
  const [receivingShipment, setReceivingShipment] = useState<Shipment | null>(null);

  const handleRoleChange = (newRole: MSPRole) => {
    setActiveMspState(newRole);
    setActiveMsp(newRole);
  };

  const fetchShipments = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await shipmentApi.getAll();
      setShipments(data);
    } catch (err: any) {
      console.error(err);
      setError('Could not connect to backend API gateway. Ensure backend is running on port 4000.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShipments();
  }, []);

  return (
    <div className="min-h-screen bg-black text-[#f5f5f7] flex flex-col font-sans selection:bg-[#0071e3] selection:text-white">
      
      {/* 1. Apple Global Slim Nav (44px) */}
      <AppleGlobalNav
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
      />

      {/* 2. Apple Frosted Glass Sub-Nav (52px) */}
      <AppleSubNav
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        activeMsp={activeMsp}
        onSelectMsp={handleRoleChange}
        onOpenCreateModal={() => setShowCreateModal(true)}
      />

      {/* Main View Area */}
      <main className="flex-1">
        
        {/* VIEW 1: Keynote & Showcase Mode */}
        {currentTab === 'showcase' && (
          <div>
            {/* Cinematic Hero Video Animation Section */}
            <AppleHeroVideo
              onOpenConsole={() => setCurrentTab('console')}
              onRunBreachScenario={() => setCurrentTab('console')}
            />

            {/* Apple Bento Grid Showcase */}
            <AppleBentoGrid />

            {/* Interactive Scenario Quick-Launch Strip */}
            <section className="py-16 px-4 sm:px-6 bg-[#000000] border-t border-white/[0.08]">
              <div className="max-w-[1068px] mx-auto">
                <div className="apple-glass rounded-[24px] p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <div className="flex items-center space-x-2 text-[#2997ff] text-[13px] font-semibold mb-2">
                      <Sparkles className="w-4 h-4 text-cyan-400" />
                      <span>Academic Demonstration Suite</span>
                    </div>
                    <h3 className="text-[24px] sm:text-[30px] font-semibold text-white tracking-tight">
                      Ready to test the live blockchain console?
                    </h3>
                    <p className="text-[15px] text-[#86868b] mt-1 max-w-[560px]">
                      Execute role-gated smart contracts, ingest simulated sensor readings, and inspect immutable transaction blocks in real time.
                    </p>
                  </div>

                  <div className="flex items-center space-x-4 flex-shrink-0">
                    <button
                      onClick={() => setCurrentTab('console')}
                      className="apple-btn-primary px-7 py-3 text-[14px] font-medium flex items-center space-x-2 shadow-lg shadow-[#0071e3]/30"
                    >
                      <span>Open Operations Console</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 4-MSP Consortium Architecture */}
            <AppleArchitectureSection />

            {/* In-app Documentation Section */}
            <AppleDocsSection />
          </div>
        )}

        {/* VIEW 2: Enterprise Operations Console */}
        {currentTab === 'console' && (
          <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fadeIn">
            
            {/* Header Strip with Refresh Action */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/[0.08]">
              <div>
                <h1 className="text-[28px] font-semibold tracking-tight text-white flex items-center space-x-3">
                  <span>Cold-Chain Operations Console</span>
                  <span className="text-[12px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800/60">
                    Channel: coldchain-channel
                  </span>
                </h1>
                <p className="text-[14px] text-[#86868b] mt-0.5">
                  Connected as: <strong className="text-white">{activeMsp}</strong> • World State: CouchDB Cluster • Orderer: Raft CFT
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={fetchShipments}
                  className="apple-btn-secondary px-4 py-2 text-[12px] font-medium flex items-center space-x-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span>Sync Ledger State</span>
                </button>
              </div>
            </div>

            {error && (
              <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-800 text-xs text-rose-300 flex items-center space-x-3">
                <ShieldAlert className="w-5 h-5 text-rose-400 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Executive Fleet KPI Stats */}
            <KpiCards shipments={shipments} />

            {/* 1-Click Scenario Demonstrator */}
            <ScenarioDemonstrator
              onRefresh={fetchShipments}
              onSelectShipment={(id) => setSelectedShipmentId(id)}
            />

            {/* Shipment Ledger Assets Table */}
            <ShipmentTable
              shipments={shipments}
              activeMsp={activeMsp}
              onSelectShipment={(id) => setSelectedShipmentId(id)}
              onCreateShipment={() => setShowCreateModal(true)}
              onAcceptShipment={(shipment) => setAcceptingShipment(shipment)}
              onRecordTelemetry={(shipment) => setTelemetryShipment(shipment)}
              onReceiveShipment={(shipment) => setReceivingShipment(shipment)}
            />
          </div>
        )}

        {/* VIEW 3: Dedicated Documentation View */}
        {currentTab === 'docs' && (
          <div className="animate-fadeIn">
            <AppleDocsSection />
          </div>
        )}

      </main>

      {/* Modals */}
      {selectedShipmentId && (
        <ShipmentDetailsModal
          shipmentId={selectedShipmentId}
          onClose={() => setSelectedShipmentId(null)}
        />
      )}

      {showCreateModal && (
        <CreateShipmentModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false);
            fetchShipments();
          }}
        />
      )}

      {acceptingShipment && (
        <AcceptShipmentModal
          shipment={acceptingShipment}
          onClose={() => setAcceptingShipment(null)}
          onSuccess={() => {
            setAcceptingShipment(null);
            fetchShipments();
          }}
        />
      )}

      {telemetryShipment && (
        <TelemetryModal
          shipment={telemetryShipment}
          onClose={() => setTelemetryShipment(null)}
          onSuccess={() => {
            setTelemetryShipment(null);
            fetchShipments();
          }}
        />
      )}

      {receivingShipment && (
        <ReceiveShipmentModal
          shipment={receivingShipment}
          onClose={() => setReceivingShipment(null)}
          onSuccess={() => {
            setReceivingShipment(null);
            fetchShipments();
          }}
        />
      )}

      {/* Apple 5-Column Dense Link Footer */}
      <AppleFooter />

    </div>
  );
};
