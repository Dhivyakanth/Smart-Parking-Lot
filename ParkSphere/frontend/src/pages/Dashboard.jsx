import React from 'react';
import { 
  Car, 
  CheckCircle, 
  Clock, 
  CalendarCheck, 
  IndianRupee, 
  TrendingUp, 
  PlusCircle, 
  LogOut,
  MapPin,
  Sparkles,
  Zap
} from 'lucide-react';
import { StatCard } from '../components/common/StatCard';
import { GlassCard } from '../components/common/GlassCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { LiveDurationBadge } from '../components/vehicle/LiveDurationBadge';
import { useParking } from '../context/ParkingContext';
import { useNavigate } from 'react-router-dom';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

export const Dashboard = ({ onOpenEntryModal, onOpenExitModal }) => {
  const { slots, activeVehicles, history, reservations } = useParking();
  const navigate = useNavigate();

  // Metrics computation
  const totalSlotsCount = slots.length;
  const availableSlotsCount = slots.filter(s => s.status === 'Available').length;
  const occupiedSlotsCount = slots.filter(s => s.status === 'Occupied').length;
  const reservedSlotsCount = slots.filter(s => s.status === 'Reserved').length;

  const occupancyRate = Math.round(((occupiedSlotsCount + reservedSlotsCount) / totalSlotsCount) * 100);

  // Revenue computations
  const todayRevenue = history.reduce((sum, h) => sum + h.totalFee, 0) + 540; // Base + seed today
  const monthlyRevenue = todayRevenue + 45200;

  // Chart data: Vehicle Type Pie
  const vehicleTypeCounts = {
    Car: activeVehicles.filter(v => v.vehicleType === 'Car').length + 5,
    SUV: activeVehicles.filter(v => v.vehicleType === 'SUV').length + 3,
    Bike: activeVehicles.filter(v => v.vehicleType === 'Bike').length + 4,
    EV: activeVehicles.filter(v => v.vehicleType === 'EV').length + 2,
    Others: 3
  };

  const pieData = [
    { name: 'Car', value: vehicleTypeCounts.Car, color: '#6E8E99' },
    { name: 'SUV', value: vehicleTypeCounts.SUV, color: '#B48767' },
    { name: 'Bike', value: vehicleTypeCounts.Bike, color: '#B7C8D1' },
    { name: 'EV', value: vehicleTypeCounts.EV, color: '#C2A392' },
    { name: 'Others', value: vehicleTypeCounts.Others, color: '#D4CCC1' }
  ];

  // Hourly trend mock
  const hourlyRevenueData = [
    { time: '08:00', revenue: 450, occupancy: 35 },
    { time: '10:00', revenue: 1200, occupancy: 82 },
    { time: '12:00', revenue: 980, occupancy: 65 },
    { time: '14:00', revenue: 850, occupancy: 58 },
    { time: '16:00', revenue: 1100, occupancy: 74 },
    { time: '18:00', revenue: 1450, occupancy: 89 },
    { time: '20:00', revenue: 920, occupancy: 60 }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner / Hero Welcome */}
      <div className="bg-sidebar-gradient rounded-3xl p-6 lg:p-8 text-white shadow-saas-lg flex flex-wrap items-center justify-between gap-6 relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider text-sand">
            ParkSphere AI Live Operating Hub
          </span>
          <h2 className="text-2xl lg:text-3xl font-black tracking-tight mt-3">
            Intelligent Smart Parking Management
          </h2>
          <p className="text-xs lg:text-sm text-white/85 mt-2 leading-relaxed font-medium">
            Real-time occupancy tracking, AI demand forecasting, EV charging management, and digital ticketing console.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-5">
            <button
              onClick={onOpenEntryModal}
              className="px-5 py-2.5 bg-white text-ocean-700 hover:bg-terracotta hover:text-white rounded-xl text-xs font-bold shadow-md transition-all duration-200 flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Register New Entry</span>
            </button>

            <button
              onClick={() => navigate('/map')}
              className="px-5 py-2.5 bg-white/15 hover:bg-white/25 text-white border border-white/30 rounded-xl text-xs font-bold backdrop-blur-md transition-all flex items-center gap-2"
            >
              <MapPin className="w-4 h-4" />
              <span>Explore Visual Map</span>
            </button>
          </div>
        </div>

        {/* Live Gauge Widget */}
        <div className="relative z-10 p-5 bg-white/15 backdrop-blur-md rounded-2xl border border-white/20 text-center min-w-[200px]">
          <p className="text-xs font-bold uppercase tracking-wider text-white/80">Live Occupancy Rate</p>
          <div className="text-4xl font-black text-white mt-1">{occupancyRate}%</div>
          <p className="text-[11px] text-white/90 mt-1">
            {occupiedSlotsCount + reservedSlotsCount} of {totalSlotsCount} Slots Occupied
          </p>
          <div className="w-full h-2 bg-white/20 rounded-full mt-3 overflow-hidden">
            <div 
              className="h-full bg-sand rounded-full transition-all duration-500" 
              style={{ width: `${occupancyRate}%` }} 
            />
          </div>
        </div>
      </div>

      {/* KPI Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Parking Slots"
          value={totalSlotsCount}
          subtext="Configured Capacity"
          icon={Car}
          color="#6E8E99"
        />
        <StatCard
          title="Available Slots"
          value={availableSlotsCount}
          subtext="Ready for Parking"
          icon={CheckCircle}
          color="#6E8E99"
          trend="+4 open"
        />
        <StatCard
          title="Occupied Slots"
          value={occupiedSlotsCount}
          subtext="Active Parked Vehicles"
          icon={Clock}
          color="#B48767"
        />
        <StatCard
          title="Reserved Slots"
          value={reservedSlotsCount}
          subtext="30-min Auto Release Hold"
          icon={CalendarCheck}
          color="#C2A392"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Today's Vehicles"
          value={activeVehicles.length + history.length}
          subtext="Total Entries Processed"
          icon={Car}
          color="#B7C8D1"
          trend="+18%"
        />
        <StatCard
          title="Today's Revenue"
          value={`₹${todayRevenue.toLocaleString('en-IN')}`}
          subtext="Live Gross Revenue"
          icon={IndianRupee}
          color="#B48767"
          trend="+12.4%"
        />
        <StatCard
          title="Monthly Revenue"
          value={`₹${monthlyRevenue.toLocaleString('en-IN')}`}
          subtext="Current Month Aggregate"
          icon={TrendingUp}
          color="#6E8E99"
          trend="+22.1%"
        />
        <StatCard
          title="Active EV Charging"
          value={slots.filter(s => s.isEVCharging && s.status === 'Occupied').length + 1}
          subtext="Fast DC Stations Active"
          icon={Zap}
          color="#C2A392"
        />
      </div>

      {/* Main Charts & Recent Entries Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Revenue & Occupancy Trend */}
        <GlassCard className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-app-text dark:text-white">
                Today's Parking Revenue & Occupancy Trend
              </h3>
              <p className="text-xs text-app-subtext">Real-time hourly breakdown</p>
            </div>
            <span className="text-xs font-bold text-ocean px-3 py-1 bg-ocean/10 rounded-xl">
              Live Hourly Feed
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyRevenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="dashRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6E8E99" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6E8E99" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#6B7280" fontSize={11} tickLine={false} />
                <YAxis stroke="#6B7280" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    borderRadius: '16px', 
                    border: '1px solid #E8E4DF' 
                  }} 
                />
                <Area type="monotone" dataKey="revenue" name="Revenue (₹)" stroke="#6E8E99" fillOpacity={1} fill="url(#dashRev)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Right Col: Vehicle Distribution Pie Chart */}
        <GlassCard className="space-y-4">
          <div>
            <h3 className="text-base font-extrabold text-app-text dark:text-white">
              Vehicle Distribution
            </h3>
            <p className="text-xs text-app-subtext">Active & Today's Vehicle Mix</p>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={pieData} 
                  cx="50%" 
                  cy="50%" 
                  innerRadius={50} 
                  outerRadius={75} 
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Custom Legend */}
          <div className="grid grid-cols-2 gap-2 text-xs font-bold">
            {pieData.map(item => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-app-text dark:text-gray-300">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Active Parked Vehicles Recent List */}
      <GlassCard className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold text-app-text dark:text-white">
              Currently Parked Active Vehicles
            </h3>
            <p className="text-xs text-app-subtext">Real-time live ticking duration & slot status</p>
          </div>

          <button
            onClick={() => navigate('/active')}
            className="text-xs font-bold text-ocean hover:text-terracotta transition-colors"
          >
            View All ({activeVehicles.length}) →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-app-border dark:border-app-darkBorder text-app-subtext uppercase font-extrabold">
                <th className="pb-3 px-2">Vehicle #</th>
                <th className="pb-3 px-2">Owner Name</th>
                <th className="pb-3 px-2">Type</th>
                <th className="pb-3 px-2">Slot</th>
                <th className="pb-3 px-2">Duration & Est. Fee</th>
                <th className="pb-3 px-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-app-border dark:divide-app-darkBorder">
              {activeVehicles.slice(0, 5).map((v) => (
                <tr key={v.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                  <td className="py-3 px-2 font-black text-app-text dark:text-white">{v.vehicleNumber}</td>
                  <td className="py-3 px-2 font-medium text-app-text dark:text-gray-200">{v.ownerName}</td>
                  <td className="py-3 px-2 font-bold text-ocean">{v.vehicleType}</td>
                  <td className="py-3 px-2">
                    <span className="px-2.5 py-1 bg-ocean/15 text-ocean font-extrabold rounded-lg">
                      {v.slotNumber}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <LiveDurationBadge entryTime={v.entryTime} vehicleType={v.vehicleType} />
                  </td>
                  <td className="py-3 px-2 text-right">
                    <button
                      onClick={() => onOpenExitModal(v.id)}
                      className="px-3 py-1.5 bg-terracotta text-white rounded-lg font-bold text-[11px] hover:bg-ocean transition-colors shadow-sm"
                    >
                      Checkout
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};
