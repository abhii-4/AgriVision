import time
import os
import json
import logging
import gc
import threading
from io import BytesIO

import joblib
import numpy as np

from PIL import Image
from flask import Flask, request, jsonify
from flask_cors import CORS
from huggingface_hub import hf_hub_download


os.environ.setdefault("TF_NUM_INTRAOP_THREADS", "1")
os.environ.setdefault("TF_NUM_INTEROP_THREADS", "1")
os.environ.setdefault("OMP_NUM_THREADS", "1")

app = Flask(__name__)
CORS(app)

app.config["MAX_CONTENT_LENGTH"] = 5 * 1024 * 1024

logging.basicConfig(level=logging.INFO)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_REPO = "abhii4/AgriVision-Models"

environment_model = None

environment_lock = threading.Lock()
image_lock = threading.Lock()


def get_model_path(filename):
    local_path = os.path.join(BASE_DIR, filename)

    if os.path.exists(local_path):
        logging.info("Using local model: %s", filename)
        return local_path

    logging.info("Downloading model: %s", filename)

    return hf_hub_download(
        repo_id=MODEL_REPO,
        filename=filename,
        repo_type="model"
    )


model_features = joblib.load(
    get_model_path("model_features.pkl")
)

with open(
    get_model_path("class_names.json"),
    "r",
    encoding="utf-8"
) as f:
    class_names = json.load(f)

if not isinstance(class_names, list) or len(class_names) != 15:
    raise ValueError("class_names.json must contain exactly 15 class names.")

if len(set(class_names)) != len(class_names):
    raise ValueError("class_names.json contains duplicate class names.")

crop_features = [
    feature for feature in model_features
    if feature.startswith("Crop_")
]


def get_environment_model():
    global environment_model

    if environment_model is None:
        logging.info("Loading compact environmental model...")

        model_path = get_model_path(
            "crop_disease_model_compact.npz"
        )

        with np.load(model_path, allow_pickle=True) as archive:
            environment_model = {
                key: archive[key]
                for key in archive.files
            }

        logging.info("Compact environmental model loaded.")

    return environment_model


def compact_predict_proba(X, model):
    X = np.asarray(X, dtype=np.float64)

    if X.ndim == 1:
        X = X.reshape(1, -1)

    left = model["children_left"]
    right = model["children_right"]
    features = model["features"]
    thresholds = model["thresholds"]
    leaf_classes = model["leaf_classes"]
    offsets = model["tree_offsets"]

    number_of_classes = len(model["classes"])

    votes = np.zeros(
        (len(X), number_of_classes),
        dtype=np.float64
    )

    for start in offsets:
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


def load_tensorflow_model(filename):
    import tensorflow as tf

    logging.info("Loading TensorFlow model: %s", filename)

    model_path = get_model_path(filename)

    loaded_model = tf.keras.models.load_model(
        model_path,
        compile=False
    )

    logging.info("TensorFlow model loaded: %s", filename)

    return loaded_model


def clear_tensorflow_session():
    import tensorflow as tf

    tf.keras.backend.clear_session()
    gc.collect()


cnn_disease_mapping = {
    "Pepper__bell___Bacterial_spot": "Bacterial Spot",
    "Pepper__bell___healthy": "Healthy",
    "Potato___Early_blight": "Early Blight",
    "Potato___Late_blight": "Late Blight",
    "Potato___healthy": "Healthy",
    "Tomato_Bacterial_spot": "Bacterial Spot",
    "Tomato_Early_blight": "Early Blight",
    "Tomato_Late_blight": "Late Blight",
    "Tomato_Leaf_Mold": "Leaf Mold",
    "Tomato_Septoria_leaf_spot": "Septoria Leaf Spot",
    "Tomato_Spider_mites_Two_spotted_spider_mite": "Spider Mites Infestation",
    "Tomato__Target_Spot": "Target Spot",
    "Tomato__Tomato_YellowLeaf__Curl_Virus": "Leaf Curl Virus",
    "Tomato__Tomato_mosaic_virus": "Mosaic Virus",
    "Tomato_healthy": "Healthy"
}

missing_mappings = set(class_names) - set(cnn_disease_mapping)
if missing_mappings:
    raise ValueError(
        "Missing disease-name mappings for: " + ", ".join(sorted(missing_mappings))
    )


