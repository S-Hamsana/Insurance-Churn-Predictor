#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
if [ -z "${VIRTUAL_ENV:-}" ]; then
  echo "Warning: not inside virtualenv. It's recommended to create one."
fi

if [ ! -f app/ml/model.pkl ]; then
  echo "Model not found, training a new one..."
  python -m app.ml.train_model
fi

exec uvicorn app.main:app --reload
