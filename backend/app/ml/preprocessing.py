import pandas as pd

# For compatibility with the frontend CSV format we train and predict
# using a consistent minimal feature set present in training data and
# provided by the uploader: age, premium_amount, tenure_years.
FEATURE_COLUMNS = [
    "age",
    "premium_amount",
    "tenure_years",
]


def preprocess_dataframe(df: pd.DataFrame) -> pd.DataFrame:
    # Work on a copy to avoid mutating caller data
    df = df.copy()

    # Ensure required columns exist
    missing = [col for col in FEATURE_COLUMNS if col not in df.columns]
    if missing:
        raise ValueError(f"Missing columns: {missing}")

    # Coerce numeric columns
    for col in FEATURE_COLUMNS:
        df[col] = pd.to_numeric(df[col], errors="coerce")

    # Fill or drop missing values as sensible default (simple approach)
    if df[FEATURE_COLUMNS].isnull().any().any():
        df[FEATURE_COLUMNS] = df[FEATURE_COLUMNS].fillna(df[FEATURE_COLUMNS].median())

    return df[FEATURE_COLUMNS]
