import axios from 'axios';
import type { AxiosInstance } from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  // increase timeout to prevent frontend timeouts on slower machines
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface PredictionRequest {
  file: File;
}

export interface PredictionResponse {
  predictions: {
    customer_id: string;
    churn_prediction: number;
  }[];
}

export const uploadCSVForPrediction = async (file: File): Promise<PredictionResponse> => {
  const formData = new FormData();
  formData.append('file', file);
  try {
    const response = await apiClient.post<PredictionResponse>('/api/predict', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (err: any) {
    // Surface backend validation errors clearly
    if (err?.response?.data) {
      const data = err.response.data;
      if (data.missing_columns) {
        const msg = `Invalid CSV format. Missing columns: ${data.missing_columns.join(', ')}`;
        const e: any = new Error(msg);
        e.missingColumns = data.missing_columns;
        throw e;
      }
      if (data.error) {
        throw new Error(data.error + (data.details ? `: ${data.details}` : ''));
      }
    }
    throw err;
  }
};

export default apiClient;
