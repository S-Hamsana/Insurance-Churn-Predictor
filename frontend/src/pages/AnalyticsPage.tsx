import React, { useMemo } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useData } from '../context/DataContext';

export const AnalyticsPage: React.FC = () => {
  const { predictions } = useData();

  // Prepare data for charts
  const chartData = useMemo(() => {
    // 1. Churn vs Non-Churn ratio
    const churnCount = predictions.filter((p) => p.churn_prediction === 1).length;
    const nonChurnCount = predictions.length - churnCount;

    const churnRatioData = [
      { name: 'Will Churn', value: churnCount, color: '#ef4444' },
      { name: 'Will Renew', value: nonChurnCount, color: '#10b981' },
    ];

    // 2. Churn by policy package
    const churnByPackage = predictions.reduce(
      (acc, p) => {
        const existing = acc.find((item) => item.package === p.policy_package);
        if (existing) {
          existing.churn += p.churn_prediction;
          existing.total += 1;
        } else {
          acc.push({
            package: p.policy_package,
            churn: p.churn_prediction,
            total: 1,
          });
        }
        return acc;
      },
      [] as Array<{ package: string; churn: number; total: number }>
    );

    const packageData = churnByPackage.map((item) => ({
      package: item.package,
      'Churn Rate': parseFloat(((item.churn / item.total) * 100).toFixed(1)),
      'Count': item.total,
    }));

    // 3. Churn by vehicle type
    const churnByVehicle = predictions.reduce(
      (acc, p) => {
        const existing = acc.find((item) => item.type === p.vehicle_type);
        if (existing) {
          existing.churn += p.churn_prediction;
          existing.total += 1;
        } else {
          acc.push({
            type: p.vehicle_type,
            churn: p.churn_prediction,
            total: 1,
          });
        }
        return acc;
      },
      [] as Array<{ type: string; churn: number; total: number }>
    );

    const vehicleData = churnByVehicle.map((item) => ({
      vehicle: item.type,
      'Churn Rate': parseFloat(((item.churn / item.total) * 100).toFixed(1)),
      'Count': item.total,
    }));

    return { churnRatioData, packageData, vehicleData };
  }, [predictions]);

  if (predictions.length === 0) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Analytics</h1>
          <p className="text-slate-600 mt-2 font-medium">Customer churn analysis and insights</p>
        </div>

        <div className="card bg-yellow-50 border-l-4 border-yellow-600">
          <p className="text-yellow-900 font-medium">
            ⚠️ No data to display. Please upload a CSV file to generate analytics.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Analytics</h1>
        <p className="text-slate-600 mt-2 font-medium">
          Customer churn analysis and insights ({predictions.length} customers)
        </p>
      </div>

      {/* Churn Ratio Pie Chart */}
      <div className="card border-0">
        <h2 className="text-xl font-semibold text-slate-900 mb-6">
          Churn vs Renewal Ratio
        </h2>
        <div className="flex justify-center">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData.churnRatioData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value, percent }) =>
                  `${name}: ${value} (${((percent ?? 0) * 100).toFixed(1)}%)`
                }
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.churnRatioData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Churn by Policy Package */}
      <div className="card border-0">
        <h2 className="text-xl font-semibold text-slate-900 mb-6">
          Churn Rate by Policy Package
        </h2>
        <div className="w-full">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData.packageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="package" />
              <YAxis label={{ value: 'Churn Rate (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Churn Rate" fill="#ef4444" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Churn by Vehicle Type */}
      <div className="card border-0">
        <h2 className="text-xl font-semibold text-slate-900 mb-6">
          Churn Rate by Vehicle Type
        </h2>
        <div className="w-full">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData.vehicleData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="vehicle" />
              <YAxis label={{ value: 'Churn Rate (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Churn Rate" fill="#f59e0b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card border-l-4 border-blue-600">
          <p className="text-slate-600 text-sm font-semibold">Total Customers</p>
          <p className="text-4xl font-bold text-slate-900 mt-3">
            {predictions.length}
          </p>
        </div>

        <div className="card border-l-4 border-red-600">
          <p className="text-slate-600 text-sm font-semibold">Churn Count</p>
          <p className="text-4xl font-bold text-red-600 mt-3">
            {predictions.filter((p) => p.churn_prediction === 1).length}
          </p>
        </div>

        <div className="card border-l-4 border-green-600">
          <p className="text-slate-600 text-sm font-semibold">Overall Churn Rate</p>
          <p className="text-4xl font-bold text-green-600 mt-3">
            {(
              (predictions.filter((p) => p.churn_prediction === 1).length /
                predictions.length) *
              100
            ).toFixed(1)}
            %
          </p>
        </div>
      </div>
    </div>
  );
};
