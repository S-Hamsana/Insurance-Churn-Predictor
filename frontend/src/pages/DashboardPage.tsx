import React from 'react';
import { useData } from '../context/DataContext';

export const DashboardPage: React.FC = () => {
  const { predictions } = useData();

  const totalCustomers = predictions.length;
  const churnedCount = predictions.filter((p) => p.churn_prediction === 1).length;
  const churnRate =
    totalCustomers > 0 ? ((churnedCount / totalCustomers) * 100).toFixed(2) : '0.00';

  const stats = [
    {
      title: 'Total Customers',
      value: totalCustomers,
      icon: '👥',
      color: 'border-l-4 border-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Churn Risk',
      value: churnedCount,
      icon: '⚠️',
      color: 'border-l-4 border-red-600',
      bgColor: 'bg-red-50',
    },
    {
      title: 'Churn Rate',
      value: `${churnRate}%`,
      icon: '📊',
      color: 'border-l-4 border-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      title: 'Retention Rate',
      value: `${(100 - parseFloat(churnRate)).toFixed(2)}%`,
      icon: '✅',
      color: 'border-l-4 border-green-600',
      bgColor: 'bg-green-50',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-2 font-medium">
          Overview of customer churn predictions
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className={`card ${stat.color} ${stat.bgColor}`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-600 text-sm font-semibold">
                  {stat.title}
                </p>
                <p className="text-4xl font-bold text-slate-900 mt-3">
                  {stat.value}
                </p>
              </div>
              <span className="text-3xl">{stat.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Info */}
      <div className="card border-0">
        <h2 className="text-xl font-semibold text-slate-900 mb-6">
          Getting Started
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              step: '1',
              title: 'Upload Your Data',
              description: 'Upload your customer CSV file in the "Upload CSV" section'
            },
            {
              step: '2',
              title: 'Process Predictions',
              description: 'Wait for the ML model to process predictions'
            },
            {
              step: '3',
              title: 'View Results',
              description: 'View detailed predictions in the "Predictions" table'
            },
            {
              step: '4',
              title: 'Analyze Trends',
              description: 'Analyze trends and patterns in the "Analytics" dashboard'
            },
          ].map((item, idx) => (
            <div key={idx} className="p-4 border border-slate-200 rounded-lg hover:border-blue-400 transition-colors">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-slate-600 text-sm mt-1">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Data Status */}
      <div className={`card border-0 ${totalCustomers === 0 ? 'bg-yellow-50 border-l-4 border-yellow-600' : 'bg-green-50 border-l-4 border-green-600'}`}>
        <p className={totalCustomers === 0 ? 'text-yellow-800 font-medium' : 'text-green-800 font-medium'}>
          {totalCustomers === 0 ? (
            <span>
              ⚠️ No data loaded yet. Upload a CSV file to get started.
            </span>
          ) : (
            <span>
              ✓ Successfully loaded {totalCustomers} customer records
            </span>
          )}
        </p>
      </div>
    </div>
  );
};
