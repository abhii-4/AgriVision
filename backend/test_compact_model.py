
import os
import joblib
import numpy as np
import pandas as pd

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

original = joblib.load(
    os.path.join(BASE_DIR, "crop_disease_model.pkl")
)

compact = np.load(
    os.path.join(BASE_DIR, "crop_disease_model_compact.npz"),
    allow_pickle=True
)

rng = np.random.default_rng(42)

X = pd.DataFrame(
    rng.random((100, original.n_features_in_)),
    columns=original.feature_names_in_
)

print("Testing original model predictions...")

original_predictions = original.predict(X)
original_probabilities = original.predict_proba(X)

print("Testing compact model conversion...")

def compact_predict_proba(X):
    X = np.asarray(X, dtype=np.float64)

    votes = np.zeros(
        (len(X), len(compact["classes"])),
        dtype=np.float64
    )

    left = compact["children_left"]
    right = compact["children_right"]
    features = compact["features"]
    thresholds = compact["thresholds"]
    leaf_classes = compact["leaf_classes"]
    offsets = compact["tree_offsets"]

    for tree_index, start in enumerate(offsets):
        for row_index, row in enumerate(X):
            node = int(start)

            while left[node] != -1:
                feature = features[node]

                if row[feature] <= thresholds[node]:
                    node = int(start) + int(left[node])
                else:
                    node = int(start) + int(right[node])

            class_index = int(leaf_classes[node])
            votes[row_index, class_index] += 1

    return votes / len(offsets)


compact_probabilities = compact_predict_proba(X)

compact_predictions = compact["classes"][
    np.argmax(compact_probabilities, axis=1)
]

print("\nRESULTS")

print(
    "Predictions identical:",
    np.array_equal(original_predictions, compact_predictions)
)

print(
    "Probabilities identical:",
    np.allclose(
        original_probabilities,
        compact_probabilities,
        rtol=0,
        atol=1e-12
    )
)

print(
    "Maximum probability difference:",
    np.max(np.abs(original_probabilities - compact_probabilities))
)
