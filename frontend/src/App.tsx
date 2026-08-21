import React, { useState, useEffect } from 'react';
import { MSPRole, Shipment } from './types';
import { shipmentApi, setActiveMsp, getActiveMsp } from './services/api';
import { Navbar } from './components/Navbar';
import { KpiCards } from './components/KpiCards';
import { ScenarioDemonstrator } from './components/ScenarioDemonstrator';
import { ShipmentTable } from './components/ShipmentTable';
import { ShipmentDetailsModal } from './components/ShipmentDetailsModal';
import { CreateShipmentModal } from './components/CreateShipmentModal';
import { AcceptShipmentModal } from './components/AcceptShipmentModal';
import { TelemetryModal } from './components/TelemetryModal';
import { ReceiveShipmentModal } from './components/ReceiveShipmentModal';
import { RefreshCw, ShieldAlert, Cpu } from 'lucide-react';

export const App: React.FC = () => {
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
      setError('Could not connect to backend API / Fabric gateway. Ensure backend is running on port 4000.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShipments();
  }, []);

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        activeMsp={activeMsp}
        onSelectMsp={handleRoleChange}
        channelName="coldchain-channel"
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Academic Project Context Banner */}
        <div className="bg-gradient-to-r from-blue-950/40 via-slate-900/60 to-cyan-950/40 p-4 rounded-2xl border border-cyan-900/40 flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-700/60 text-cyan-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white flex items-center space-x-2">
                <span>ColdTrust: Enterprise Hyperledger Fabric Cold-Chain Traceability & Smart Contract Enforcement</span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Consortium nodes: <span className="text-blue-300">ManufacturerMSP</span>, <span className="text-amber-300">TransportMSP</span>, <span className="text-emerald-300">RetailerMSP</span>, <span className="text-purple-300">RegulatorMSP</span> • State DB: CouchDB • Ordering: Raft
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={fetchShipments}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 flex items-center space-x-1.5 transition-all"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Ledger State</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-800 text-xs text-rose-300 flex items-center space-x-3">
            <ShieldAlert className="w-5 h-5 text-rose-400 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Executive KPI Stats */}
        <KpiCards shipments={shipments} />

        {/* Scenario Demonstrator */}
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

      {/* Footer with Student Academic Metadata */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <div>
            <strong>ColdTrust Platform</strong> — Academic Project for <span className="text-cyan-400">Smart Contract and its Application Development</span> (2026-27)
          </div>
          <div>
            Student: <span className="text-slate-300 font-semibold">Ramkumar Akula</span> (Roll No: <span className="text-cyan-400 font-mono">RA2311050010086</span>)
          </div>
        </div>
      </footer>
    </div>
  );
};
