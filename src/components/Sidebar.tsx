import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Package, 
  BarChart3, 
  Plus, 
  Settings, 
  HelpCircle 
} from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  activeTab: string;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'patients', label: 'Patient Records', icon: Users },
  { id: 'schedules', label: 'Doctor Schedules', icon: Calendar },
  { id: 'inventory', label: 'Medical Inventory', icon: Package },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab }) => {
  return (
    <aside id="sidebar" className="h-screen w-64 fixed left-0 top-0 bg-surface-container-low border-r border-outline-variant flex flex-col py-6 z-50">
      <div className="px-6 mb-8">
        <h1 className="text-xl font-bold text-primary tracking-tight">MediCore Admin</h1>
        <p className="text-xs text-on-surface-variant font-medium">General Hospital v2.0</p>
      </div>

      <nav className="flex-1 flex flex-col gap-1 px-3">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
              activeTab === item.id
                ? 'bg-surface-container-highest text-primary border-l-4 border-primary font-bold'
                : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <item.icon size={20} className={activeTab === item.id ? 'text-primary' : 'text-on-surface-variant'} />
            <span className="text-sm font-medium">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="mt-auto px-4">
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-3 bg-primary text-on-primary rounded-xl font-bold flex items-center justify-center gap-2 mb-8 shadow-clinical"
        >
          <Plus size={18} />
          <span className="text-sm">Admit New Patient</span>
        </motion.button>

        <div className="flex flex-col gap-1 border-t border-outline-variant pt-4">
          <a href="#settings" className="flex items-center gap-4 px-4 py-2 text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors">
            <Settings size={18} />
            <span className="text-sm font-medium">Settings</span>
          </a>
          <a href="#support" className="flex items-center gap-4 px-4 py-2 text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors">
            <HelpCircle size={18} />
            <span className="text-sm font-medium">Support</span>
          </a>
        </div>
      </div>
    </aside>
  );
};
