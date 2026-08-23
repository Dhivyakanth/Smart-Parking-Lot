import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ParkingProvider } from './context/ParkingContext';

import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { NotificationDrawer } from './components/layout/NotificationDrawer';
import { VehicleEntryModal } from './components/vehicle/VehicleEntryModal';
import { VehicleExitModal } from './components/vehicle/VehicleExitModal';
import { QRTicketModal } from './components/vehicle/QRTicketModal';

import { Dashboard } from './pages/Dashboard';
import { VehicleEntry } from './pages/VehicleEntry';
import { ActiveVehicles } from './pages/ActiveVehicles';
import { ParkingMap } from './pages/ParkingMap';
import { History } from './pages/History';
import { Reservations } from './pages/Reservations';
import { Analytics } from './pages/Analytics';
import { AIPrediction } from './pages/AIPrediction';
import { Heatmap } from './pages/Heatmap';
import { EVCharging } from './pages/EVCharging';
import { AdminSettings } from './pages/AdminSettings';
import { Profile } from './pages/Profile';
import { Login } from './pages/Login';
import { Register } from './pages/Register';

const MainLayout = () => {
  const { user, initializing } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifDrawerOpen, setNotifDrawerOpen] = useState(false);
  const [entryModalOpen, setEntryModalOpen] = useState(false);
  const [exitModalOpen, setExitModalOpen] = useState(false);
  const [exitSelectedId, setExitSelectedId] = useState(null);

  const [ticketVehicle, setTicketVehicle] = useState(null);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);

  if (initializing) {
    return (
      <div className="min-h-screen bg-app-bg dark:bg-app-darkBg flex items-center justify-center">
        <div className="animate-pulse text-xs font-bold text-app-subtext">Restoring session…</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleOpenExitWithId = (vehicleId) => {
    setExitSelectedId(vehicleId);
    setExitModalOpen(true);
  };

  const handleVehicleCreated = (vehicle) => {
    setTicketVehicle(vehicle);
    setTicketModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-app-bg dark:bg-app-darkBg text-app-text dark:text-gray-100 flex transition-colors">
      {/* Sidebar Navigation */}
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <Navbar 
          setMobileOpen={setMobileOpen}
          onOpenNotificationDrawer={() => setNotifDrawerOpen(true)}
          onOpenEntryModal={() => setEntryModalOpen(true)}
          onOpenExitModal={() => handleOpenExitWithId(null)}
        />

        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          <Routes>
            <Route path="/" element={<Dashboard onOpenEntryModal={() => setEntryModalOpen(true)} onOpenExitModal={handleOpenExitWithId} />} />
            <Route path="/entry" element={<VehicleEntry />} />
            <Route path="/active" element={<ActiveVehicles onOpenExitModal={handleOpenExitWithId} />} />
            <Route path="/map" element={<ParkingMap onOpenExitModal={handleOpenExitWithId} />} />
            <Route path="/history" element={<History />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/ai-prediction" element={<AIPrediction />} />
            <Route path="/heatmap" element={<Heatmap />} />
            <Route path="/ev-charging" element={<EVCharging />} />
            <Route path="/settings" element={<AdminSettings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      {/* Slide-out Drawers & Modals */}
      <NotificationDrawer 
        isOpen={notifDrawerOpen} 
        onClose={() => setNotifDrawerOpen(false)} 
      />

      <VehicleEntryModal
        isOpen={entryModalOpen}
        onClose={() => setEntryModalOpen(false)}
        onVehicleCreated={handleVehicleCreated}
      />

      <VehicleExitModal
        isOpen={exitModalOpen}
        onClose={() => setExitModalOpen(false)}
        selectedVehicleId={exitSelectedId}
      />

      <QRTicketModal
        vehicle={ticketVehicle}
        isOpen={ticketModalOpen}
        onClose={() => setTicketModalOpen(false)}
      />
    </div>
  );
};

export function App() {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider>
          <ParkingProvider>
            <Toaster 
              position="top-right"
              toastOptions={{
                style: {
                  background: '#2F2F2F',
                  color: '#FFFFFF',
                  borderRadius: '16px',
                  fontSize: '12px',
                  fontWeight: '600'
                }
              }}
            />
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/*" element={<MainLayout />} />
            </Routes>
          </ParkingProvider>
        </ThemeProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
