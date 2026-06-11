import React from 'react';
import { 
  AlertCircle, 
  Wallet, 
  CalendarClock, 
  Truck, 
  TrendingUp, 
  RefreshCcw 
} from 'lucide-react';
import { motion } from 'motion/react';

interface StatCardProps {
  title: string;
  value: string;
  trend?: string;
  trendType?: 'error' | 'neutral' | 'success';
  Icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  footer?: string;
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  trend, 
  trendType, 
  Icon, 
  iconBg, 
  iconColor,
  footer 
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl shadow-clinical"
  >
    <div className="flex items-center justify-between mb-3">
      <span className="text-xs text-on-surface-variant font-semibold uppercase tracking-wider">{title}</span>
      <div className={`p-2 ${iconBg} ${iconColor} rounded-xl`}>
        <Icon size={20} />
      </div>
    </div>
    <div className="text-3xl font-bold text-on-surface tracking-tight">{value}</div>
    {(trend || footer) && (
      <div className="mt-3 flex flex-col gap-1">
        {trend && (
          <div className={`text-xs font-bold flex items-center gap-1 ${
            trendType === 'error' ? 'text-error' : trendType === 'success' ? 'text-secondary' : 'text-on-surface-variant'
          }`}>
            <TrendingUp size={14} />
            {trend}
          </div>
        )}
        {footer && (
          <div className="text-[11px] text-on-surface-variant flex items-center gap-1 font-medium italic">
            <RefreshCcw size={12} />
            {footer}
          </div>
        )}
      </div>
    )}
  </motion.div>
);

export const DashboardStats: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Critical Stock"
        value="12 Items"
        trend="4 items added since yesterday"
        trendType="error"
        Icon={AlertCircle}
        iconBg="bg-error-container"
        iconColor="text-error"
      />
      <StatCard
        title="Pharmacy Value"
        value="$142.8k"
        footer="Updated 12 mins ago"
        Icon={Wallet}
        iconBg="bg-secondary-container"
        iconColor="text-on-secondary-container"
      />
      <StatCard
        title="Expiring Soon"
        value="48 Items"
        footer="Expiring within 30 days"
        Icon={CalendarClock}
        iconBg="bg-surface-container-high"
        iconColor="text-primary"
      />
      <StatCard
        title="Pending Orders"
        value="06 Orders"
        trend="2 arriving today"
        trendType="success"
        Icon={Truck}
        iconBg="bg-surface-container-highest"
        iconColor="text-on-surface-variant"
      />
    </div>
  );
};
