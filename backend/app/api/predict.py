from fastapi import APIRouter, UploadFile, File
from fastapi.responses import JSONResponse
import pandas as pd
import io
from app.ml.predict_model import predict_dataframe

router = APIRouter(prefix="/api", tags=["Prediction"])


REQUIRED_COLUMNS = [
    "age",
    "vehicle_age",
    "tenure_years",
    "premium_amount",
    "num_claims",
    "late_payments",
    "support_calls",
]


@router.post("/predict")
async def predict_csv(file: UploadFile = File(...)):
    """Accept multipart/form-data CSV, validate schema, run prediction, return JSON.

    Returns 400 with JSON {error, missing_columns} when input invalid.
    Always returns JSON and never crashes.
    """
    try:
        contents = await file.read()
        df = pd.read_csv(io.BytesIO(contents))
    except Exception as e:
        return JSONResponse(
            status_code=400,
            content={"error": "Unable to parse CSV file", "details": str(e)},
        )

    # Validate required columns exist in input CSV
    missing = [c for c in REQUIRED_COLUMNS if c not in df.columns]
    if missing:
        return JSONResponse(
            status_code=400,
            content={"error": "Invalid CSV format", "missing_columns": missing},
        )

    # At this point input has the required schema; run prediction
    try:
        out_df = predict_dataframe(df)
    except Exception as e:
        # Return informative JSON error without exposing internals
        return JSONResponse(
            status_code=500,
            content={"error": "Prediction failed", "details": str(e)},
        )

    # Convert DataFrame to JSON-serializable records
    try:
        records = out_df.to_dict(orient="records")
    except Exception as e:
        return JSONResponse(
            status_code=500,
            content={"error": "Failed to serialize predictions", "details": str(e)},
        )

    return JSONResponse(status_code=200, content={"status": "success", "predictions": records})
