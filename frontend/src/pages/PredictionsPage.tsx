import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';

export const PredictionsPage: React.FC = () => {
  const { predictions } = useData();
  const [searchId, setSearchId] = useState('');
  const [showChurnedOnly, setShowChurnedOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter and search logic
  const filteredPredictions = useMemo(() => {
    let filtered = predictions;

    if (showChurnedOnly) {
      filtered = filtered.filter((p) => p.churn_prediction === 1);
    }

    if (searchId.trim()) {
      filtered = filtered.filter((p) =>
        p.customer_id.toLowerCase().includes(searchId.toLowerCase())
      );
    }

    return filtered;
  }, [predictions, showChurnedOnly, searchId]);

  // Pagination logic
  const totalPages = Math.ceil(filteredPredictions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPredictions = filteredPredictions.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  if (predictions.length === 0) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Predictions</h1>
          <p className="text-slate-600 mt-2 font-medium">View churn prediction results</p>
        </div>

        <div className="card bg-yellow-50 border-l-4 border-yellow-600">
          <p className="text-yellow-900 font-medium">
            ⚠️ No predictions available. Please upload a CSV file to get started.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Predictions</h1>
        <p className="text-slate-600 mt-2 font-medium">
          {filteredPredictions.length} customer{filteredPredictions.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Controls */}
      <div className="card border-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Search */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Search by Customer ID
            </label>
            <input
              type="text"
              placeholder="e.g., CUST123"
              value={searchId}
              onChange={(e) => {
                setSearchId(e.target.value);
                setCurrentPage(1);
              }}
              className="input-field"
            />
          </div>

          {/* Filter */}
          <div className="flex items-end">
            <label className="flex items-center space-x-3 cursor-pointer hover:text-blue-600 transition-colors">
              <input
                type="checkbox"
                checked={showChurnedOnly}
                onChange={(e) => {
                  setShowChurnedOnly(e.target.checked);
                  setCurrentPage(1);
                }}
                className="w-5 h-5 cursor-pointer accent-blue-600"
              />
              <span className="text-sm font-semibold text-slate-900">
                Show Only Churned Customers
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card border-0 overflow-x-auto">
        {paginatedPredictions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-600 font-medium">No results found</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200">
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                  Customer ID
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                  Age
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                  Vehicle Type
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                  Policy Package
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                  Premium
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                  Tenure (years)
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                  Prediction
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedPredictions.map((pred, index) => (
                <tr
                  key={index}
                  className={`border-b border-slate-200 hover:bg-slate-50 transition-colors ${
                    pred.churn_prediction === 1 ? 'bg-red-50' : ''
                  }`}
                >
                  <td className="px-6 py-4 text-sm font-semibold text-slate-900">
                    {pred.customer_id}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-700">
                    {pred.age}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-700">
                    {pred.vehicle_type}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-700">
                    {pred.policy_package}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-700 font-medium">
                    ${pred.premium_amount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-700 font-medium">
                    {pred.tenure_years}
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold">
                    {pred.churn_prediction === 0 ? (
                      <span className="badge-success">
                        ✓ Renew
                      </span>
                    ) : (
                      <span className="badge-danger">
                        ⚠️ Churn
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="card border-0 flex items-center justify-between">
          <div className="text-sm text-slate-600 font-medium">
            Page {currentPage} of {totalPages} ({filteredPredictions.length} total)
          </div>

          <div className="flex space-x-3">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                currentPage === 1
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'btn-secondary hover:shadow-md'
              }`}
            >
              ← Previous
            </button>

            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                currentPage === totalPages
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'btn-secondary hover:shadow-md'
              }`}
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
