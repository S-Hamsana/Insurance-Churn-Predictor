import React, { useState } from 'react';
import { uploadCSVForPrediction } from '../services/api';
import { useData } from '../context/DataContext';

export const UploadPage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const { setPredictions, setLoading, loading, error, setError } = useData();

  const handleFile = (selectedFile: File) => {
    if (selectedFile.type === 'text/csv') {
      setFile(selectedFile);
      setError(null);
    } else {
      setError('Please select a valid CSV file');
      setFile(null);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file first');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await uploadCSVForPrediction(file);
      setPredictions(response.predictions);
      setFile(null);
    } catch (err) {
      // Show backend validation messages (missing columns) clearly
      const anyErr = err as any;
      if (anyErr?.missingColumns) {
        setError(`Invalid CSV format. Missing columns: ${anyErr.missingColumns.join(', ')}`);
      } else if (anyErr?.message) {
        setError(anyErr.message);
      } else {
        setError('Failed to upload file. Make sure the backend is running at http://127.0.0.1:8000');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-280px)] py-12">
      {/* Centered container */}
      <div className="w-full max-w-2xl space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-semibold text-slate-900">Upload CSV</h1>
          <p className="text-slate-600 mt-3 text-lg font-medium">
            Upload customer policy data for churn prediction
          </p>
        </div>

        {/* Upload Area */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`card border-2 border-dashed cursor-pointer transition-all ${
            dragActive 
              ? 'border-blue-600 bg-blue-50 shadow-md' 
              : 'border-slate-300 hover:border-blue-400'
          }`}
        >
          <div className="text-center py-16">
            <div className="text-6xl mb-6">📁</div>
            <h3 className="text-2xl font-semibold text-slate-900 mb-3">
              Drag and drop your CSV file
            </h3>
            <p className="text-slate-600 mb-8 font-medium">or click to select</p>

            <input
              type="file"
              accept=".csv"
              onChange={(e) => e.target.files && handleFile(e.target.files[0])}
              className="hidden"
              id="file-input"
            />

            <label
              htmlFor="file-input"
              className="btn-secondary cursor-pointer inline-block px-6 py-3"
            >
              Browse Files
            </label>
          </div>
        </div>

        {/* Selected File */}
        {file && (
          <div className="card bg-green-50 border-l-4 border-green-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 font-semibold">Selected file</p>
                <p className="text-lg font-semibold text-slate-900 mt-2">
                  {file.name}
                </p>
                <p className="text-sm text-slate-600 mt-2 font-medium">
                  {(file.size / 1024).toFixed(2)} KB
                </p>
              </div>
              <span className="text-4xl">✓</span>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="card bg-red-50 border-l-4 border-red-600">
            <p className="text-red-900 font-medium">
              <span className="font-semibold">Error:</span> {error}
            </p>
          </div>
        )}

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          disabled={!file || loading}
          className={`btn-primary w-full py-4 font-semibold text-lg rounded-lg transition-all ${
            !file || loading ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg'
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <span className="animate-spin mr-3 text-xl">⏳</span>
              Processing...
            </span>
          ) : (
            'Upload & Get Predictions'
          )}
        </button>

        {/* Requirements */}
        <div className="card bg-slate-50 border-0">
          <h3 className="font-semibold text-slate-900 mb-4 text-lg">CSV File Format</h3>
          <p className="text-slate-700 mb-4 font-medium">
            Your CSV file should include the following columns:
          </p>
          <ul className="text-slate-700 space-y-2 list-disc list-inside font-medium">
            <li>customer_id</li>
            <li>age</li>
            <li>vehicle_type</li>
            <li>policy_package</li>
            <li>premium_amount</li>
            <li>tenure_years</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
