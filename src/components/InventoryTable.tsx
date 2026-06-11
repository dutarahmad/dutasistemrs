import React from 'react';
import { Pill, Syringe, Package, FlaskRound as Flask, MoreVertical, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { motion } from 'motion/react';

interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  batchNo: string;
  expiryDate: string;
  stockLevel: number;
  minLevel: number;
  status: 'Critical' | 'Adequate' | 'Expiring Soon' | 'Reorder Alert';
  type: 'medication' | 'vaccine' | 'consumable' | 'fluid';
}

const inventory: InventoryItem[] = [
  {
    id: '1',
    name: 'Amoxicillin 500mg',
    sku: 'SKU-29304-B',
    category: 'Antibiotic',
    batchNo: '#AX8821',
    expiryDate: 'Nov 24, 2025',
    stockLevel: 42,
    minLevel: 100,
    status: 'Critical',
    type: 'medication',
  },
  {
    id: '2',
    name: 'Influenza Vaccine V4',
    sku: 'SKU-11232-V',
    category: 'Vaccine',
    batchNo: '#VF9902',
    expiryDate: 'Oct 12, 2024',
    stockLevel: 850,
    minLevel: 200,
    status: 'Adequate',
    type: 'vaccine',
  },
  {
    id: '3',
    name: 'Nitrile Gloves (L)',
    sku: 'SKU-55410-C',
    category: 'Consumables',
    batchNo: '#BN4431',
    expiryDate: 'Mar 15, 2024',
    stockLevel: 2400,
    minLevel: 500,
    status: 'Expiring Soon',
    type: 'consumable',
  },
  {
    id: '4',
    name: 'Saline Solution 500ml',
    sku: 'SKU-99201-S',
    category: 'Fluids',
    batchNo: '#SL0019',
    expiryDate: 'Dec 01, 2026',
    stockLevel: 85,
    minLevel: 150,
    status: 'Reorder Alert',
    type: 'fluid',
  },
];

const TypeIcon = ({ type }: { type: InventoryItem['type'] }) => {
  switch (type) {
    case 'medication': return <Pill size={20} className="text-primary" />;
    case 'vaccine': return <Syringe size={20} className="text-secondary" />;
    case 'consumable': return <Package size={20} className="text-on-surface-variant" />;
    case 'fluid': return <Flask size={20} className="text-primary" />;
  }
};

const StatusBadge = ({ status }: { status: InventoryItem['status'] }) => {
  const styles = {
    'Critical': 'bg-error-container text-error border-error/10',
    'Adequate': 'bg-secondary-container text-on-secondary-container border-secondary/10',
    'Expiring Soon': 'bg-surface-container-high text-primary border-primary/10',
    'Reorder Alert': 'bg-error-container text-error border-error/10',
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[11px] font-bold border ${styles[status]}`}>
      {status}
    </span>
  );
};

export const InventoryTable: React.FC = () => {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-clinical overflow-hidden">
      <div className="p-6 border-b border-outline-variant flex justify-between items-center">
        <h3 className="text-lg font-bold text-on-surface">Inventory Items</h3>
        <div className="flex gap-4 items-center">
          <div className="flex bg-surface-container-low p-1 rounded-xl">
            <button className="px-4 py-1.5 bg-surface-container-lowest text-primary text-xs font-bold rounded-lg shadow-sm">All Stock</button>
            <button className="px-4 py-1.5 text-on-surface-variant text-xs font-semibold hover:text-on-surface">Medications</button>
            <button className="px-4 py-1.5 text-on-surface-variant text-xs font-semibold hover:text-on-surface">Supplies</button>
          </div>
          <button className="p-2 hover:bg-surface-container rounded-xl border border-outline-variant transition-colors text-on-surface-variant">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-surface-container-low border-b border-outline-variant">
            <tr>
              <th className="text-left px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">Item Name & SKU</th>
              <th className="text-left px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">Category</th>
              <th className="text-left px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">Batch No.</th>
              <th className="text-left px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">Expiry Date</th>
              <th className="text-right px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">Stock Level</th>
              <th className="text-left px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">Status</th>
              <th className="text-center px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {inventory.map((item) => (
              <motion.tr 
                key={item.id}
                whileHover={{ backgroundColor: 'rgb(231, 238, 255)' }}
                className="transition-colors group"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-surface-container flex items-center justify-center rounded-xl">
                      <TypeIcon type={item.type} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-on-surface">{item.name}</div>
                      <div className="text-[11px] text-on-surface-variant font-medium">{item.sku}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-on-surface-variant font-medium">{item.category}</td>
                <td className="px-6 py-4 text-sm text-on-surface-variant font-mono">{item.batchNo}</td>
                <td className={`px-6 py-4 text-sm font-medium ${item.status === 'Expiring Soon' ? 'text-error' : 'text-on-surface-variant'}`}>
                  {item.expiryDate}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className={`text-sm font-bold ${item.stockLevel < item.minLevel ? 'text-error' : 'text-on-surface'}`}>
                    {item.stockLevel.toLocaleString()} Units
                  </div>
                  <div className={`text-[10px] uppercase font-bold tracking-widest ${item.stockLevel < item.minLevel ? 'text-error/60' : 'text-on-surface-variant/60'}`}>
                    Min: {item.minLevel}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={item.status} />
                </td>
                <td className="px-6 py-4 text-center">
                  {(item.status === 'Critical' || item.status === 'Reorder Alert') ? (
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-1.5 bg-primary text-on-primary rounded-lg text-xs font-bold shadow-clinical"
                    >
                      Reorder
                    </motion.button>
                  ) : (
                    <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-outline-variant flex justify-between items-center bg-surface-container-low">
        <span className="text-xs font-medium text-on-surface-variant">Showing 1 to {inventory.length} of 248 items</span>
        <div className="flex gap-2">
          <button className="p-2 border border-outline-variant rounded-xl hover:bg-surface-container disabled:opacity-30 transition-colors" disabled>
            <ChevronLeft size={18} />
          </button>
          <button className="px-4 py-2 bg-primary text-on-primary rounded-xl text-xs font-bold shadow-clinical">1</button>
          <button className="px-4 py-2 border border-outline-variant text-on-surface rounded-xl text-xs font-bold hover:bg-surface-container transition-colors">2</button>
          <button className="px-4 py-2 border border-outline-variant text-on-surface rounded-xl text-xs font-bold hover:bg-surface-container transition-colors">3</button>
          <button className="p-2 border border-outline-variant rounded-xl hover:bg-surface-container transition-colors">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
