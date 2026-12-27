
import os
import json
import logging
from io import BytesIO

import joblib
import numpy as np
import pandas as pd
import tensorflow as tf

from PIL import Image
from flask import Flask, request, jsonify
from flask_cors import CORS
from huggingface_hub import hf_hub_download


app = Flask(__name__)
CORS(app)

app.config["MAX_CONTENT_LENGTH"] = 5 * 1024 * 1024

logging.basicConfig(level=logging.INFO)

MODEL_REPO = "abhii4/AgriVision-Models"


def download_model(filename):
    return hf_hub_download(
        repo_id=MODEL_REPO,
        filename=filename,
        repo_type="model"
    )


model = joblib.load(download_model("crop_disease_model.pkl"))

model_features = joblib.load(download_model("model_features.pkl"))

cnn_model = tf.keras.models.load_model(
    download_model("plant_disease_cnn.keras")
)

leaf_detector = tf.keras.models.load_model(
    download_model("leaf_detector.keras")
)

with open(download_model("class_names.json"), "r", encoding="utf-8") as f:
    class_names = json.load(f)


crop_features = [
    feature for feature in model_features
    if feature.startswith("Crop_")
]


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

    try:
        input_df = pd.DataFrame(
            [[validated_values[feature] for feature in model_features]],
            columns=model_features
        )

        prediction = model.predict(input_df)[0]
        probabilities = model.predict_proba(input_df)[0]

        confidence = float(np.max(probabilities) * 100)

        top_indices = np.argsort(probabilities)[::-1][:3]

        top_predictions = []

        for index in top_indices:
            top_predictions.append({
                "disease": str(model.classes_[index]),
                "confidence": round(
                    float(probabilities[index] * 100), 2
                )
            })

        return jsonify({
            "success": True,
            "predicted_disease": str(prediction),
            "confidence": round(confidence, 2),
            "top_predictions": top_predictions
        })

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
            image = Image.open(BytesIO(image_bytes))
        except Exception:
            return jsonify({
                "success": False,
                "error": "Invalid or corrupted image file."
            }), 400

        if image.format not in ["JPEG", "PNG"]:
            return jsonify({
                "success": False,
                "error": "Only JPG and PNG images are supported."
            }), 400

        image = image.convert("RGB")

        leaf_image = image.resize((128, 128))

        leaf_array = np.array(
            leaf_image,
            dtype=np.float32
        ) / 255.0

        leaf_array = np.expand_dims(
            leaf_array,
            axis=0
        )

        leaf_score = float(
            leaf_detector.predict(
                leaf_array,
                verbose=0
            )[0][0]
        )

        if leaf_score < 0.5:
            return jsonify({
                "success": False,
                "error": "No leaf detected. Please upload a clear plant leaf image.",
                "leaf_detected": False
            }), 400

        disease_image = image.resize((224, 224))

        image_array = np.array(
            disease_image,
            dtype=np.float32
        )

        image_array = np.expand_dims(
            image_array,
            axis=0
        )

        predictions = cnn_model.predict(
            image_array,
            verbose=0
        )[0]

        predicted_index = int(np.argmax(predictions))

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

        return jsonify({
            "success": True,
            "leaf_detected": True,
            "predicted_disease": predicted_class,
            "disease_name": readable_name,
            "confidence": round(confidence, 2),
            "disease_info": predicted_info,
            "top_predictions": top_predictions
        })

    except Exception:
        logging.exception("Image prediction failed")

        return jsonify({
            "success": False,
            "error": "Unable to process the image."
        }), 400


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000)),
        debug=False
    )