disease_information = {
    "Bacterial Spot": {
        "description": "A bacterial disease that causes spots on pepper and tomato leaves.",
        "symptoms": [
            "Small dark leaf spots",
            "Yellowing around lesions",
            "Leaf damage"
        ],
        "causes": [
            "Xanthomonas bacteria",
            "Warm and humid conditions"
        ],
        "prevention": [
            "Use healthy seeds",
            "Avoid overhead watering",
            "Remove infected plant debris"
        ]
    },
    "Healthy": {
        "description": "The model classifies the crop image as belonging to a healthy category.",
        "symptoms": [
            "No recognized disease pattern detected by the model"
        ],
        "causes": [
            "No matching disease pattern detected"
        ],
        "prevention": [
            "Continue regular crop monitoring",
            "Maintain balanced nutrition",
            "Use healthy planting material"
        ]
    },
    "Early Blight": {
        "description": "A fungal disease commonly affecting potato and tomato.",
        "symptoms": [
            "Brown concentric leaf spots",
            "Yellowing leaves",
            "Premature leaf drop"
        ],
        "causes": [
            "Alternaria species",
            "Favourable warm and humid conditions"
        ],
        "prevention": [
            "Practice crop rotation",
            "Remove infected residues",
            "Avoid prolonged leaf wetness"
        ]
    },
    "Late Blight": {
        "description": "A destructive disease commonly affecting potato and tomato.",
        "symptoms": [
            "Water-soaked leaf lesions",
            "Dark brown patches",
            "White fungal growth under leaves in humid conditions"
        ],
        "causes": [
            "Phytophthora infestans",
            "Cool and wet conditions"
        ],
        "prevention": [
            "Use healthy seed tubers",
            "Grow resistant varieties",
            "Remove infected plants and residues"
        ]
    },
    "Leaf Mold": {
        "description": "A fungal disease that commonly affects tomato leaves.",
        "symptoms": [
            "Yellow patches on upper leaf surfaces",
            "Olive-green fungal growth underneath leaves",
            "Leaf drying"
        ],
        "causes": [
            "Passalora fulva fungus",
            "High humidity and poor air circulation"
        ],
        "prevention": [
            "Improve air circulation",
            "Avoid excessive leaf wetness",
            "Remove infected leaves"
        ]
    },
    "Septoria Leaf Spot": {
        "description": "A fungal disease that causes small spots on tomato leaves.",
        "symptoms": [
            "Small circular spots",
            "Dark margins around lesions",
            "Yellowing and drying leaves"
        ],
        "causes": [
            "Septoria lycopersici fungus",
            "Wet foliage and humid conditions"
        ],
        "prevention": [
            "Remove infected leaves",
            "Avoid overhead watering",
            "Practice crop rotation"
        ]
    },
    "Spider Mites Infestation": {
        "description": "Spider mites are tiny pests that feed on plant cells.",
        "symptoms": [
            "Fine yellow or white speckles",
            "Leaf bronzing",
            "Fine webbing under leaves"
        ],
        "causes": [
            "Spider mite infestation",
            "Hot and dry conditions"
        ],
        "prevention": [
            "Inspect the undersides of leaves",
            "Maintain appropriate plant moisture",
            "Use integrated pest management"
        ]
    },
    "Target Spot": {
        "description": "A fungal disease that produces target-like lesions on tomato leaves.",
        "symptoms": [
            "Circular brown lesions",
            "Concentric rings",
            "Yellowing leaves"
        ],
        "causes": [
            "Corynespora cassiicola fungus",
            "Warm and humid conditions"
        ],
        "prevention": [
            "Improve air circulation",
            "Remove infected plant debris",
            "Avoid prolonged leaf wetness"
        ]
    },
    "Leaf Curl Virus": {
        "description": "A viral disease that commonly affects tomato and other crops.",
        "symptoms": [
            "Upward or downward leaf curling",
            "Yellowing",
            "Stunted growth"
        ],
        "causes": [
            "Plant virus infection",
            "Whitefly transmission in common tomato leaf curl diseases"
        ],
        "prevention": [
            "Use healthy seedlings",
            "Monitor whiteflies",
            "Remove infected plants"
        ]
    },
    "Mosaic Virus": {
        "description": "A viral disease producing mosaic patterns on plant leaves.",
        "symptoms": [
            "Light and dark green patches",
            "Leaf distortion",
            "Stunted growth"
        ],
        "causes": [
            "Plant virus infection",
            "Transmission by insect vectors or infected planting material"
        ],
        "prevention": [
            "Use healthy seeds or planting material",
            "Control insect vectors",
            "Remove infected plants"
        ]
    }
}


