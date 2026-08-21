import React, { useEffect, useState } from 'react';
import { Shipment, TelemetryLog, HistoryRecord } from '../types';
import { shipmentApi } from '../services/api';
import { X, ShieldCheck, Thermometer, MapPin, Clock, History, AlertTriangle, Layers, User, Calendar, ExternalLink } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from 'recharts';

interface ShipmentDetailsModalProps {
  shipmentId: string;
  onClose: () => void;
}

export const ShipmentDetailsModal: React.FC<ShipmentDetailsModalProps> = ({ shipmentId, onClose }) => {
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [telemetry, setTelemetry] = useState<TelemetryLog[]>([]);
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'telemetry' | 'history' | 'custody'>('telemetry');

  useEffect(() => {
    loadData();
  }, [shipmentId]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [sData, tData, hData] = await Promise.all([
        shipmentApi.getById(shipmentId),
        shipmentApi.getTelemetry(shipmentId),
        shipmentApi.getHistory(shipmentId)
      ]);
      setShipment(sData);
      setTelemetry(tData);
      setHistory(hData);
    } catch (error) {
      console.error('Failed to load shipment details', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !shipment) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl text-center text-slate-300 flex flex-col items-center space-y-3">
          <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm font-mono">Querying Fabric Ledger State for {shipmentId}...</span>
        </div>
      </div>
    );
  }

  const chartData = telemetry.map((t, idx) => ({
    name: `T${idx + 1}`,
    time: new Date(t.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    temperature: t.temperature,
    humidity: t.humidity,
    location: t.location,
    isBreached: t.isBreached,
    minTemp: shipment.minTemperature,
    maxTemp: shipment.maxTemperature
  }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl w-full max-w-5xl overflow-hidden animate-fadeIn my-8">
        
        {/* Header */}
        <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-cyan-950/60 border border-cyan-800/60 rounded-2xl text-cyan-400">
              <Thermometer className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-3">
                <h3 className="text-xl font-bold text-white font-mono">{shipment.id}</h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-slate-800 text-slate-200 border border-slate-700">
                  {shipment.status}
                </span>
                {shipment.status === 'COMPROMISED' && (
                  <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-rose-950/80 text-rose-400 border border-rose-800 flex items-center space-x-1">
                    <AlertTriangle className="w-3.5 h-3.5 mr-1" />
                    Autonomous Smart Contract Breach Enforced
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-1">{shipment.product} • {shipment.quantity} {shipment.unit}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Specs Overview Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-slate-900/60 border-b border-slate-800 text-xs">
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-500 uppercase tracking-wider block text-[10px] font-bold">Thermal Envelope</span>
            <span className="text-sm font-bold font-mono text-cyan-400 mt-1 block">
              {shipment.minTemperature}°C to {shipment.maxTemperature}°C
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-500 uppercase tracking-wider block text-[10px] font-bold">Custody (World State)</span>
            <span className="text-sm font-bold text-slate-200 mt-1 block truncate">{shipment.currentOwner}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-500 uppercase tracking-wider block text-[10px] font-bold">Carrier / Recipient</span>
            <span className="text-xs font-semibold text-slate-300 mt-1 block truncate">
              {shipment.carrier || 'Unassigned'} &rarr; {shipment.recipient}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-slate-500 uppercase tracking-wider block text-[10px] font-bold">Total Telemetry Ingestions</span>
            <span className="text-sm font-bold font-mono text-cyan-400 mt-1 block">
              {telemetry.length} readings ({telemetry.filter(t => t.isBreached).length} breaches)
            </span>
          </div>
        </div>

        {/* Breach Callout Banner */}
        {shipment.violationNote && (
          <div className="mx-6 mt-4 p-4 rounded-xl bg-rose-950/40 border border-rose-800/80 text-xs text-rose-300 flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold text-rose-200 block">Temperature Violation Logged on Blockchain:</strong>
              <p className="mt-0.5">{shipment.violationNote}</p>
              <p className="text-[11px] text-rose-400/80 mt-1 font-mono">Enforced by smart contract chaincode 'coldchain' on coldchain-channel</p>
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="px-6 pt-4 border-b border-slate-800 flex space-x-6 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('telemetry')}
            className={`pb-3 flex items-center space-x-2 border-b-2 transition-all ${
              activeTab === 'telemetry' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Thermometer className="w-4 h-4" />
            <span>IoT Telemetry & Thermal Graph</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`pb-3 flex items-center space-x-2 border-b-2 transition-all ${
              activeTab === 'history' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Cryptographic Transaction Audit Trail ({history.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('custody')}
            className={`pb-3 flex items-center space-x-2 border-b-2 transition-all ${
              activeTab === 'custody' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Chain of Custody Journey</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          
          {/* TAB 1: Telemetry */}
          {activeTab === 'telemetry' && (
            <div className="space-y-6">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-xs font-semibold text-slate-300">
                    Continuous Temperature Telemetry Curve vs Thermal Bounds
                  </div>
                  <div className="flex items-center space-x-4 text-[11px] font-mono">
                    <span className="flex items-center text-cyan-400"><span className="w-3 h-0.5 bg-cyan-400 mr-1"></span> Temperature (°C)</span>
                    <span className="flex items-center text-rose-400"><span className="w-3 h-0.5 border-t border-dashed border-rose-400 mr-1"></span> Max Limit ({shipment.maxTemperature}°C)</span>
                    <span className="flex items-center text-blue-400"><span className="w-3 h-0.5 border-t border-dashed border-blue-400 mr-1"></span> Min Limit ({shipment.minTemperature}°C)</span>
                  </div>
                </div>

                {chartData.length === 0 ? (
                  <div className="py-16 text-center text-slate-500 text-xs">
                    No IoT sensor readings submitted yet for this shipment.
                  </div>
                ) : (
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                        <YAxis stroke="#64748b" fontSize={11} domain={[0, 'auto']} />
                        <Tooltip
                          contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                        />
                        <ReferenceLine y={shipment.maxTemperature} stroke="#f43f5e" strokeDasharray="4 4" label={{ value: 'Max Temp', fill: '#f43f5e', fontSize: 10, position: 'right' }} />
                        <ReferenceLine y={shipment.minTemperature} stroke="#38bdf8" strokeDasharray="4 4" label={{ value: 'Min Temp', fill: '#38bdf8', fontSize: 10, position: 'right' }} />
                        <Line type="monotone" dataKey="temperature" stroke="#38bdf8" strokeWidth={3} dot={{ stroke: '#38bdf8', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>

              {/* Table of Ingested Readings */}
              <div className="overflow-x-auto rounded-xl border border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 font-semibold uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Log ID</th>
                      <th className="p-3">Timestamp</th>
                      <th className="p-3">Reading (°C)</th>
                      <th className="p-3">Humidity</th>
                      <th className="p-3">Location & Checkpoint</th>
                      <th className="p-3">Committer MSP</th>
                      <th className="p-3">Smart Contract Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-300">
                    {telemetry.map((t) => (
                      <tr key={t.telemetryId} className={t.isBreached ? 'bg-rose-950/20' : 'hover:bg-slate-800/30'}>
                        <td className="p-3 font-mono text-cyan-400">{t.telemetryId}</td>
                        <td className="p-3 font-mono text-slate-400">{new Date(t.timestamp).toLocaleString()}</td>
                        <td className="p-3 font-mono font-bold">
                          <span className={t.isBreached ? 'text-rose-400' : 'text-emerald-400'}>
                            {t.temperature.toFixed(1)}°C
                          </span>
                        </td>
                        <td className="p-3 font-mono">{t.humidity}%</td>
                        <td className="p-3 text-slate-300">{t.location}</td>
                        <td className="p-3 text-slate-400">{t.recordedByOrg}</td>
                        <td className="p-3">
                          {t.isBreached ? (
                            <span className="inline-flex items-center text-[11px] text-rose-400 font-bold">
                              <AlertTriangle className="w-3.5 h-3.5 mr-1" /> Breach Enforced
                            </span>
                          ) : (
                            <span className="inline-flex items-center text-[11px] text-emerald-400 font-medium">
                              <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Compliant
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: Blockchain History */}
          {activeTab === 'history' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">
                Cryptographically committed transactions from the Hyperledger Fabric ledger (<code className="text-cyan-300">GetHistoryForKey</code>):
              </p>

              <div className="space-y-3">
                {history.map((record, index) => (
                  <div key={index} className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-cyan-400 font-bold">{record.txId}</span>
                        <span className="text-slate-600">•</span>
                        <span className="text-slate-400">{new Date(record.timestamp).toLocaleString()}</span>
                      </div>
                      <div className="text-slate-300 mt-1 text-[11px]">
                        Committed Status: <span className="font-bold text-white">{record.record.status}</span> | Custody: {record.record.currentOwner}
                      </div>
                      {record.record.violationNote && (
                        <div className="text-rose-400 text-[11px] mt-0.5">{record.record.violationNote}</div>
                      )}
                    </div>
                    <div className="text-right flex items-center space-x-2">
                      <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-400">
                        Block Commited
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Chain of Custody */}
          {activeTab === 'custody' && (
            <div className="py-8 px-4">
              <div className="max-w-2xl mx-auto space-y-8 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-slate-800">
                
                {/* Step 1 */}
                <div className="relative flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-blue-950 border-2 border-blue-500 text-blue-400 flex items-center justify-center font-bold text-xs flex-shrink-0 z-10">
                    1
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex-1">
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Manufacturer Organization</span>
                    <h4 className="text-sm font-semibold text-white mt-1">{shipment.manufacturer}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Asset minted on ledger with status CREATED</p>
                    <span className="text-[10px] text-slate-500 font-mono mt-2 block">{shipment.createdAt}</span>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative flex items-start space-x-4">
                  <div className={`w-10 h-10 rounded-full ${shipment.status !== 'CREATED' ? 'bg-amber-950 border-2 border-amber-500 text-amber-400' : 'bg-slate-950 border-2 border-slate-700 text-slate-500'} flex items-center justify-center font-bold text-xs flex-shrink-0 z-10`}>
                    2
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex-1">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Transport & Carrier Logistics</span>
                    <h4 className="text-sm font-semibold text-white mt-1">{shipment.carrier || 'Pending Assignment'}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Physical custody transferred (IN_TRANSIT). Monitored via IoT telemetry.</p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative flex items-start space-x-4">
                  <div className={`w-10 h-10 rounded-full ${shipment.status === 'DELIVERED' ? 'bg-emerald-950 border-2 border-emerald-500 text-emerald-400' : shipment.status === 'COMPROMISED' ? 'bg-rose-950 border-2 border-rose-500 text-rose-400' : 'bg-slate-950 border-2 border-slate-700 text-slate-500'} flex items-center justify-center font-bold text-xs flex-shrink-0 z-10`}>
                    3
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex-1">
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Retailer / Recipient Facility</span>
                    <h4 className="text-sm font-semibold text-white mt-1">{shipment.recipient}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {shipment.status === 'DELIVERED' ? 'Delivery finalized and verified.' : shipment.status === 'COMPROMISED' ? 'Quarantined due to smart-contract temperature breach.' : 'Awaiting arrival and formal delivery handover.'}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-all"
          >
            Close Details
          </button>
        </div>

      </div>
    </div>
  );
};
