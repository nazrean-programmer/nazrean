import React, { useState } from 'react';
import { X, CheckCircle, Database, Layers, Sparkles, Code2, Terminal, ExternalLink, ShieldCheck, HeartHandshake, Coffee, Play, RefreshCw } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  const [activeTab, setActiveTab] = useState<'overview' | 'database' | 'simulation'>('overview');
  
  // Interactive mini simulation state for Pet Adoption & Tea Shop
  const [petFilter, setPetFilter] = useState<'All' | 'Dogs' | 'Cats' | 'Birds'>('All');
  const [teaOrderQty, setTeaOrderQty] = useState<number>(2);
  const [simulatedOrders, setSimulatedOrders] = useState<number>(48);
  const [simulatedRevenue, setSimulatedRevenue] = useState<number>(720);

  const samplePets = [
    { id: 'PET-101', name: 'Milo', breed: 'Golden Retriever Pup', type: 'Dogs', age: '3 mos', status: 'Vaccinated • Ready', fee: '₹0 (Adoption)' },
    { id: 'PET-102', name: 'Luna', breed: 'Persian Kitten', type: 'Cats', age: '4 mos', status: 'Vaccinated • Dewormed', fee: '₹0 (Adoption)' },
    { id: 'PET-103', name: 'Coco', breed: 'Cockatiel', type: 'Birds', age: '6 mos', status: 'Healthy • Cage trained', fee: '₹350' },
    { id: 'PET-104', name: 'Rocky', breed: 'German Shepherd', type: 'Dogs', age: '1 yr', status: 'Trained • Neutered', fee: '₹0 (Adoption)' },
  ];

  const filteredPets = samplePets.filter(p => petFilter === 'All' || p.type === petFilter);

  const handlePlaceTeaOrder = () => {
    setSimulatedOrders(prev => prev + 1);
    setSimulatedRevenue(prev => prev + (teaOrderQty * 10));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div 
        className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-850 to-indigo-950/60 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {project.type}
              </span>
              <span className="text-xs font-mono text-slate-400">
                {project.scope}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-display">
              {project.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 sm:px-8 border-b border-slate-800 flex gap-2 bg-slate-950/40">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Project Overview & Scope
          </button>
          <button
            onClick={() => setActiveTab('database')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
              activeTab === 'database'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            SQL Database Schema & PL/SQL
          </button>
          <button
            onClick={() => setActiveTab('simulation')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'simulation'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Play className="w-3 h-3 text-cyan-400" />
            <span>Interactive Module Simulation</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 sm:p-8 max-h-[68vh] overflow-y-auto space-y-6">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-2">
                  System Abstract
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Objectives */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-3">
                  Core Engineering Objectives
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {project.objectives.map((obj, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-300">{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-3">
                  System Modules & Capabilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.keyFeatures.map((feat, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-slate-950/40 border border-slate-800 flex flex-col justify-between">
                      <span className="text-xs font-medium text-slate-200">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-2">
                  Technologies Utilized
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs font-mono rounded-lg bg-indigo-950/50 border border-indigo-800/60 text-indigo-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DATABASE & PL/SQL */}
          {activeTab === 'database' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center gap-2 mb-2 text-xs font-mono text-cyan-400">
                  <Database className="w-4 h-4" />
                  <span>Relational Entities & Table Schemas (MySQL 3NF Normalized)</span>
                </div>
                <p className="text-xs text-slate-400 mb-4">
                  Structured to eliminate data redundancy and maintain referential integrity through foreign key cascades.
                </p>
                <div className="space-y-3 font-mono text-xs">
                  {project.databaseDesign.map((table, i) => (
                    <div key={i} className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                      <div className="font-semibold text-indigo-300 mb-1">
                        Table {i+1}: {table.split(' ')[0]}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {table}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample PL/SQL Code block */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800 text-slate-400">
                  <span className="flex items-center gap-1.5 text-indigo-300">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>PL/SQL Trigger & Stored Procedure Sample</span>
                  </span>
                  <span className="text-[10px] text-emerald-400">Validated</span>
                </div>
                <pre className="text-slate-300 text-[11px] overflow-x-auto leading-relaxed">
{project.id === 'pet-adoption' ? 
`-- Trigger to automatically update Pet status upon adoption approval
DELIMITER $$
CREATE TRIGGER trg_after_adoption_approval
AFTER UPDATE ON Adoption_Requests
FOR EACH ROW
BEGIN
    IF NEW.ApprovalStatus = 'APPROVED' THEN
        UPDATE Pet_Details
        SET Status = 'ADOPTED',
            UpdatedDate = CURRENT_TIMESTAMP
        WHERE PetID = NEW.PetID;
    END IF;
END $$
DELIMITER ;` :
`-- Stored Procedure to process canteen token & decrement stock
DELIMITER $$
CREATE PROCEDURE ProcessTeaOrder(
    IN p_ItemID INT,
    IN p_Qty INT,
    OUT p_Total DECIMAL(10,2)
)
BEGIN
    DECLARE v_Price DECIMAL(10,2);
    SELECT UnitPrice INTO v_Price FROM Menu_Items WHERE ItemID = p_ItemID;
    SET p_Total = v_Price * p_Qty;
    
    INSERT INTO Daily_Orders (ItemID, Quantity, TotalPrice, OrderTimestamp)
    VALUES (p_ItemID, p_Qty, p_Total, NOW());
    
    UPDATE Inventory_Stock 
    SET QuantityAvailable = QuantityAvailable - (p_Qty * 0.02)
    WHERE IngredientName = 'Tea Leaves';
END $$
DELIMITER ;`}
                </pre>
              </div>
            </div>
          )}

          {/* TAB 3: SIMULATION */}
          {activeTab === 'simulation' && (
            <div className="space-y-6">
              {project.id === 'pet-adoption' ? (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-4 rounded-xl bg-slate-950 border border-slate-800">
                    <div>
                      <h4 className="text-sm font-bold text-white">Pet Search & Shelter Catalog</h4>
                      <p className="text-xs text-slate-400">Interactive live prototype filtering</p>
                    </div>
                    <div className="flex gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
                      {(['All', 'Dogs', 'Cats', 'Birds'] as const).map(tab => (
                        <button
                          key={tab}
                          onClick={() => setPetFilter(tab)}
                          className={`px-2.5 py-1 text-xs rounded-md font-medium cursor-pointer transition-all ${
                            petFilter === tab ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {filteredPets.map((pet) => (
                      <div key={pet.id} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/60 px-1.5 py-0.5 rounded border border-indigo-800/40">
                              {pet.id}
                            </span>
                            <h5 className="text-base font-bold text-white mt-1">{pet.name}</h5>
                            <p className="text-xs text-slate-400">{pet.breed} • {pet.age}</p>
                          </div>
                          <span className="text-xs font-bold text-emerald-400">{pet.fee}</span>
                        </div>
                        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                          <span className="text-slate-400">{pet.status}</span>
                          <span className="text-indigo-300 font-semibold cursor-pointer hover:underline">
                            Request Adoption →
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="text-sm font-bold text-white">Departmental Tea POS Simulator</h4>
                        <p className="text-xs text-slate-400">Point-of-Sale Token & Quick Ledger Calculation</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-400">Total Revenue</div>
                        <div className="text-lg font-bold text-emerald-400 font-mono">₹{simulatedRevenue}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center">
                        <div className="text-[10px] text-slate-400">Tea Price / Cup</div>
                        <div className="text-sm font-bold text-white font-mono">₹10.00</div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center">
                        <div className="text-[10px] text-slate-400">Orders Processed</div>
                        <div className="text-sm font-bold text-indigo-400 font-mono">{simulatedOrders} Tokens</div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center col-span-2 sm:col-span-1">
                        <div className="text-[10px] text-slate-400">Stock Status</div>
                        <div className="text-sm font-bold text-emerald-400 font-mono">Normal (82%)</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-300">Quantity:</span>
                        <input
                          type="number"
                          min="1"
                          max="20"
                          value={teaOrderQty}
                          onChange={(e) => setTeaOrderQty(Math.max(1, parseInt(e.target.value) || 1))}
                          className="w-16 px-2 py-1 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white text-center font-mono"
                        />
                      </div>
                      <button
                        onClick={handlePlaceTeaOrder}
                        className="flex-1 py-2 px-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-indigo-600/30 active:scale-95"
                      >
                        <Coffee className="w-3.5 h-3.5" />
                        <span>Issue Token (₹{teaOrderQty * 10})</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-slate-950/90 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
            <span>Built for Holy Cross College / Department Project Submissions</span>
          </div>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer transition-colors"
          >
            Close Details
          </button>
        </div>

      </div>
    </div>
  );
};
