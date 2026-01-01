import joblib
import pandas as pd
from app.ml.preprocessing import preprocess_dataframe
from pathlib import Path
from typing import Optional

_model: Optional[object] = None

def _model_path() -> Path:
    return Path(__file__).resolve().parents[2] / "app" / "ml" / "model.pkl"

def load_model():
    global _model
    if _model is None:
        path = _model_path()
        if not path.exists():
            raise FileNotFoundError(f"Model not found at {path}. Train model first.")
        _model = joblib.load(path)
    return _model


def predict_dataframe(df: pd.DataFrame) -> pd.DataFrame:
    model = load_model()
    X = preprocess_dataframe(df)

    # Ensure X contains the features the model expects. Different trained
    # models may expect different columns; attempt to detect them.
    expected_features = None
    # sklearn API: feature_names_in_
    if hasattr(model, "feature_names_in_"):
        expected_features = list(model.feature_names_in_)
    else:
        # xgboost Booster-based models may expose feature names via get_booster
        try:
            booster = model.get_booster()
            if hasattr(booster, "feature_names") and booster.feature_names is not None:
                expected_features = list(booster.feature_names)
        except Exception:
            expected_features = None

    if expected_features is not None:
        missing = [c for c in expected_features if c not in X.columns]
        if missing:
            # Fill missing numeric features with 0 (safe default) to avoid failing prediction.
            for c in missing:
                X[c] = 0
        # Reorder columns to model expectation
        X = X[expected_features]

    preds = model.predict(X)
    out = df.copy()
    out["churn_prediction"] = preds.astype(int)
    return out
