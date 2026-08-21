import React, { useState } from 'react';
import { Shipment, MSPRole, ShipmentStatus } from '../types';
import { Search, Filter, Plus, ArrowRight, Eye, Thermometer, ShieldAlert, CheckCircle, Clock } from 'lucide-react';

interface ShipmentTableProps {
  shipments: Shipment[];
  activeMsp: MSPRole;
  onSelectShipment: (id: string) => void;
  onCreateShipment: () => void;
  onAcceptShipment: (shipment: Shipment) => void;
  onRecordTelemetry: (shipment: Shipment) => void;
  onReceiveShipment: (shipment: Shipment) => void;
}

export const ShipmentTable: React.FC<ShipmentTableProps> = ({
  shipments,
  activeMsp,
  onSelectShipment,
  onCreateShipment,
  onAcceptShipment,
  onRecordTelemetry,
  onReceiveShipment
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filtered = shipments.filter(s => {
    const matchesSearch = 
      s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.recipient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.carrier.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: ShipmentStatus) => {
    switch (status) {
      case 'CREATED':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-950/80 text-blue-400 border border-blue-800/60">
            <Clock className="w-3 h-3 mr-1" /> CREATED
          </span>
        );
      case 'IN_TRANSIT':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-950/80 text-amber-400 border border-amber-800/60 animate-pulse">
            <ArrowRight className="w-3 h-3 mr-1" /> IN_TRANSIT
          </span>
        );
      case 'DELIVERED':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-400 border border-emerald-800/60">
            <CheckCircle className="w-3 h-3 mr-1" /> DELIVERED
          </span>
        );
      case 'COMPROMISED':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-950/80 text-rose-400 border border-rose-800/60">
            <ShieldAlert className="w-3 h-3 mr-1" /> COMPROMISED
          </span>
        );
    }
  };

  return (
    <div className="bg-slate-900/80 rounded-2xl border border-slate-800 shadow-xl overflow-hidden backdrop-blur">
      {/* Header controls */}
      <div className="p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <span>Cold-Chain Ledger Assets</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-mono">
              {filtered.length} of {shipments.length}
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Immutable state records managed by ColdTrust smart contract</p>
        </div>

        <div className="flex items-center space-x-3">
          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search ID, product, recipient..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors w-48 sm:w-64"
            />
          </div>

          {/* Status filter dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">All States</option>
            <option value="CREATED">CREATED</option>
            <option value="IN_TRANSIT">IN_TRANSIT</option>
            <option value="DELIVERED">DELIVERED</option>
            <option value="COMPROMISED">COMPROMISED</option>
          </select>

          {/* Create Button (Manufacturer only) */}
          {(activeMsp === 'ManufacturerMSP' || activeMsp === 'RegulatorMSP') && (
            <button
              onClick={onCreateShipment}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-semibold flex items-center space-x-1.5 shadow-md shadow-cyan-600/20 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Create Shipment</span>
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-950/60 border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
            <tr>
              <th className="px-5 py-3.5">Asset ID</th>
              <th className="px-5 py-3.5">Product & Details</th>
              <th className="px-5 py-3.5">Thermal Envelope</th>
              <th className="px-5 py-3.5">Current Custody (MSP)</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Smart Contract Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-medium text-slate-300">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-slate-500">
                  No cold-chain shipments found matching criteria.
                </td>
              </tr>
            ) : (
              filtered.map((s) => {
                return (
                  <tr key={s.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="px-5 py-4 font-mono font-bold text-cyan-400">
                      <button onClick={() => onSelectShipment(s.id)} className="hover:underline flex items-center space-x-1">
                        <span>{s.id}</span>
                        <Eye className="w-3.5 h-3.5 text-slate-500 hover:text-cyan-400" />
                      </button>
                    </td>
                    <td className="px-5 py-4">
                      <div className="text-white font-semibold">{s.product}</div>
                      <div className="text-slate-400 text-[11px] mt-0.5">
                        {s.quantity} {s.unit} • Dest: <span className="text-slate-300">{s.recipient}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-slate-950 border border-slate-800 font-mono text-cyan-300">
                        <Thermometer className="w-3 h-3 text-cyan-400" />
                        <span>{s.minTemperature}°C – {s.maxTemperature}°C</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="text-slate-200">{s.currentOwner}</div>
                      <div className="text-slate-500 text-[11px]">Carrier: {s.carrier || 'Unassigned'}</div>
                    </td>
                    <td className="px-5 py-4">
                      {getStatusBadge(s.status)}
                      {s.violationNote && (
                        <div className="text-[10px] text-rose-400 mt-1 max-w-[200px] truncate" title={s.violationNote}>
                          {s.violationNote}
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        {/* View Audit Trail */}
                        <button
                          onClick={() => onSelectShipment(s.id)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium transition-all"
                          title="View Ledger Audit & Telemetry Chart"
                        >
                          Audit Details
                        </button>

                        {/* Transport Accept Action */}
                        {s.status === 'CREATED' && (activeMsp === 'TransportMSP' || activeMsp === 'RegulatorMSP') && (
                          <button
                            onClick={() => onAcceptShipment(s)}
                            className="px-2.5 py-1.5 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 text-[11px] font-semibold transition-all"
                          >
                            Accept Custody
                          </button>
                        )}

                        {/* Telemetry Input Action */}
                        {(s.status === 'IN_TRANSIT' || s.status === 'COMPROMISED') && (activeMsp === 'TransportMSP' || activeMsp === 'RegulatorMSP') && (
                          <button
                            onClick={() => onRecordTelemetry(s)}
                            className="px-2.5 py-1.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 text-[11px] font-semibold transition-all"
                          >
                            Submit IoT Telemetry
                          </button>
                        )}

                        {/* Retailer Receive Action */}
                        {(s.status === 'IN_TRANSIT' || s.status === 'COMPROMISED') && (activeMsp === 'RetailerMSP' || activeMsp === 'RegulatorMSP') && (
                          <button
                            onClick={() => onReceiveShipment(s)}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-[11px] font-semibold transition-all"
                          >
                            Confirm Receipt
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