@app.errorhandler(413)
def file_too_large(error):
    return jsonify({
        "success": False,
        "error": "Image size must not exceed 5 MB."
    }), 413


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "success": True,
        "message": "Crop Disease Prediction API is running!"
    })


@app.route("/features", methods=["GET"])
def get_features():
    return jsonify({
        "success": True,
        "features": model_features
    })


@app.route("/predict", methods=["POST"])
def predict():

    if not request.is_json:
        return jsonify({
            "success": False,
            "error": "Content-Type must be application/json."
        }), 415

    input_data = request.get_json(silent=True)

    if not isinstance(input_data, dict):
        return jsonify({
            "success": False,
            "error": "Please send valid JSON data."
        }), 400

    missing_features = [
        feature for feature in model_features
        if feature not in input_data
    ]

    if missing_features:
        return jsonify({
            "success": False,
            "error": "Missing features: " + ", ".join(missing_features)
        }), 400

    validated_values = {}

    for feature in model_features:
        value = input_data[feature]

        if isinstance(value, bool) or not isinstance(
            value, (int, float, np.integer, np.floating)
        ):
            return jsonify({
                "success": False,
                "error": f"{feature} must be a numeric value."
            }), 400

        value = float(value)

        if not np.isfinite(value):
            return jsonify({
                "success": False,
                "error": f"{feature} must be a finite number."
            }), 400

        validated_values[feature] = value

    for feature in crop_features:
        value = validated_values[feature]

        if value not in (0, 1):
            return jsonify({
                "success": False,
                "error": f"{feature} must be either 0 or 1."
            }), 400

    selected_crops = sum(
        validated_values[feature]
        for feature in crop_features
    )

    if selected_crops != 1:
        return jsonify({
            "success": False,
            "error": "Please select exactly one crop."
        }), 400

    input_values = [
        validated_values[feature]
        for feature in model_features
    ]

    try:
        with environment_lock:
            current_model = get_environment_model()

            probabilities = compact_predict_proba(
                input_values,
                current_model
            )[0]

            classes = current_model["classes"]

            predicted_index = int(np.argmax(probabilities))

            prediction = classes[predicted_index]

            confidence = float(
                np.max(probabilities) * 100
            )

            top_indices = np.argsort(probabilities)[::-1][:3]

            top_predictions = []

            for index in top_indices:
                top_predictions.append({
                    "disease": str(classes[index]),
                    "confidence": round(
                        float(probabilities[index] * 100), 2
                    )
                })

            result = {
                "success": True,
                "predicted_disease": str(prediction),
                "confidence": round(confidence, 2),
                "top_predictions": top_predictions
            }

        return jsonify(result)

    except Exception:
        logging.exception("Environmental prediction failed")

        return jsonify({
            "success": False,
            "error": "Prediction failed due to an internal server error."
        }), 500


