import React, { createContext, useState, useContext } from 'react';

interface PredictionData {
  customer_id: string;
  age: number;
  vehicle_type: string;
  policy_package: string;
  premium_amount: number;
  tenure_years: number;
  churn_prediction: number;
}

interface DataContextType {
  predictions: PredictionData[];
  setPredictions: (data: PredictionData[]) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [predictions, setPredictions] = useState<PredictionData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const value = {
    predictions,
    setPredictions,
    loading,
    setLoading,
    error,
    setError,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
