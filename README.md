# 🌱 AgriVision – AI-Powered Crop Health Prediction System

**AgriVision** is an AI-powered agriculture platform designed to help farmers and agricultural users identify potential crop health issues through environmental data analysis and leaf disease detection.

The platform combines Machine Learning and Deep Learning to analyze soil conditions, weather parameters, and uploaded leaf images to generate crop health predictions and provide relevant disease information.

---

## 🚀 Live Demo

🌐 **Website:** https://agrivisionagriculture.vercel.app

⚙️ **Backend API:** https://agrivision-backend-3lyu.onrender.com

🤗 **AI Models:** https://huggingface.co/abhii4/AgriVision-Models

---

## ✨ Key Features

### 1. Environmental Crop Disease Prediction
- Predicts potential crop diseases using soil and weather parameters.
- Analyzes soil nutrients such as Nitrogen, Phosphorus, and Potassium.
- Considers soil pH and soil temperature.
- Uses weather conditions such as humidity, rainfall, temperature, wind speed, and cloud cover.
- Displays prediction confidence and alternative predictions.

### 2. Leaf Disease Detection
- Upload crop leaf images in JPG or PNG format.
- Uses an AI-based image analysis pipeline to detect leaf diseases.
- Provides predicted disease names and confidence scores.
- Displays alternative disease predictions.

### 3. Disease Information
Provides additional information about predicted diseases, including:
- Disease description
- Symptoms
- Possible causes
- Prevention methods

### 4. PDF Prediction Reports
- Generate downloadable PDF reports.
- Share prediction reports directly from supported devices.
- Generate combined reports containing environmental and leaf image predictions.

### 5. Responsive User Interface
- Responsive design for desktop, tablet, and mobile devices.
- Mobile-friendly navigation menu.
- Simple and accessible prediction interface.

---

## 🧠 AI and Machine Learning

AgriVision integrates multiple machine learning and deep learning components.

| Component | Technology |
|---|---|
| Environmental Prediction | Random Forest |
| Leaf Disease Classification | Convolutional Neural Network (CNN) |
| Leaf Image Analysis | AI-based image detection pipeline |
| Data Processing | NumPy |
| Model Integration | TensorFlow / Keras, Scikit-learn |

The environmental prediction system analyzes structured soil and weather data, while the leaf disease prediction system processes uploaded images through an image analysis pipeline.

---

## 🛠️ Technology Stack

**Frontend**
- HTML5
- CSS3
- JavaScript
- jsPDF

**Backend**
- Python
- Flask
- Flask-CORS
- Gunicorn

**Machine Learning and Deep Learning**
- TensorFlow / Keras
- Scikit-learn
- NumPy
- Joblib
- Pillow

**Model Hosting**
- Hugging Face

**Deployment**
- Vercel – Frontend
- Render – Backend

---

## 🏗️ Project Architecture

```text
                  USER
                   |
                   v
          AGRIVISION FRONTEND
              (HTML, CSS, JS)
                   |
          ---------------------
          |                   |
          v                   v
   Environmental         Leaf Image
     Prediction           Prediction
          |                   |
          ---------------------
                   |
                   v
             FLASK BACKEND
                   |
          ---------------------
          |                   |
          v                   v
     Random Forest       Image Analysis
          |                   |
          v                   v
   Disease Prediction   CNN Classification
          |                   |
          ---------------------
                   |
                   v
            PREDICTION RESULT
                   |
          ---------------------
          |                   |
          v                   v
     Disease Details      PDF Report
```

---

## 📂 Project Structure

```text
AgriVision/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── disease-info.js
│
├── backend/
│   ├── app.py
│   └── requirements.txt
│
└── README.md
```

*The structure above shows the main application files. Additional configuration and supporting files may also be present in the repository.*

---

## ⚙️ Installation and Setup

Follow these steps to run AgriVision locally.

### Prerequisites

- Python 3.x
- Git
- Visual Studio Code (recommended)
- A modern web browser

### 1. Clone the Repository

```bash
git clone https://github.com/abhii-4/AgriVision.git
```

```bash
cd AgriVision
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Start the Flask server:

```bash
python app.py
```

The backend will run locally at:

```text
http://127.0.0.1:5000
```

### 3. Set Up the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Start a local development server:

```bash
python -m http.server 5500
```

Open the application in your browser:

```text
http://127.0.0.1:5500
```

Make sure the backend is running before testing prediction features.

---

## 🔗 Backend API Endpoints

The Flask backend provides the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend health check |
| GET | `/features` | Returns supported input features |
| POST | `/predict` | Environmental crop disease prediction |
| POST | `/predict-image` | Leaf image analysis and disease prediction |

### Environmental Prediction

**Endpoint:**

```text
POST /predict
```

Accepts structured soil, weather, and crop information and returns a prediction result.

### Leaf Disease Prediction

**Endpoint:**

```text
POST /predict-image
```

Accepts a leaf image using multipart form data with the field name:

```text
image
```

The backend processes the uploaded image and returns the predicted disease, confidence score, alternative predictions, and disease information.

---

## ☁️ Deployment

AgriVision uses separate hosting services for the frontend, backend, and AI model artifacts.

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Model Artifacts | Hugging Face |

The frontend automatically selects the backend URL depending on the environment:

- Local development uses the local Flask server.
- Production uses the deployed Render backend.

**Note:** Render's free hosting service may temporarily sleep after inactivity. The first request after a period of inactivity can take longer while the backend starts.

---

## 🔮 Future Improvements

Some planned improvements for AgriVision include:

- Integration of more crop varieties and disease categories.
- Improved model accuracy through larger and more diverse datasets.
- Real-time weather API integration.
- Regional and location-based crop health recommendations.
- Multilingual support for Indian farmers.
- AI-powered agricultural assistance.
- Better performance and faster model inference.

---

## ⚠️ Disclaimer

AgriVision provides AI-generated predictions for educational and informational purposes.

Predictions are not confirmed agricultural diagnoses. Actual crop diseases may depend on several environmental, biological, and regional factors.

Users should consult qualified agricultural experts before making crop treatment or pesticide-related decisions.

---

## 👨‍💻 Author

**Abhi**

GitHub: [@abhii-4](https://github.com/abhii-4)

Project: [AgriVision](https://github.com/abhii-4/AgriVision)

---

⭐ If you find AgriVision interesting, consider giving the repository a star!

**Built with ❤️ using AI, Machine Learning, and Deep Learning for smarter agriculture.**
