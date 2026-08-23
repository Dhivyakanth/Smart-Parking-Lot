import React, { useState } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Sparkles, TrendingUp, DollarSign, Clock, ShieldCheck } from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { generate24HourOccupancyForecast, calculateDynamicPricingRecommendation } from '../../services/aiEngine';
import { useParking } from '../../context/ParkingContext';

export const OccupancyPredictor = () => {
  const { slots } = useParking();
  const [forecast] = useState(() => generate24HourOccupancyForecast());

  const currentOccupied = slots.filter(s => s.status === 'Occupied' || s.status === 'Reserved').length;
  const currentRate = Math.round((currentOccupied / slots.length) * 100);

  const pricingRec = calculateDynamicPricingRecommendation(currentRate);

  return (
    <div className="space-y-6">
      {/* Forecast Chart */}
      <GlassCard className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-ocean/10 text-ocean rounded-2xl">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-app-text dark:text-white">
                24-Hour AI Occupancy & Revenue Forecast
              </h3>
              <p className="text-xs text-app-subtext">Predictive time-series algorithm based on historical traffic flow</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 bg-ocean/15 text-ocean text-xs font-bold rounded-xl border border-ocean/30 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              94.2% AI Accuracy
            </span>
          </div>
        </div>

        {/* Chart Container */}
        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecast} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorOccupancy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6E8E99" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#6E8E99" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#B48767" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#B48767" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E4DF" opacity={0.5} />
              <XAxis dataKey="hour" stroke="#6B7280" fontSize={11} tickLine={false} />
              <YAxis stroke="#6B7280" fontSize={11} tickLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  borderRadius: '16px', 
                  border: '1px solid #E8E4DF', 
                  boxShadow: '0 10px 30px -10px rgba(110, 142, 153, 0.2)' 
                }} 
              />
              <Area type="monotone" dataKey="occupancyPercentage" name="Occupancy %" stroke="#6E8E99" fillOpacity={1} fill="url(#colorOccupancy)" strokeWidth={3} />
              <Area type="monotone" dataKey="predictedRevenue" name="Est. Revenue (₹)" stroke="#B48767" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Dynamic Pricing AI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <GlassCard className="flex items-start gap-4">
          <div className="p-3 bg-terracotta/10 text-terracotta rounded-2xl">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded text-white" style={{ backgroundColor: pricingRec.badgeColor }}>
              {pricingRec.recommendation}
            </span>
            <h4 className="font-extrabold text-base text-app-text dark:text-white mt-1">
              AI Rate Adjustment Engine
            </h4>
            <p className="text-xs text-app-subtext mt-1 leading-relaxed">
              {pricingRec.reason}
            </p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-start gap-4">
          <div className="p-3 bg-ocean/10 text-ocean rounded-2xl">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-ocean text-white rounded">
              Optimal Arrival Windows
            </span>
            <h4 className="font-extrabold text-base text-app-text dark:text-white mt-1">
              Peak vs Off-Peak Advisory
            </h4>
            <p className="text-xs text-app-subtext mt-1 leading-relaxed">
              Expect heavy influx between <span className="font-bold text-terracotta">09:00 AM – 11:00 AM</span> and <span className="font-bold text-terracotta">05:30 PM – 08:00 PM</span>. Recommended visit window for lowest congestion: 01:00 PM – 03:30 PM.
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
