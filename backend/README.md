# Backend - Insurance Churn Prediction

This folder contains a minimal FastAPI backend for training and serving an ML model for insurance churn prediction.

Quick start (recommended inside a virtual environment):

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
# Train a model (writes app/ml/model.pkl)
python -m app.ml.train_model
# Start server
uvicorn app.main:app --reload
```

API:
- POST `/api/predict` - multipart/form-data with a CSV file; returns predictions as JSON.
