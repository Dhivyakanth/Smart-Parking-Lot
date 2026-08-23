import React from 'react';
import { X, Bell, CheckCheck, Trash2, AlertTriangle, Info, Zap, Calendar } from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

export const NotificationDrawer = ({ isOpen, onClose }) => {
  const { notifications, markNotificationRead, clearAllNotifications } = useParking();

  if (!isOpen) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'OVERSTAY':
      case 'ALERT':
        return <AlertTriangle className="w-5 h-5 text-terracotta flex-shrink-0" />;
      case 'RESERVATION':
        return <Calendar className="w-5 h-5 text-clay flex-shrink-0" />;
      case 'INFO':
      case 'SUCCESS':
        return <Zap className="w-5 h-5 text-ocean flex-shrink-0" />;
      default:
        return <Info className="w-5 h-5 text-mist-dark flex-shrink-0" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-app-darkCard border-l border-app-border dark:border-app-darkBorder shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-app-border dark:border-app-darkBorder flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-ocean/10 text-ocean rounded-xl">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-lg text-app-text dark:text-white">Notifications Center</h2>
                <p className="text-xs text-app-subtext dark:text-gray-400">Real-time parking system alerts</p>
              </div>
            </div>

            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-white rounded-xl">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-3 custom-scrollbar">
            {notifications.length === 0 ? (
              <div className="text-center py-12">
                <Bell className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                <p className="font-bold text-gray-500 dark:text-gray-400">All clear!</p>
                <p className="text-xs text-gray-400 mt-1">No pending alerts or notifications.</p>
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => markNotificationRead(n.id)}
                  className={`
                    p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3
                    ${n.read 
                      ? 'bg-gray-50/60 dark:bg-gray-800/40 border-gray-100 dark:border-gray-800 text-gray-500' 
                      : 'bg-ocean-50/40 dark:bg-ocean-900/20 border-ocean/30 text-app-text dark:text-white shadow-sm'}
                  `}
                >
                  {getIcon(n.type)}
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold">{n.title}</h4>
                      <span className="text-[10px] text-gray-400">
                        {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-xs mt-1 text-app-subtext dark:text-gray-300 leading-relaxed">{n.message}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Actions */}
          {notifications.length > 0 && (
            <div className="p-4 border-t border-app-border dark:border-app-darkBorder flex items-center justify-between bg-gray-50 dark:bg-app-darkBg">
              <button
                onClick={clearAllNotifications}
                className="flex items-center gap-1.5 text-xs font-bold text-red-500 hover:text-red-700 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear All</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
