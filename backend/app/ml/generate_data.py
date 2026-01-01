import pandas as pd
import numpy as np
import os

np.random.seed(42)
N = 8000

data = {
    "age": np.random.randint(21, 70, N),
    "vehicle_age": np.random.randint(0, 15, N),
    "tenure_years": np.random.randint(1, 10, N),
    "premium_amount": np.random.randint(5000, 50000, N),
    "num_claims": np.random.randint(0, 6, N),
    "late_payments": np.random.randint(0, 5, N),
    "support_calls": np.random.randint(0, 10, N),
}

df = pd.DataFrame(data)

df["churn"] = (
    (df["premium_amount"] > 30000) |
    (df["num_claims"] >= 3) |
    (df["late_payments"] >= 2) |
    (df["support_calls"] >= 5) |
    ((df["tenure_years"] <= 2) & (df["premium_amount"] > 25000))
).astype(int)

os.makedirs("data", exist_ok=True)
df.to_csv("data/training_data.csv", index=False)

print("Synthetic training data generated")
