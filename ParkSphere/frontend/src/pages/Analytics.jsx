import React from 'react';
import { GlassCard } from '../components/common/GlassCard';
import { BarChart3, TrendingUp, DollarSign, Clock, Zap } from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';

export const Analytics = () => {
  const weeklyRevenueData = [
    { day: 'Mon', revenue: 14200, occupancy: 68 },
    { day: 'Tue', revenue: 16800, occupancy: 74 },
    { day: 'Wed', revenue: 15400, occupancy: 71 },
    { day: 'Thu', revenue: 18900, occupancy: 82 },
    { day: 'Fri', revenue: 24500, occupancy: 91 },
    { day: 'Sat', revenue: 29800, occupancy: 96 },
    { day: 'Sun', revenue: 27100, occupancy: 88 }
  ];

  const peakHourData = [
    { hour: '06:00', count: 12 },
    { hour: '08:00', count: 45 },
    { hour: '10:00', count: 88 },
    { hour: '12:00', count: 62 },
    { hour: '14:00', count: 54 },
    { hour: '16:00', count: 76 },
    { hour: '18:00', count: 95 },
    { hour: '20:00', count: 51 },
    { hour: '22:00', count: 24 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-app-text dark:text-white tracking-tight">
            Comprehensive Parking Analytics & Metrics
          </h2>
          <p className="text-xs text-app-subtext">Aggregated financial revenue trends, peak hour distribution, and occupancy metrics</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Revenue Trend */}
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-app-text dark:text-white">
              Weekly Revenue Analytics (₹)
            </h3>
            <span className="text-xs font-bold text-ocean">7-Day Multiplier</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyRevenueData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6E8E99" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6E8E99" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E4DF" opacity={0.5} />
                <XAxis dataKey="day" stroke="#6B7280" fontSize={11} />
                <YAxis stroke="#6B7280" fontSize={11} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" name="Revenue (₹)" stroke="#6E8E99" fill="url(#revGrad)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Peak Hours Bar Chart */}
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-app-text dark:text-white">
              Peak Parking Hour Distribution
            </h3>
            <span className="text-xs font-bold text-terracotta">Traffic Volume</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={peakHourData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E4DF" opacity={0.5} />
                <XAxis dataKey="hour" stroke="#6B7280" fontSize={11} />
                <YAxis stroke="#6B7280" fontSize={11} />
                <Tooltip />
                <Bar dataKey="count" name="Vehicles Checked In" fill="#B48767" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
