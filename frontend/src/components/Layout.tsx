import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm">
      <div className="px-6 py-4">
        <h1 className="text-2xl font-semibold text-slate-900">
          Insurance Churn Prediction System
        </h1>
      </div>
    </nav>
  );
};

interface SidebarProps {
  activeItem: string;
  onNavigate: (item: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeItem, onNavigate }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'upload', label: 'Upload CSV', icon: '📤' },
    { id: 'predictions', label: 'Predictions', icon: '🔮' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
  ];

  return (
    <aside className="hidden md:flex md:w-64 bg-white border-r border-slate-200 flex-col shadow-sm">
      {/* Logo/Brand Section */}
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">IC</span>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Insurance</h2>
            <p className="text-xs text-slate-500">Churn Prediction</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-3">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all font-semibold flex items-center space-x-3 ${
              activeItem === item.id
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-200 bg-slate-50 rounded-lg m-4">
        <p className="text-xs text-slate-600 text-center font-medium">
          XGBoost ML Model
        </p>
      </div>
    </aside>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-4 shadow-sm">
      <div className="px-6 text-center text-sm text-slate-600 font-medium">
        XGBoost-Based Insurance Churn Prediction System
      </div>
    </footer>
  );
};
