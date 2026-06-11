import React from 'react';
import { TrendingUp, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const SecondaryCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
      {/* Forecast Card */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-clinical flex flex-col gap-6"
      >
        <div className="flex items-center justify-between">
          <h4 className="text-lg font-bold text-on-surface flex items-center gap-3">
            <div className="p-2 bg-surface-container rounded-xl">
              <TrendingUp size={20} className="text-primary" />
            </div>
            Demand Forecast
          </h4>
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest px-2 py-1 bg-surface-container-high rounded-lg">AI Predicted</span>
        </div>

        <div className="flex flex-col gap-5 py-2">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-on-surface-variant">Surgical Kits</span>
              <span className="text-on-surface">+12% Predicted</span>
            </div>
            <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '75%' }}
                className="h-full bg-primary rounded-full"
                transition={{ duration: 1, delay: 0.2 }}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-on-surface-variant">Flu Vaccines</span>
              <span className="text-on-surface">+40% Seasonal</span>
            </div>
            <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '90%' }}
                className="h-full bg-secondary rounded-full"
                transition={{ duration: 1, delay: 0.4 }}
              />
            </div>
          </div>
        </div>

        <p className="text-sm text-on-surface-variant leading-relaxed">
          Predictive analysis suggests increasing stock of <span className="font-bold text-on-surface">Seasonal Vaccines by 15%</span> before next Monday.
        </p>
      </motion.div>

      {/* Compliance Card */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-clinical flex flex-col gap-6"
      >
        <div className="flex items-center justify-between">
          <h4 className="text-lg font-bold text-on-surface flex items-center gap-3">
            <div className="p-2 bg-secondary-container rounded-xl">
              <ShieldCheck size={20} className="text-on-secondary-container" />
            </div>
            Compliance & Audit
          </h4>
        </div>

        <div className="flex items-center gap-4 bg-surface-container-low p-5 rounded-2xl border border-outline-variant/30">
          <div className="p-3 bg-secondary-container rounded-full ring-4 ring-secondary-container/30">
            <CheckCircle2 size={32} className="text-on-secondary-container" />
          </div>
          <div>
            <div className="text-base font-bold text-on-surface">Stock Audit Completed</div>
            <div className="text-xs text-on-surface-variant font-medium mt-0.5">Last full reconciliation: 3 days ago.</div>
          </div>
        </div>

        <div className="flex gap-3 mt-auto">
          <button className="flex-1 py-3 text-primary font-bold text-sm border-2 border-primary rounded-xl hover:bg-surface-container-high transition-all active:scale-95">
            Log Discrepancy
          </button>
          <button className="flex-1 py-3 bg-secondary text-on-primary font-bold text-sm rounded-xl hover:brightness-110 transition-all active:scale-95 shadow-clinical">
            Start Audit
          </button>
        </div>
      </motion.div>
    </div>
  );
};
