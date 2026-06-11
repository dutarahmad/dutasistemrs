import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DashboardStats } from './components/DashboardStats';
import { InventoryTable } from './components/InventoryTable';
import { SecondaryCards } from './components/SecondaryCards';
import { BellRing, Download, PackagePlus, Plus } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [activeTab] = useState('inventory');

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/10 transition-colors duration-300">
      <Sidebar activeTab={activeTab} />
      <TopBar />

      <main className="ml-64 mt-16 p-8 min-h-[calc(100vh-4rem)]">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-primary tracking-tight">Medical Inventory & Pharmacy</h2>
            <p className="text-sm text-on-surface-variant font-medium mt-1">
              Real-time oversight of pharmaceutical stock and critical medical consumables.
            </p>
          </div>
          <div className="flex gap-3">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-5 py-2.5 border-2 border-secondary text-secondary rounded-xl font-bold text-sm hover:bg-secondary-container transition-all"
            >
              <Download size={18} />
              Export Report
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-xl font-bold text-sm shadow-clinical transition-all"
            >
              <PackagePlus size={18} />
              Update Stock
            </motion.button>
          </div>
        </header>

        {/* Stats Grid */}
        <DashboardStats />

        {/* Low-Stock Alert Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="my-8 bg-inverse-surface text-inverse-on-surface p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-overlay border border-outline/20"
        >
          <div className="flex items-center gap-5">
            <div className="p-3 bg-secondary-container/20 rounded-full">
              <BellRing className="text-secondary-container animate-pulse" size={24} />
            </div>
            <div>
              <h4 className="font-bold text-lg leading-tight">Automated Low-Stock Alert</h4>
              <p className="text-xs font-medium opacity-70 mt-0.5">
                System has identified 3 critical medications that fell below safety threshold in the last 2 hours.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none px-5 py-2 bg-secondary-container text-on-secondary-container rounded-lg text-xs font-bold hover:brightness-110 transition-all">
              Quick Reorder All
            </button>
            <button className="flex-1 md:flex-none px-5 py-2 border border-outline text-inverse-on-surface rounded-lg text-xs font-bold hover:bg-surface-container-highest/10 transition-all">
              Dismiss
            </button>
          </div>
        </motion.div>

        {/* Main Inventory Table */}
        <InventoryTable />

        {/* Bottom Forecast & Compliance Section */}
        <SecondaryCards />
      </main>

      {/* Floating Action Button */}
      <motion.button 
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-on-primary rounded-full shadow-overlay flex items-center justify-center z-50 group border-4 border-on-primary"
      >
        <Plus size={28} />
        <span className="absolute right-full mr-4 px-4 py-2 bg-inverse-surface text-inverse-on-surface text-xs font-bold rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap shadow-overlay pointer-events-none translate-x-2 group-hover:translate-x-0">
          Add New SKU
        </span>
      </motion.button>
    </div>
  );
}