@app.route("/predict-image", methods=["POST"])
def predict_image():

    if "image" not in request.files:
        return jsonify({
            "success": False,
            "error": "Please upload a leaf image."
        }), 400

    image_file = request.files["image"]

    if image_file.filename == "":
        return jsonify({
            "success": False,
            "error": "No image selected."
        }), 400

    try:
        image_bytes = image_file.read()

        try:
            with Image.open(BytesIO(image_bytes)) as opened_image:
                image_format = opened_image.format

                if image_format not in ["JPEG", "PNG"]:
                    return jsonify({
                        "success": False,
                        "error": "Only JPG and PNG images are supported."
                    }), 400

                image = opened_image.convert("RGB")

        except Exception:
            return jsonify({
                "success": False,
                "error": "Invalid or corrupted image file."
            }), 400

        del image_bytes

        with image_lock:

            leaf_detector = None
            leaf_array = None

            try:
                leaf_image = image.resize((128, 128))

                leaf_array = np.asarray(
                    leaf_image,
                    dtype=np.float32
                ) / 255.0
                logging.info("Leaf image size: %s", leaf_image.size)
                logging.info("Leaf array range: min=%s max=%s", leaf_array.min(), leaf_array.max())
                logging.info("Leaf array shape: %s", leaf_array.shape)

                leaf_array = np.expand_dims(
                    leaf_array,
                    axis=0
                )
                start_time = time.time()
                logging.info("Starting leaf detection")
                leaf_detector = load_tensorflow_model(
                    "leaf_detector.keras"
                )

                leaf_score = float(
                    leaf_detector.predict(
                        leaf_array,
                        verbose=0
                    )[0][0]
                )
                logging.info("Leaf detection time: %.2f seconds", time.time() - start_time)
                logging.info("Leaf detector score: %s", leaf_score)

            finally:
                leaf_detector = None
                clear_tensorflow_session()

                del leaf_array
                gc.collect()

            if leaf_score < 0.3:
                return jsonify({
                    "success": False,
                    "error": "No leaf detected. Please upload a clear plant leaf image.",
                    "leaf_detected": False
                }), 400

            cnn_model = None
            image_array = None
            disease_image = None

            try:
                disease_image = image.resize((224, 224))

                image_array = np.asarray(
                    disease_image,
                    dtype=np.float32
                )

                image_array = np.expand_dims(
                    image_array,
                    axis=0
                )
                start_time = time.time()
                logging.info("Starting disease classification")
                cnn_model = load_tensorflow_model(
                    "plant_disease_cnn.keras"
                )

                output_shape = cnn_model.output_shape
                if isinstance(output_shape, list):
                    raise ValueError("Disease CNN must have a single output.")

                if output_shape[-1] != len(class_names):
                    raise ValueError(
                        f"Disease CNN has {output_shape[-1]} outputs, "
                        f"but class_names.json contains {len(class_names)} classes."
                    )

                predictions = np.asarray(
                    cnn_model.predict(image_array, verbose=0)[0],
                    dtype=np.float64
                )
                logging.info("Disease classification time: %.2f seconds", time.time() - start_time)
                logging.info("CNN output: %s", predictions.tolist())
                logging.info("Class names: %s", class_names)
                logging.info("Predicted index: %s", int(np.argmax(predictions)))
                predicted_index = int(np.argmax(predictions))
                predicted_class = class_names[predicted_index]

                if predictions.ndim != 1 or len(predictions) != len(class_names):
                    raise ValueError("Disease CNN returned an unexpected prediction shape.")

                if not np.all(np.isfinite(predictions)):
                    raise ValueError("Disease CNN returned non-finite predictions.")

                predicted_index = int(
                    np.argmax(predictions)
                )

                predicted_class = class_names[predicted_index]

                readable_name = cnn_disease_mapping.get(
                    predicted_class,
                    predicted_class
                )

                confidence = float(
                    predictions[predicted_index] * 100
                )

                predicted_info = disease_information.get(
                    readable_name,
                    {}
                )

                top_indices = np.argsort(predictions)[::-1][:3]

                top_predictions = []

                for index in top_indices:
                    original_class = class_names[index]

                    disease_name = cnn_disease_mapping.get(
                        original_class,
                        original_class
                    )

                    top_predictions.append({
                        "disease": original_class,
                        "disease_name": disease_name,
                        "confidence": round(
                            float(predictions[index] * 100), 2
                        ),
                        "disease_info": disease_information.get(
                            disease_name,
                            {}
                        )
                    })

                result = {
                    "success": True,
                    "leaf_detected": True,
                    "predicted_disease": predicted_class,
                    "disease_name": readable_name,
                    "confidence": round(confidence, 2),
                    "disease_info": predicted_info,
                    "top_predictions": top_predictions
                }

            finally:
                cnn_model = None
                clear_tensorflow_session()

                del image_array
                del disease_image
                gc.collect()

            return jsonify(result)

    except Exception:
        logging.exception("Image prediction failed")

        return jsonify({
            "success": False,
            "error": "Unable to process the image."
        }), 500


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000)),
        debug=False
    )
