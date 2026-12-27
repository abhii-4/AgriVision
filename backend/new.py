import joblib
from pathlib import Path

print("Starting model inspection...", flush=True)

BASE_DIR = Path(__file__).resolve().parent
model_path = BASE_DIR / "crop_disease_model.pkl"

print("Model path:", model_path, flush=True)
print("File exists:", model_path.exists(), flush=True)

print("Loading model. Please wait...", flush=True)

model = joblib.load(model_path)

import numpy as np

for i, estimator in enumerate(model.estimators_):
    tree = estimator.tree_

    if (
        tree.children_left.min() < np.iinfo(np.int32).min
        or tree.children_left.max() > np.iinfo(np.int32).max
        or tree.children_right.min() < np.iinfo(np.int32).min
        or tree.children_right.max() > np.iinfo(np.int32).max
        or tree.feature.max() > np.iinfo(np.int32).max
    ):
        print("Tree cannot safely use int32:", i)
        break
else:
    print("All tree structures can safely use int32.")