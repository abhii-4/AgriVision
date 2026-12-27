
import os
import joblib
import numpy as np

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "crop_disease_model.pkl")
OUTPUT_PATH = os.path.join(BASE_DIR, "crop_disease_model_compact.npz")

print("Loading original model...")
model = joblib.load(MODEL_PATH)

print("Converting decision trees...")

children_left = []
children_right = []
features = []
thresholds = []
leaf_classes = []
tree_offsets = []

offset = 0

for i, estimator in enumerate(model.estimators_):
    tree = estimator.tree_

    left = tree.children_left.astype(np.int32)
    right = tree.children_right.astype(np.int32)
    feature = tree.feature.astype(np.int32)
    threshold = tree.threshold.astype(np.float64)

    leaf_mask = left == -1

    classes = np.full(tree.node_count, 255, dtype=np.uint8)
    classes[leaf_mask] = np.argmax(
        tree.value[leaf_mask, 0, :],
        axis=1
    ).astype(np.uint8)

    children_left.append(left)
    children_right.append(right)
    features.append(feature)
    thresholds.append(threshold)
    leaf_classes.append(classes)

    tree_offsets.append(offset)
    offset += tree.node_count

    print(f"Tree {i + 1}/{len(model.estimators_)} converted")

print("Saving compact model...")

np.savez_compressed(
    OUTPUT_PATH,
    children_left=np.concatenate(children_left),
    children_right=np.concatenate(children_right),
    features=np.concatenate(features),
    thresholds=np.concatenate(thresholds),
    leaf_classes=np.concatenate(leaf_classes),
    tree_offsets=np.array(tree_offsets, dtype=np.int64),
    classes=np.asarray(model.classes_),
    n_features=np.array(model.n_features_in_)
)

print("Compression completed!")
print("Saved:", OUTPUT_PATH)
print("Original model size:", round(os.path.getsize(MODEL_PATH) / 1024**2, 2), "MB")
print("Compact model size:", round(os.path.getsize(OUTPUT_PATH) / 1024**2, 2), "MB")
