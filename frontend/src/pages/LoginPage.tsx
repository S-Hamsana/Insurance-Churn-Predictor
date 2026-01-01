import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo Placeholder */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-full mb-6 shadow-lg">
            <span className="text-3xl text-white font-bold">IC</span>
          </div>
          <h1 className="text-4xl font-semibold text-slate-900 mb-2">
            Insurance Churn
          </h1>
          <p className="text-slate-600 font-medium text-lg">Admin Dashboard</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-lg shadow-lg p-10 border border-slate-200">
          <h2 className="text-2xl font-semibold text-slate-900 mb-8">
            Admin Login
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-3">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@insurance.com"
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-3">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-field"
                required
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full py-3 font-semibold text-lg mt-8 hover:shadow-lg"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-200">
            <p className="text-xs text-slate-600 text-center font-medium">
              Demo credentials: any email & password
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-10">
          <p className="text-sm text-slate-600 font-medium">
            XGBoost-Based Insurance Churn Prediction System
          </p>
        </div>
      </div>
    </div>
  );
};
