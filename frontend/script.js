const currentHost = window.location.hostname;
const isLocalHost =
    currentHost === "" ||
    currentHost === "localhost" ||
    currentHost === "127.0.0.1" ||
    /^192\.168\./.test(currentHost) ||
    /^10\./.test(currentHost) ||
    /^172\.(1[6-9]|2[0-9]|3[01])\./.test(currentHost);

const API_BASE_URL = isLocalHost
    ? `http://${currentHost === "" || currentHost === "localhost" || currentHost === "127.0.0.1" ? "127.0.0.1" : currentHost}:5000`
    : "https://agrivision-backend-3lyu.onrender.com";

const soilFields = document.getElementById("soilFields");
const weatherFields = document.getElementById("weatherFields");

const predictionForm = document.getElementById("predictionForm");
const result = document.getElementById("result");
const predictButton = document.getElementById("predictButton");

const leafImage = document.getElementById("leafImage");
const imagePreview = document.getElementById("imagePreview");
const imageResult = document.getElementById("imageResult");
const imagePredictButton = document.getElementById("imagePredictButton");
const removeImageButton = document.getElementById("removeImageButton");
const uploadArea = document.querySelector(".upload-area");

const downloadReportButton = document.getElementById("downloadReportButton");
const shareReportButton = document.getElementById("shareReportButton");
const pdfReportActions = document.querySelector(".pdf-report-actions");
const predictionContainer = document.querySelector(".prediction-container");

const navbar = document.querySelector(".navbar");
const navMenuToggle = document.getElementById("navMenuToggle");
const navLinks = document.getElementById("navLinks");

const soilFeatures = [
    "Nitrogen",
    "Phosphorus",
    "Potassium",
    "pH_Value",
    "Soil_Temperature"
];

const weatherFeatures = [
    "Humidity",
    "Rainfall",
    "Weather_Temp_F",
    "Weather_Humidity",
    "Cloud_Cover_pct",
    "Wind_Speed_kmh",
    "Rolling_Rainfall_mm",
    "Temp_Variance"
];

const features = [...soilFeatures, ...weatherFeatures];

let environmentalReportData = null;
let leafReportData = null;
let currentImageURL = null;
let currentLanguage = "en";

const translations = {
    en: {
        home: "Home",
        diseasePrediction: "Disease Prediction",
        environmentalAnalysis: "Environmental Analysis",
        leafDetection: "Leaf Detection",
        farmerServices: "Farmer Services",
        about: "About",
        contact: "Contact",
        getStarted: "Get Started →",
        heroTag: "🌿 SMART AGRICULTURE TECHNOLOGY",
        heroTitle: "A Healthier Crop.<span>A Better Tomorrow.</span>",
        heroDescription: "Empowering farmers with intelligent crop disease prediction using soil, weather and leaf image analysis. Make informed decisions for healthier crops.",
        predictCrop: "Predict Crop Disease →",
        exploreServices: "Explore Farmer Services",
        easyToUse: "✓ Easy to use",
        aiPowered: "✓ AI-powered analysis",
        farmerFriendly: "✓ Farmer-friendly",
        smartFarming: "Smart Farming",
        healthierAgriculture: "Technology for healthier agriculture",
        growSmarter: "Grow Smarter",
        protectCrops: "Protect your crops",
        weatherAnalysis: "Weather Analysis",
        weatherDescription: "Analyze environmental conditions that may affect crop health.",
        soilInsights: "Soil Insights",
        soilDescription: "Use soil properties and nutrient information for analysis.",
        aiPrediction: "AI Prediction",
        aiDescription: "Get possible crop disease predictions using machine learning.",
        leafDiseaseDetection: "Leaf Disease Detection",
        leafDescription: "Identify possible plant diseases from uploaded leaf images.",
        cropAssistant: "CROP HEALTH ASSISTANT",
        checkCropHealth: "Check Your Crop Health",
        analysisDescription: "Choose an analysis method below to explore possible crop diseases using artificial intelligence.",
        environmentalPrediction: "🌦️ Environmental Prediction",
        leafImageDetection: "🍃 Leaf Image Detection",
        environmentalDiseasePrediction: "Environmental Disease Prediction",
        randomForestDescription: "Analyze soil and weather conditions using the Random Forest model.",
        cropDetails: "🌾 Crop Details",
        selectCrop: "Select your crop",
        chooseCrop: "Choose your crop",
        rice: "Rice",
        maize: "Maize",
        potato: "Potato",
        sugarcane: "Sugarcane",
        tomato: "Tomato",
        wheat: "Wheat",
        soilInformation: "🧪 Soil Information",
        soilMeasurements: "Enter the nutrient and soil measurements.",
        weatherInformation: "🌦️ Weather Information",
        weatherMeasurements: "Enter the weather and environmental measurements.",
        measurementNote: "Please enter measurements in the appropriate units. Incorrect values may affect the prediction.",
        analyzeCropHealth: "Analyze Crop Health",
        downloadReport: "Download Combined PDF Report ↓",
        sharePDF: "Share PDF ↗",
        combinedReportNote: "Complete both predictions to download or share your combined AgriVision report.",
        cnnDescription: "Upload a clear leaf image to identify possible diseases using the CNN model.",
        uploadLeafImage: "Upload Leaf Image",
        uploadInstructions: "Drag and drop your image here or click to browse.",
        supportedFormats: "Supported formats: JPG, JPEG, PNG",
        maximumSize: "Maximum file size: 5 MB",
        removeImage: "Remove Image",
        imageQualityNote: "For better results, upload a clear image of the affected leaf with good lighting.",
        detectLeafDisease: "Detect Leaf Disease",
        farmerSupport: "FARMER SUPPORT & RESOURCES",
        governmentSchemes: "Farmer Services & Government Schemes",
        governmentDescription: "Explore useful agriculture schemes, farming resources and official government services in one place.",
        pmKisanDescription: "Explore farmer registration, e-KYC, beneficiary information and payment status.",
        pmFasal: "PM Fasal Bima Yojana",
        pmFasalDescription: "Explore crop insurance services, application information and claim-related assistance.",
        visitPortal: "Visit Official Portal →",
        insuranceHelpline: "Crop insurance helpline",
        soilHealthCard: "Soil Health Card",
        soilCardDescription: "Explore soil testing information, nutrient recommendations and soil health services.",
        farmerPortal: "Farmer Portal",
        farmerPortalDescription: "Find agriculture-related information, schemes and useful resources for farmers.",
        mkisanPortal: "mKisan Portal", mkisanDescription: "Explore mobile-based agriculture information and advisory services for farmers.",
        importantInformation: "Important Information",
        servicesDisclaimer: "AgriVision is an independent educational project. It is not affiliated with or endorsed by any government department. Government schemes, eligibility and services are managed by their respective authorities. Please verify the latest information on official portals.",
        aboutAgrivision: "ABOUT AGRIVISION",
        technologyAgriculture: "Technology That Supports Agriculture",
        aboutDescription: "AgriVision is an AI-powered agricultural project designed to help users explore possible crop diseases through environmental data analysis and leaf image classification. Our goal is to make agricultural technology easier to understand and use.",
        platformDescription: "The platform combines machine learning and deep learning to provide two different approaches to crop health analysis.",
        footerTagline: "Growing a smarter and healthier agricultural future.",
        predictionDisclaimer: "AI-generated predictions are estimates and should not replace expert agricultural advice.",
        independentProject: "AgriVision is an independent project and is not an official government website.",
        openMenu: "Open navigation menu",
        closeMenu: "Close navigation menu",
        diseaseInfoUnavailable: "Additional disease information is unavailable.",
        aboutDisease: "🌿 About the Disease",
        noDescription: "No description available.",
        symptoms: "🩺 Symptoms",
        possibleCauses: "⚠️ Possible Causes",
        prevention: "🛡️ Prevention",
        topPredictions: "📊 Top Predictions",
        predictionResult: "🔬 Prediction Result",
        modelScore: "Model score",
        predictionNote: "This is a model estimate, not a confirmed field diagnosis.",
        invalidServerResponse: "Invalid response from the server.",
        predictionFailed: "Prediction failed.",
        downloadCombinedReport: "Download Combined PDF Report ↓",
        downloadPredictionReport: "Download Prediction PDF ↓",
        analyzing: "Analyzing...",
        analyzingCropData: "Analyzing crop data...",
        error: "Error",
        invalidImageType: "Please select a JPG or PNG image.",
        imageTooLarge: "Image size must not exceed 5 MB.",
        imageReadError: "Could not read the uploaded leaf image.",
        leafPrediction: "🌿 Leaf Disease Prediction",
        uploadImageFirst: "Please upload a leaf image first.",
        analyzingImage: "Analyzing Image...",
        analyzingLeafImage: "Analyzing leaf image...",
        completePredictionFirst: "Please complete a prediction before generating the report.",
        pdfLibraryError: "PDF library could not be loaded. Please check your internet connection and refresh the page.",
        preparingPDF: "Preparing PDF...",
        pdfDownloadedAttach: "Your PDF has been downloaded. Attach the downloaded PDF in WhatsApp to send the actual report.",
        sharePDFError: "Could not share the PDF. Please download it and share manually."
    },
    hi: {
        home: "होम",
        diseasePrediction: "रोग की भविष्यवाणी",
        environmentalAnalysis: "पर्यावरण विश्लेषण",
        leafDetection: "पत्ती की जाँच",
        farmerServices: "किसान सेवाएँ",
        about: "हमारे बारे में",
        contact: "संपर्क करें",
        getStarted: "शुरू करें →",
        heroTag: "🌿 स्मार्ट कृषि तकनीक",
        heroTitle: "स्वस्थ फसल।<span>बेहतर कल।</span>",
        heroDescription: "मिट्टी, मौसम और पत्तियों की तस्वीरों के विश्लेषण से फसल रोगों की पहचान करने में किसानों की सहायता।",
        predictCrop: "फसल रोग की जाँच करें →",
        exploreServices: "किसान सेवाएँ देखें",
        easyToUse: "✓ उपयोग में आसान",
        aiPowered: "✓ AI आधारित विश्लेषण",
        farmerFriendly: "✓ किसानों के लिए उपयोगी",
        smartFarming: "स्मार्ट खेती",
        healthierAgriculture: "बेहतर कृषि के लिए तकनीक",
        growSmarter: "समझदारी से खेती करें",
        protectCrops: "अपनी फसल बचाएँ",
        weatherAnalysis: "मौसम विश्लेषण",
        weatherDescription: "फसल के स्वास्थ्य को प्रभावित करने वाली मौसम की स्थितियों का विश्लेषण करें।",
        soilInsights: "मिट्टी की जानकारी",
        soilDescription: "मिट्टी के गुणों और पोषक तत्वों की जानकारी का उपयोग करें।",
        aiPrediction: "AI भविष्यवाणी",
        aiDescription: "मशीन लर्निंग से संभावित फसल रोगों की जानकारी प्राप्त करें।",
        leafDiseaseDetection: "पत्ती के रोग की पहचान",
        leafDescription: "अपलोड की गई पत्ती की तस्वीर से संभावित रोग पहचानें।",
        cropAssistant: "फसल स्वास्थ्य सहायक",
        checkCropHealth: "अपनी फसल का स्वास्थ्य जाँचें",
        analysisDescription: "कृत्रिम बुद्धिमत्ता से फसल के संभावित रोगों की जाँच करने का तरीका चुनें।",
        environmentalPrediction: "🌦️ पर्यावरण आधारित जाँच",
        leafImageDetection: "🍃 पत्ती की तस्वीर से जाँच",
        environmentalDiseasePrediction: "पर्यावरण आधारित रोग की जाँच",
        randomForestDescription: "Random Forest मॉडल से मिट्टी और मौसम का विश्लेषण करें।",
        cropDetails: "🌾 फसल की जानकारी",
        selectCrop: "अपनी फसल चुनें",
        chooseCrop: "फसल चुनें",
        rice: "धान",
        maize: "मक्का",
        potato: "आलू",
        sugarcane: "गन्ना",
        tomato: "टमाटर",
        wheat: "गेहूँ",
        soilInformation: "🧪 मिट्टी की जानकारी",
        soilMeasurements: "मिट्टी और पोषक तत्वों के माप दर्ज करें।",
        weatherInformation: "🌦️ मौसम की जानकारी",
        weatherMeasurements: "मौसम और पर्यावरण के माप दर्ज करें।",
        measurementNote: "कृपया सही इकाइयों में माप दर्ज करें। गलत मान भविष्यवाणी को प्रभावित कर सकते हैं।",
        analyzeCropHealth: "फसल के स्वास्थ्य का विश्लेषण करें",
        downloadReport: "संयुक्त PDF रिपोर्ट डाउनलोड करें ↓",
        sharePDF: "PDF साझा करें ↗",
        combinedReportNote: "संयुक्त AgriVision रिपोर्ट डाउनलोड या साझा करने के लिए दोनों जाँच पूरी करें।",
        cnnDescription: "CNN मॉडल से संभावित रोग पहचानने के लिए पत्ती की स्पष्ट तस्वीर अपलोड करें।",
        uploadLeafImage: "पत्ती की तस्वीर अपलोड करें",
        uploadInstructions: "तस्वीर यहाँ खींचकर छोड़ें या चुनने के लिए क्लिक करें।",
        supportedFormats: "समर्थित प्रारूप: JPG, JPEG, PNG",
        maximumSize: "अधिकतम फ़ाइल आकार: 5 MB",
        removeImage: "तस्वीर हटाएँ",
        imageQualityNote: "बेहतर परिणामों के लिए अच्छी रोशनी में प्रभावित पत्ती की स्पष्ट तस्वीर अपलोड करें।",
        detectLeafDisease: "पत्ती के रोग की पहचान करें",
        farmerSupport: "किसान सहायता और संसाधन",
        governmentSchemes: "किसान सेवाएँ और सरकारी योजनाएँ",
        governmentDescription: "कृषि योजनाओं, खेती के संसाधनों और सरकारी सेवाओं की जानकारी प्राप्त करें।",
        pmKisanDescription: "किसान पंजीकरण, e-KYC, लाभार्थी जानकारी और भुगतान की स्थिति देखें।",
        pmFasal: "प्रधानमंत्री फसल बीमा योजना",
        pmFasalDescription: "फसल बीमा, आवेदन और दावा संबंधी जानकारी प्राप्त करें।",
        visitPortal: "आधिकारिक पोर्टल देखें →",
        insuranceHelpline: "फसल बीमा हेल्पलाइन",
        soilHealthCard: "मृदा स्वास्थ्य कार्ड",
        soilCardDescription: "मिट्टी परीक्षण और पोषक तत्वों की सिफारिशों की जानकारी प्राप्त करें।",
        farmerPortal: "किसान पोर्टल",
        farmerPortalDescription: "किसानों के लिए कृषि संबंधी जानकारी और योजनाएँ देखें।",
        mkisanPortal: "एम-किसान पोर्टल", mkisanDescription: "किसानों के लिए मोबाइल आधारित कृषि जानकारी और सलाह सेवाएँ देखें।",
        importantInformation: "महत्वपूर्ण जानकारी",
        servicesDisclaimer: "AgriVision एक स्वतंत्र शैक्षिक परियोजना है। यह किसी सरकारी विभाग से संबद्ध नहीं है। सरकारी योजनाओं और सेवाओं की जानकारी के लिए आधिकारिक पोर्टल देखें।",
        aboutAgrivision: "AGRIVISION के बारे में",
        technologyAgriculture: "कृषि को सहारा देने वाली तकनीक",
        aboutDescription: "AgriVision एक AI आधारित कृषि परियोजना है जो पर्यावरणीय डेटा और पत्तियों की तस्वीरों के माध्यम से संभावित फसल रोगों की जानकारी देती है।",
        platformDescription: "यह प्लेटफ़ॉर्म मशीन लर्निंग और डीप लर्निंग से फसल स्वास्थ्य के दो प्रकार के विश्लेषण प्रदान करता है।",
        footerTagline: "स्मार्ट और स्वस्थ कृषि भविष्य की ओर।",
        predictionDisclaimer: "AI की भविष्यवाणियाँ अनुमान हैं और कृषि विशेषज्ञ की सलाह का विकल्प नहीं हैं।",
        independentProject: "AgriVision एक स्वतंत्र परियोजना है, सरकारी वेबसाइट नहीं।"
    },
    or: {
        home: "ମୁଖ୍ୟ ପୃଷ୍ଠା",
        diseasePrediction: "ରୋଗ ପୂର୍ବାନୁମାନ",
        environmentalAnalysis: "ପରିବେଶ ବିଶ୍ଳେଷଣ",
        leafDetection: "ପତ୍ର ଯାଞ୍ଚ",
        farmerServices: "କୃଷକ ସେବା",
        about: "ଆମ ବିଷୟରେ",
        contact: "ଯୋଗାଯୋଗ",
        getStarted: "ଆରମ୍ଭ କରନ୍ତୁ →",
        heroTag: "🌿 ସ୍ମାର୍ଟ କୃଷି ପ୍ରଯୁକ୍ତି",
        heroTitle: "ସୁସ୍ଥ ଫସଲ।<span>ଉନ୍ନତ ଆସନ୍ତାକାଲି।</span>",
        heroDescription: "ମାଟି, ପାଣିପାଗ ଓ ପତ୍ରର ଛବି ବିଶ୍ଳେଷଣ ମାଧ୍ୟମରେ କୃଷକମାନଙ୍କୁ ଫସଲ ରୋଗ ଚିହ୍ନଟ କରିବାରେ ସାହାଯ୍ୟ କରେ।",
        predictCrop: "ଫସଲ ରୋଗ ଯାଞ୍ଚ କରନ୍ତୁ →",
        exploreServices: "କୃଷକ ସେବା ଦେଖନ୍ତୁ",
        easyToUse: "✓ ବ୍ୟବହାର କରିବା ସହଜ",
        aiPowered: "✓ AI ବିଶ୍ଳେଷଣ",
        farmerFriendly: "✓ କୃଷକଙ୍କ ପାଇଁ ଉପଯୋଗୀ",
        smartFarming: "ସ୍ମାର୍ଟ କୃଷି",
        healthierAgriculture: "ଉନ୍ନତ କୃଷି ପାଇଁ ପ୍ରଯୁକ୍ତି",
        growSmarter: "ବୁଦ୍ଧିମାନ ଭାବେ ଚାଷ କରନ୍ତୁ",
        protectCrops: "ଆପଣଙ୍କ ଫସଲକୁ ସୁରକ୍ଷା କରନ୍ତୁ",
        weatherAnalysis: "ପାଣିପାଗ ବିଶ୍ଳେଷଣ",
        weatherDescription: "ଫସଲ ସ୍ୱାସ୍ଥ୍ୟକୁ ପ୍ରଭାବିତ କରୁଥିବା ପାଣିପାଗ ସ୍ଥିତି ବିଶ୍ଳେଷଣ କରନ୍ତୁ।",
        soilInsights: "ମାଟିର ସୂଚନା",
        soilDescription: "ମାଟିର ଗୁଣ ଓ ପୋଷକ ତତ୍ତ୍ୱର ସୂଚନା ବ୍ୟବହାର କରନ୍ତୁ।",
        aiPrediction: "AI ପୂର୍ବାନୁମାନ",
        aiDescription: "ମେସିନ୍ ଲର୍ଣ୍ଣିଂ ମାଧ୍ୟମରେ ସମ୍ଭାବ୍ୟ ଫସଲ ରୋଗ ବିଷୟରେ ଜାଣନ୍ତୁ।",
        leafDiseaseDetection: "ପତ୍ର ରୋଗ ଚିହ୍ନଟ",
        leafDescription: "ଅପଲୋଡ୍ କରାଯାଇଥିବା ପତ୍ର ଛବିରୁ ସମ୍ଭାବ୍ୟ ରୋଗ ଚିହ୍ନଟ କରନ୍ତୁ।",
        cropAssistant: "ଫସଲ ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ",
        checkCropHealth: "ଆପଣଙ୍କ ଫସଲର ସ୍ୱାସ୍ଥ୍ୟ ଯାଞ୍ଚ କରନ୍ତୁ",
        analysisDescription: "କୃତ୍ରିମ ବୁଦ୍ଧିମତ୍ତା ମାଧ୍ୟମରେ ଫସଲ ରୋଗ ଯାଞ୍ଚ କରିବା ପଦ୍ଧତି ବାଛନ୍ତୁ।",
        environmentalPrediction: "🌦️ ପରିବେଶ ଆଧାରିତ ଯାଞ୍ଚ",
        leafImageDetection: "🍃 ପତ୍ର ଛବି ଯାଞ୍ଚ",
        environmentalDiseasePrediction: "ପରିବେଶ ଆଧାରିତ ରୋଗ ଯାଞ୍ଚ",
        randomForestDescription: "Random Forest ମଡେଲ୍ ଦ୍ୱାରା ମାଟି ଓ ପାଣିପାଗ ବିଶ୍ଳେଷଣ କରନ୍ତୁ।",
        cropDetails: "🌾 ଫସଲ ବିବରଣୀ",
        selectCrop: "ଆପଣଙ୍କ ଫସଲ ବାଛନ୍ତୁ",
        chooseCrop: "ଫସଲ ବାଛନ୍ତୁ",
        rice: "ଧାନ",
        maize: "ମକା",
        potato: "ଆଳୁ",
        sugarcane: "ଆଖୁ",
        tomato: "ଟମାଟୋ",
        wheat: "ଗହମ",
        soilInformation: "🧪 ମାଟି ସୂଚନା",
        soilMeasurements: "ମାଟି ଓ ପୋଷକ ତତ୍ତ୍ୱର ମାପ ଦିଅନ୍ତୁ।",
        weatherInformation: "🌦️ ପାଣିପାଗ ସୂଚନା",
        weatherMeasurements: "ପାଣିପାଗ ଓ ପରିବେଶର ମାପ ଦିଅନ୍ତୁ।",
        measurementNote: "ଦୟାକରି ଠିକ୍ ଏକକରେ ମାପ ଦିଅନ୍ତୁ। ଭୁଲ୍ ମୂଲ୍ୟ ପୂର୍ବାନୁମାନକୁ ପ୍ରଭାବିତ କରିପାରେ।",
        analyzeCropHealth: "ଫସଲ ସ୍ୱାସ୍ଥ୍ୟ ବିଶ୍ଳେଷଣ କରନ୍ତୁ",
        downloadReport: "ଯୁକ୍ତ PDF ରିପୋର୍ଟ ଡାଉନଲୋଡ୍ କରନ୍ତୁ ↓",
        sharePDF: "PDF ସେୟାର କରନ୍ତୁ ↗",
        combinedReportNote: "ଯୁକ୍ତ AgriVision ରିପୋର୍ଟ ପାଇଁ ଉଭୟ ଯାଞ୍ଚ ସମାପ୍ତ କରନ୍ତୁ।",
        cnnDescription: "CNN ମଡେଲ୍ ଦ୍ୱାରା ରୋଗ ଚିହ୍ନଟ ପାଇଁ ପତ୍ରର ସ୍ପଷ୍ଟ ଛବି ଅପଲୋଡ୍ କରନ୍ତୁ।",
        uploadLeafImage: "ପତ୍ର ଛବି ଅପଲୋଡ୍ କରନ୍ତୁ",
        uploadInstructions: "ଛବିକୁ ଏଠାରେ ଟାଣି ଆଣନ୍ତୁ କିମ୍ବା ବାଛିବା ପାଇଁ କ୍ଲିକ୍ କରନ୍ତୁ।",
        supportedFormats: "ସମର୍ଥିତ ଫର୍ମାଟ୍: JPG, JPEG, PNG",
        maximumSize: "ସର୍ବାଧିକ ଫାଇଲ୍ ଆକାର: 5 MB",
        removeImage: "ଛବି ହଟାନ୍ତୁ",
        imageQualityNote: "ଭଲ ଫଳାଫଳ ପାଇଁ ଭଲ ଆଲୋକରେ ପ୍ରଭାବିତ ପତ୍ରର ସ୍ପଷ୍ଟ ଛବି ଅପଲୋଡ୍ କରନ୍ତୁ।",
        detectLeafDisease: "ପତ୍ର ରୋଗ ଚିହ୍ନଟ କରନ୍ତୁ",
        farmerSupport: "କୃଷକ ସହାୟତା ଓ ସମ୍ବଳ",
        governmentSchemes: "କୃଷକ ସେବା ଓ ସରକାରୀ ଯୋଜନା",
        governmentDescription: "କୃଷି ଯୋଜନା, ଚାଷ ସମ୍ବଳ ଓ ସରକାରୀ ସେବା ବିଷୟରେ ଜାଣନ୍ତୁ।",
        pmKisanDescription: "କୃଷକ ପଞ୍ଜୀକରଣ, e-KYC, ଲାଭାର୍ଥୀ ସୂଚନା ଓ ଦେୟ ସ୍ଥିତି ଦେଖନ୍ତୁ।",
        pmFasal: "ପ୍ରଧାନମନ୍ତ୍ରୀ ଫସଲ ବୀମା ଯୋଜନା",
        pmFasalDescription: "ଫସଲ ବୀମା, ଆବେଦନ ଓ ଦାବି ସମ୍ବନ୍ଧୀୟ ସୂଚନା ପାଆନ୍ତୁ।",
        visitPortal: "ସରକାରୀ ପୋର୍ଟାଲ୍ ଦେଖନ୍ତୁ →",
        insuranceHelpline: "ଫସଲ ବୀମା ହେଲ୍ପଲାଇନ୍",
        soilHealthCard: "ମୃତ୍ତିକା ସ୍ୱାସ୍ଥ୍ୟ କାର୍ଡ",
        soilCardDescription: "ମାଟି ପରୀକ୍ଷା ଓ ପୋଷକ ତତ୍ତ୍ୱ ସୁପାରିଶ ବିଷୟରେ ଜାଣନ୍ତୁ।",
        farmerPortal: "କୃଷକ ପୋର୍ଟାଲ୍",
        farmerPortalDescription: "କୃଷକଙ୍କ ପାଇଁ କୃଷି ସୂଚନା ଓ ଯୋଜନା ଦେଖନ୍ତୁ।",
        mkisanPortal: "ଏମ୍-କିସାନ୍ ପୋର୍ଟାଲ୍", mkisanDescription: "କୃଷକଙ୍କ ପାଇଁ ମୋବାଇଲ୍ ଆଧାରିତ କୃଷି ସୂଚନା ଓ ପରାମର୍ଶ ପାଆନ୍ତୁ।",
        importantInformation: "ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ସୂଚନା",
        servicesDisclaimer: "AgriVision ଏକ ସ୍ୱାଧୀନ ଶିକ୍ଷାମୂଳକ ପ୍ରକଳ୍ପ। ଏହା କୌଣସି ସରକାରୀ ବିଭାଗ ସହିତ ଜଡ଼ିତ ନୁହେଁ। ସରକାରୀ ଯୋଜନା ଓ ସେବା ପାଇଁ ଅଧିକାରିକ ପୋର୍ଟାଲ୍ ଯାଞ୍ଚ କରନ୍ତୁ।",
        aboutAgrivision: "AGRIVISION ବିଷୟରେ",
        technologyAgriculture: "କୃଷିକୁ ସମର୍ଥନ କରୁଥିବା ପ୍ରଯୁକ୍ତି",
        aboutDescription: "AgriVision ଏକ AI ଆଧାରିତ କୃଷି ପ୍ରକଳ୍ପ, ଯାହା ପରିବେଶ ତଥ୍ୟ ଓ ପତ୍ର ଛବି ମାଧ୍ୟମରେ ସମ୍ଭାବ୍ୟ ଫସଲ ରୋଗ ବିଷୟରେ ଜାଣିବାରେ ସାହାଯ୍ୟ କରେ।",
        platformDescription: "ଏହି ପ୍ଲାଟଫର୍ମ ଫସଲ ସ୍ୱାସ୍ଥ୍ୟ ବିଶ୍ଳେଷଣ ପାଇଁ Machine Learning ଓ Deep Learning ବ୍ୟବହାର କରେ।",
        footerTagline: "ସ୍ମାର୍ଟ ଓ ସୁସ୍ଥ କୃଷି ଭବିଷ୍ୟତ ଗଢ଼ିବା।",
        predictionDisclaimer: "AI ପୂର୍ବାନୁମାନ କେବଳ ଆକଳନ; ଏହା କୃଷି ବିଶେଷଜ୍ଞଙ୍କ ପରାମର୍ଶର ବିକଳ୍ପ ନୁହେଁ।",
        independentProject: "AgriVision ଏକ ସ୍ୱାଧୀନ ପ୍ରକଳ୍ପ, ସରକାରୀ ୱେବସାଇଟ୍ ନୁହେଁ।"
    }
};

const additionalTranslations = {
    bn: {
        home: "হোম",
        diseasePrediction: "রোগের পূর্বাভাস",
        environmentalAnalysis: "পরিবেশ বিশ্লেষণ",
        leafDetection: "পাতা পরীক্ষা",
        farmerServices: "কৃষক পরিষেবা",
        about: "আমাদের সম্পর্কে",
        contact: "যোগাযোগ",
        getStarted: "শুরু করুন →",
        heroTag: "🌿 স্মার্ট কৃষি প্রযুক্তি",
        heroTitle: "সুস্থ ফসল।<span>উন্নত আগামীকাল।</span>",
        heroDescription: "মাটি, আবহাওয়া এবং পাতার ছবি বিশ্লেষণের মাধ্যমে কৃষকদের সম্ভাব্য ফসলের রোগ শনাক্ত করতে সাহায্য করে।",
        predictCrop: "ফসলের রোগ পরীক্ষা করুন →",
        exploreServices: "কৃষক পরিষেবা দেখুন",
        easyToUse: "✓ ব্যবহার করা সহজ",
        aiPowered: "✓ AI বিশ্লেষণ",
        farmerFriendly: "✓ কৃষক-বান্ধব",
        smartFarming: "স্মার্ট কৃষি",
        healthierAgriculture: "উন্নত কৃষির জন্য প্রযুক্তি",
        growSmarter: "বুদ্ধিমত্তার সঙ্গে চাষ করুন",
        protectCrops: "আপনার ফসল রক্ষা করুন",
        weatherAnalysis: "আবহাওয়া বিশ্লেষণ",
        weatherDescription: "ফসলের স্বাস্থ্যে প্রভাব ফেলতে পারে এমন আবহাওয়ার অবস্থা বিশ্লেষণ করুন।",
        soilInsights: "মাটির তথ্য",
        soilDescription: "মাটির গুণাবলি এবং পুষ্টি উপাদানের তথ্য ব্যবহার করুন।",
        aiPrediction: "AI পূর্বাভাস",
        aiDescription: "মেশিন লার্নিংয়ের মাধ্যমে সম্ভাব্য ফসলের রোগ সম্পর্কে জানুন।",
        leafDiseaseDetection: "পাতার রোগ শনাক্তকরণ",
        leafDescription: "আপলোড করা পাতার ছবি থেকে সম্ভাব্য রোগ শনাক্ত করুন।",
        cropAssistant: "ফসল স্বাস্থ্য সহায়ক",
        checkCropHealth: "আপনার ফসলের স্বাস্থ্য পরীক্ষা করুন",
        analysisDescription: "কৃত্রিম বুদ্ধিমত্তার সাহায্যে ফসলের রোগ পরীক্ষা করার পদ্ধতি বেছে নিন।",
        environmentalPrediction: "🌦️ পরিবেশভিত্তিক পরীক্ষা",
        leafImageDetection: "🍃 পাতার ছবি পরীক্ষা",
        environmentalDiseasePrediction: "পরিবেশভিত্তিক রোগ পরীক্ষা",
        randomForestDescription: "Random Forest মডেলের মাধ্যমে মাটি ও আবহাওয়া বিশ্লেষণ করুন।",
        cropDetails: "🌾 ফসলের বিবরণ",
        selectCrop: "আপনার ফসল বেছে নিন",
        chooseCrop: "ফসল বেছে নিন",
        rice: "ধান",
        maize: "ভুট্টা",
        potato: "আলু",
        sugarcane: "আখ",
        tomato: "টমেটো",
        wheat: "গম",
        soilInformation: "🧪 মাটির তথ্য",
        soilMeasurements: "মাটি ও পুষ্টি উপাদানের পরিমাপ লিখুন।",
        weatherInformation: "🌦️ আবহাওয়ার তথ্য",
        weatherMeasurements: "আবহাওয়া ও পরিবেশের পরিমাপ লিখুন।",
        measurementNote: "সঠিক এককে পরিমাপ লিখুন। ভুল মান পূর্বাভাসকে প্রভাবিত করতে পারে।",
        analyzeCropHealth: "ফসলের স্বাস্থ্য বিশ্লেষণ করুন",
        downloadReport: "সম্মিলিত PDF রিপোর্ট ডাউনলোড করুন ↓",
        sharePDF: "PDF শেয়ার করুন ↗",
        combinedReportNote: "সম্মিলিত AgriVision রিপোর্টের জন্য দুটি পরীক্ষাই সম্পূর্ণ করুন।",
        cnnDescription: "CNN মডেলের মাধ্যমে রোগ শনাক্ত করতে পাতার পরিষ্কার ছবি আপলোড করুন।",
        uploadLeafImage: "পাতার ছবি আপলোড করুন",
        uploadInstructions: "ছবি এখানে টেনে আনুন অথবা বেছে নিতে ক্লিক করুন।",
        supportedFormats: "সমর্থিত ফরম্যাট: JPG, JPEG, PNG",
        maximumSize: "সর্বোচ্চ ফাইলের আকার: 5 MB",
        removeImage: "ছবি সরান",
        imageQualityNote: "ভালো ফলাফলের জন্য পর্যাপ্ত আলোতে আক্রান্ত পাতার পরিষ্কার ছবি আপলোড করুন।",
        detectLeafDisease: "পাতার রোগ শনাক্ত করুন",
        farmerSupport: "কৃষক সহায়তা ও সম্পদ",
        governmentSchemes: "কৃষক পরিষেবা ও সরকারি প্রকল্প",
        governmentDescription: "কৃষি প্রকল্প, চাষের সম্পদ এবং সরকারি পরিষেবা সম্পর্কে জানুন।",
        pmKisanDescription: "কৃষক নিবন্ধন, e-KYC, সুবিধাভোগীর তথ্য এবং পেমেন্টের অবস্থা দেখুন।",
        pmFasal: "প্রধানমন্ত্রী ফসল বীমা যোজনা",
        pmFasalDescription: "ফসল বীমা, আবেদন এবং দাবি সংক্রান্ত তথ্য দেখুন।",
        visitPortal: "সরকারি পোর্টাল দেখুন →",
        insuranceHelpline: "ফসল বীমা হেল্পলাইন",
        soilHealthCard: "মাটি স্বাস্থ্য কার্ড",
        soilCardDescription: "মাটি পরীক্ষা ও পুষ্টি উপাদানের সুপারিশ সম্পর্কে জানুন।",
        farmerPortal: "কৃষক পোর্টাল",
        farmerPortalDescription: "কৃষকদের জন্য কৃষি তথ্য এবং প্রকল্প খুঁজুন।",
        mkisanPortal: "এম-কিষাণ পোর্টাল", mkisanDescription: "কৃষকদের জন্য মোবাইলভিত্তিক কৃষি তথ্য ও পরামর্শ পরিষেবা দেখুন।",
        importantInformation: "গুরুত্বপূর্ণ তথ্য",
        servicesDisclaimer: "AgriVision একটি স্বাধীন শিক্ষামূলক প্রকল্প। এটি কোনো সরকারি বিভাগের সঙ্গে যুক্ত নয়। সরকারি প্রকল্প ও পরিষেবার সর্বশেষ তথ্য সরকারি পোর্টালে যাচাই করুন।",
        aboutAgrivision: "AGRIVISION সম্পর্কে",
        technologyAgriculture: "কৃষিকে সহায়তা করে এমন প্রযুক্তি",
        aboutDescription: "AgriVision একটি AI-ভিত্তিক কৃষি প্রকল্প, যা পরিবেশগত তথ্য ও পাতার ছবি বিশ্লেষণের মাধ্যমে সম্ভাব্য ফসলের রোগ সম্পর্কে জানতে সাহায্য করে।",
        platformDescription: "এই প্ল্যাটফর্মটি ফসলের স্বাস্থ্য বিশ্লেষণের জন্য Machine Learning ও Deep Learning ব্যবহার করে।",
        footerTagline: "স্মার্ট ও সুস্থ কৃষি ভবিষ্যৎ গড়ে তোলা।",
        predictionDisclaimer: "AI পূর্বাভাস অনুমানমাত্র; এটি কৃষি বিশেষজ্ঞের পরামর্শের বিকল্প নয়।",
        independentProject: "AgriVision একটি স্বাধীন প্রকল্প, সরকারি ওয়েবসাইট নয়।"
    },
    gu: {
        home: "હોમ",
        diseasePrediction: "રોગની આગાહી",
        environmentalAnalysis: "પર્યાવરણ વિશ્લેષણ",
        leafDetection: "પાંદડાની તપાસ",
        farmerServices: "ખેડૂત સેવાઓ",
        about: "અમારા વિશે",
        contact: "સંપર્ક",
        getStarted: "શરૂ કરો →",
        heroTag: "🌿 સ્માર્ટ કૃષિ ટેકનોલોજી",
        heroTitle: "સ્વસ્થ પાક.<span>સારું આવતીકાલ.</span>",
        heroDescription: "જમીન, હવામાન અને પાંદડાની તસવીરોના વિશ્લેષણ દ્વારા ખેડૂતોને પાકના સંભવિત રોગો ઓળખવામાં મદદ કરે છે.",
        predictCrop: "પાકનો રોગ તપાસો →",
        exploreServices: "ખેડૂત સેવાઓ જુઓ",
        easyToUse: "✓ ઉપયોગમાં સરળ",
        aiPowered: "✓ AI વિશ્લેષણ",
        farmerFriendly: "✓ ખેડૂત માટે ઉપયોગી",
        smartFarming: "સ્માર્ટ ખેતી",
        healthierAgriculture: "સારી ખેતી માટે ટેકનોલોજી",
        growSmarter: "સમજદારીથી ખેતી કરો",
        protectCrops: "તમારા પાકનું રક્ષણ કરો",
        weatherAnalysis: "હવામાન વિશ્લેષણ",
        weatherDescription: "પાકના સ્વાસ્થ્યને અસર કરી શકે તેવી હવામાન પરિસ્થિતિઓનું વિશ્લેષણ કરો.",
        soilInsights: "જમીનની માહિતી",
        soilDescription: "જમીનના ગુણધર્મો અને પોષક તત્વોની માહિતીનો ઉપયોગ કરો.",
        aiPrediction: "AI આગાહી",
        aiDescription: "મશીન લર્નિંગ દ્વારા પાકના સંભવિત રોગો વિશે જાણો.",
        leafDiseaseDetection: "પાંદડાના રોગની ઓળખ",
        leafDescription: "અપલોડ કરેલી પાંદડાની તસવીરમાંથી સંભવિત રોગ ઓળખો.",
        cropAssistant: "પાક આરોગ્ય સહાયક",
        checkCropHealth: "તમારા પાકનું સ્વાસ્થ્ય તપાસો",
        analysisDescription: "કૃત્રિમ બુદ્ધિમત્તા દ્વારા પાકના રોગ તપાસવાની રીત પસંદ કરો.",
        environmentalPrediction: "🌦️ પર્યાવરણ આધારિત તપાસ",
        leafImageDetection: "🍃 પાંદડાની તસવીર તપાસ",
        environmentalDiseasePrediction: "પર્યાવરણ આધારિત રોગ તપાસ",
        randomForestDescription: "Random Forest મોડેલથી જમીન અને હવામાનનું વિશ્લેષણ કરો.",
        cropDetails: "🌾 પાકની વિગતો",
        selectCrop: "તમારો પાક પસંદ કરો",
        chooseCrop: "પાક પસંદ કરો",
        rice: "ડાંગર",
        maize: "મકાઈ",
        potato: "બટાકા",
        sugarcane: "શેરડી",
        tomato: "ટામેટાં",
        wheat: "ઘઉં",
        soilInformation: "🧪 જમીનની માહિતી",
        soilMeasurements: "જમીન અને પોષક તત્વોના માપ દાખલ કરો.",
        weatherInformation: "🌦️ હવામાનની માહિતી",
        weatherMeasurements: "હવામાન અને પર્યાવરણના માપ દાખલ કરો.",
        measurementNote: "કૃપા કરીને યોગ્ય એકમોમાં માપ દાખલ કરો. ખોટા આંકડા આગાહીને અસર કરી શકે છે.",
        analyzeCropHealth: "પાકના સ્વાસ્થ્યનું વિશ્લેષણ કરો",
        downloadReport: "સંયુક્ત PDF રિપોર્ટ ડાઉનલોડ કરો ↓",
        sharePDF: "PDF શેર કરો ↗",
        combinedReportNote: "સંયુક્ત AgriVision રિપોર્ટ માટે બંને તપાસ પૂર્ણ કરો.",
        cnnDescription: "CNN મોડેલથી રોગ ઓળખવા માટે પાંદડાની સ્પષ્ટ તસવીર અપલોડ કરો.",
        uploadLeafImage: "પાંદડાની તસવીર અપલોડ કરો",
        uploadInstructions: "તસવીર અહીં ખેંચો અથવા પસંદ કરવા ક્લિક કરો.",
        supportedFormats: "સમર્થિત ફોર્મેટ: JPG, JPEG, PNG",
        maximumSize: "મહત્તમ ફાઇલ કદ: 5 MB",
        removeImage: "તસવીર દૂર કરો",
        imageQualityNote: "સારા પરિણામ માટે સારા પ્રકાશમાં અસરગ્રસ્ત પાંદડાની સ્પષ્ટ તસવીર અપલોડ કરો.",
        detectLeafDisease: "પાંદડાનો રોગ ઓળખો",
        farmerSupport: "ખેડૂત સહાય અને સંસાધનો",
        governmentSchemes: "ખેડૂત સેવાઓ અને સરકારી યોજનાઓ",
        governmentDescription: "કૃષિ યોજનાઓ, ખેતીના સંસાધનો અને સરકારી સેવાઓ વિશે જાણો.",
        pmKisanDescription: "ખેડૂત નોંધણી, e-KYC, લાભાર્થી માહિતી અને ચુકવણીની સ્થિતિ જુઓ.",
        pmFasal: "પ્રધાનમંત્રી ફસલ બીમા યોજના",
        pmFasalDescription: "પાક વીમા, અરજી અને દાવા સંબંધિત માહિતી મેળવો.",
        visitPortal: "સત્તાવાર પોર્ટલ જુઓ →",
        insuranceHelpline: "પાક વીમા હેલ્પલાઇન",
        soilHealthCard: "સોઇલ હેલ્થ કાર્ડ",
        soilCardDescription: "જમીન પરીક્ષણ અને પોષક તત્વોની ભલામણ વિશે જાણો.",
        farmerPortal: "ખેડૂત પોર્ટલ",
        farmerPortalDescription: "ખેડૂતો માટે કૃષિ માહિતી અને યોજનાઓ શોધો.",
        mkisanPortal: "એમ-કિસાન પોર્ટલ", mkisanDescription: "ખેડૂતો માટે મોબાઇલ આધારિત કૃષિ માહિતી અને સલાહ સેવાઓ જુઓ.",
        importantInformation: "મહત્વપૂર્ણ માહિતી",
        servicesDisclaimer: "AgriVision એક સ્વતંત્ર શૈક્ષણિક પ્રોજેક્ટ છે. તે કોઈ સરકારી વિભાગ સાથે જોડાયેલો નથી. સરકારી યોજનાઓની માહિતી સત્તાવાર પોર્ટલ પર તપાસો.",
        aboutAgrivision: "AGRIVISION વિશે",
        technologyAgriculture: "કૃષિને સહાય કરતી ટેકનોલોજી",
        aboutDescription: "AgriVision એક AI આધારિત કૃષિ પ્રોજેક્ટ છે, જે પર્યાવરણના ડેટા અને પાંદડાની તસવીરો દ્વારા સંભવિત પાકના રોગો ઓળખવામાં મદદ કરે છે.",
        platformDescription: "આ પ્લેટફોર્મ પાકના સ્વાસ્થ્ય વિશ્લેષણ માટે Machine Learning અને Deep Learningનો ઉપયોગ કરે છે.",
        footerTagline: "સ્માર્ટ અને સ્વસ્થ કૃષિ ભવિષ્યનું નિર્માણ.",
        predictionDisclaimer: "AI આગાહીઓ અંદાજ છે અને કૃષિ નિષ્ણાતની સલાહનો વિકલ્પ નથી.",
        independentProject: "AgriVision એક સ્વતંત્ર પ્રોજેક્ટ છે, સરકારી વેબસાઇટ નથી."
    },
    mr: {
        home: "मुख्यपृष्ठ",
        diseasePrediction: "रोगाचा अंदाज",
        environmentalAnalysis: "पर्यावरण विश्लेषण",
        leafDetection: "पानांची तपासणी",
        farmerServices: "शेतकरी सेवा",
        about: "आमच्याबद्दल",
        contact: "संपर्क",
        getStarted: "सुरू करा →",
        heroTag: "🌿 स्मार्ट कृषी तंत्रज्ञान",
        heroTitle: "निरोगी पीक.<span>उज्ज्वल उद्या.</span>",
        heroDescription: "माती, हवामान आणि पानांच्या प्रतिमांच्या विश्लेषणाद्वारे शेतकऱ्यांना पिकांचे संभाव्य रोग ओळखण्यास मदत.",
        predictCrop: "पिकाचा रोग तपासा →",
        exploreServices: "शेतकरी सेवा पहा",
        easyToUse: "✓ वापरण्यास सोपे",
        aiPowered: "✓ AI विश्लेषण",
        farmerFriendly: "✓ शेतकऱ्यांसाठी उपयुक्त",
        smartFarming: "स्मार्ट शेती",
        healthierAgriculture: "चांगल्या शेतीसाठी तंत्रज्ञान",
        growSmarter: "समजूतदारपणे शेती करा",
        protectCrops: "आपल्या पिकांचे संरक्षण करा",
        weatherAnalysis: "हवामान विश्लेषण",
        weatherDescription: "पिकांच्या आरोग्यावर परिणाम करणाऱ्या हवामान परिस्थितीचे विश्लेषण करा.",
        soilInsights: "मातीची माहिती",
        soilDescription: "मातीचे गुणधर्म आणि पोषक घटकांची माहिती वापरा.",
        aiPrediction: "AI अंदाज",
        aiDescription: "मशीन लर्निंगद्वारे पिकांच्या संभाव्य रोगांची माहिती मिळवा.",
        leafDiseaseDetection: "पानांच्या रोगांची ओळख",
        leafDescription: "अपलोड केलेल्या पानांच्या प्रतिमेतून संभाव्य रोग ओळखा.",
        cropAssistant: "पीक आरोग्य सहाय्यक",
        checkCropHealth: "आपल्या पिकाचे आरोग्य तपासा",
        analysisDescription: "कृत्रिम बुद्धिमत्तेद्वारे पीक रोग तपासण्याची पद्धत निवडा.",
        environmentalPrediction: "🌦️ पर्यावरणावर आधारित तपासणी",
        leafImageDetection: "🍃 पानांच्या प्रतिमेची तपासणी",
        environmentalDiseasePrediction: "पर्यावरणावर आधारित रोग तपासणी",
        randomForestDescription: "Random Forest मॉडेलद्वारे माती आणि हवामानाचे विश्लेषण करा.",
        cropDetails: "🌾 पिकाची माहिती",
        selectCrop: "आपले पीक निवडा",
        chooseCrop: "पीक निवडा",
        rice: "भात",
        maize: "मका",
        potato: "बटाटा",
        sugarcane: "ऊस",
        tomato: "टोमॅटो",
        wheat: "गहू",
        soilInformation: "🧪 मातीची माहिती",
        soilMeasurements: "माती आणि पोषक घटकांचे मोजमाप नोंदवा.",
        weatherInformation: "🌦️ हवामानाची माहिती",
        weatherMeasurements: "हवामान आणि पर्यावरणाचे मोजमाप नोंदवा.",
        measurementNote: "कृपया योग्य एककांमध्ये मोजमाप नोंदवा. चुकीच्या मूल्यांमुळे अंदाजावर परिणाम होऊ शकतो.",
        analyzeCropHealth: "पिकाच्या आरोग्याचे विश्लेषण करा",
        downloadReport: "एकत्रित PDF अहवाल डाउनलोड करा ↓",
        sharePDF: "PDF शेअर करा ↗",
        combinedReportNote: "एकत्रित AgriVision अहवालासाठी दोन्ही तपासण्या पूर्ण करा.",
        cnnDescription: "CNN मॉडेलद्वारे रोग ओळखण्यासाठी पानाची स्पष्ट प्रतिमा अपलोड करा.",
        uploadLeafImage: "पानाची प्रतिमा अपलोड करा",
        uploadInstructions: "प्रतिमा येथे ड्रॅग करा किंवा निवडण्यासाठी क्लिक करा.",
        supportedFormats: "समर्थित स्वरूप: JPG, JPEG, PNG",
        maximumSize: "कमाल फाइल आकार: 5 MB",
        removeImage: "प्रतिमा काढा",
        imageQualityNote: "चांगल्या निकालासाठी पुरेशा प्रकाशात बाधित पानाची स्पष्ट प्रतिमा अपलोड करा.",
        detectLeafDisease: "पानांचा रोग ओळखा",
        farmerSupport: "शेतकरी मदत आणि संसाधने",
        governmentSchemes: "शेतकरी सेवा आणि सरकारी योजना",
        governmentDescription: "कृषी योजना, शेतीची साधने आणि सरकारी सेवांची माहिती मिळवा.",
        pmKisanDescription: "शेतकरी नोंदणी, e-KYC, लाभार्थी माहिती आणि पेमेंटची स्थिती पहा.",
        pmFasal: "प्रधानमंत्री पीक विमा योजना",
        pmFasalDescription: "पीक विमा, अर्ज आणि दाव्यांची माहिती मिळवा.",
        visitPortal: "अधिकृत पोर्टल पहा →",
        insuranceHelpline: "पीक विमा हेल्पलाइन",
        soilHealthCard: "मृदा आरोग्य पत्रिका",
        soilCardDescription: "माती परीक्षण आणि पोषक घटकांच्या शिफारशींची माहिती मिळवा.",
        farmerPortal: "शेतकरी पोर्टल",
        farmerPortalDescription: "शेतकऱ्यांसाठी कृषी माहिती आणि योजना शोधा.",
        mkisanPortal: "एम-किसान पोर्टल", mkisanDescription: "शेतकऱ्यांसाठी मोबाइल आधारित कृषी माहिती आणि सल्ला सेवा पहा.",
        importantInformation: "महत्त्वाची माहिती",
        servicesDisclaimer: "AgriVision हा स्वतंत्र शैक्षणिक प्रकल्प आहे. तो कोणत्याही सरकारी विभागाशी संबंधित नाही. सरकारी योजनांची माहिती अधिकृत पोर्टलवर तपासा.",
        aboutAgrivision: "AGRIVISION बद्दल",
        technologyAgriculture: "शेतीला आधार देणारे तंत्रज्ञान",
        aboutDescription: "AgriVision हा AI आधारित कृषी प्रकल्प आहे. तो पर्यावरणीय माहिती आणि पानांच्या प्रतिमांद्वारे संभाव्य पीक रोग ओळखण्यास मदत करतो.",
        platformDescription: "हे प्लॅटफॉर्म पीक आरोग्य विश्लेषणासाठी Machine Learning आणि Deep Learning वापरते.",
        footerTagline: "स्मार्ट आणि निरोगी कृषी भविष्य घडवणे.",
        predictionDisclaimer: "AI अंदाज हे केवळ अंदाज आहेत; ते कृषी तज्ज्ञांच्या सल्ल्याचा पर्याय नाहीत.",
        independentProject: "AgriVision हा स्वतंत्र प्रकल्प आहे, सरकारी वेबसाइट नाही."
    },
    pa: {
        home: "ਮੁੱਖ ਪੰਨਾ",
        diseasePrediction: "ਬਿਮਾਰੀ ਦੀ ਭਵਿੱਖਬਾਣੀ",
        environmentalAnalysis: "ਵਾਤਾਵਰਣ ਵਿਸ਼ਲੇਸ਼ਣ",
        leafDetection: "ਪੱਤੇ ਦੀ ਜਾਂਚ",
        farmerServices: "ਕਿਸਾਨ ਸੇਵਾਵਾਂ",
        about: "ਸਾਡੇ ਬਾਰੇ",
        contact: "ਸੰਪਰਕ",
        getStarted: "ਸ਼ੁਰੂ ਕਰੋ →",
        heroTag: "🌿 ਸਮਾਰਟ ਖੇਤੀਬਾੜੀ ਤਕਨਾਲੋਜੀ",
        heroTitle: "ਸਿਹਤਮੰਦ ਫਸਲ।<span>ਬਿਹਤਰ ਭਵਿੱਖ।</span>",
        heroDescription: "ਮਿੱਟੀ, ਮੌਸਮ ਅਤੇ ਪੱਤਿਆਂ ਦੀਆਂ ਤਸਵੀਰਾਂ ਦੇ ਵਿਸ਼ਲੇਸ਼ਣ ਰਾਹੀਂ ਕਿਸਾਨਾਂ ਨੂੰ ਫਸਲਾਂ ਦੀਆਂ ਸੰਭਾਵਿਤ ਬਿਮਾਰੀਆਂ ਪਛਾਣਨ ਵਿੱਚ ਮਦਦ।",
        predictCrop: "ਫਸਲ ਦੀ ਬਿਮਾਰੀ ਜਾਂਚੋ →",
        exploreServices: "ਕਿਸਾਨ ਸੇਵਾਵਾਂ ਵੇਖੋ",
        easyToUse: "✓ ਵਰਤਣ ਵਿੱਚ ਆਸਾਨ",
        aiPowered: "✓ AI ਵਿਸ਼ਲੇਸ਼ਣ",
        farmerFriendly: "✓ ਕਿਸਾਨਾਂ ਲਈ ਲਾਭਦਾਇਕ",
        smartFarming: "ਸਮਾਰਟ ਖੇਤੀ",
        healthierAgriculture: "ਬਿਹਤਰ ਖੇਤੀ ਲਈ ਤਕਨਾਲੋਜੀ",
        growSmarter: "ਸਮਝਦਾਰੀ ਨਾਲ ਖੇਤੀ ਕਰੋ",
        protectCrops: "ਆਪਣੀਆਂ ਫਸਲਾਂ ਦੀ ਰੱਖਿਆ ਕਰੋ",
        weatherAnalysis: "ਮੌਸਮ ਵਿਸ਼ਲੇਸ਼ਣ",
        weatherDescription: "ਫਸਲ ਦੀ ਸਿਹਤ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕਰਨ ਵਾਲੀਆਂ ਮੌਸਮੀ ਸਥਿਤੀਆਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ।",
        soilInsights: "ਮਿੱਟੀ ਦੀ ਜਾਣਕਾਰੀ",
        soilDescription: "ਮਿੱਟੀ ਦੇ ਗੁਣਾਂ ਅਤੇ ਪੌਸ਼ਟਿਕ ਤੱਤਾਂ ਦੀ ਜਾਣਕਾਰੀ ਵਰਤੋ।",
        aiPrediction: "AI ਭਵਿੱਖਬਾਣੀ",
        aiDescription: "ਮਸ਼ੀਨ ਲਰਨਿੰਗ ਰਾਹੀਂ ਫਸਲਾਂ ਦੀਆਂ ਸੰਭਾਵਿਤ ਬਿਮਾਰੀਆਂ ਬਾਰੇ ਜਾਣੋ।",
        leafDiseaseDetection: "ਪੱਤੇ ਦੀ ਬਿਮਾਰੀ ਦੀ ਪਛਾਣ",
        leafDescription: "ਅਪਲੋਡ ਕੀਤੀ ਪੱਤੇ ਦੀ ਤਸਵੀਰ ਤੋਂ ਸੰਭਾਵਿਤ ਬਿਮਾਰੀ ਪਛਾਣੋ।",
        cropAssistant: "ਫਸਲ ਸਿਹਤ ਸਹਾਇਕ",
        checkCropHealth: "ਆਪਣੀ ਫਸਲ ਦੀ ਸਿਹਤ ਜਾਂਚੋ",
        analysisDescription: "ਕ੍ਰਿਤ੍ਰਿਮ ਬੁੱਧੀ ਰਾਹੀਂ ਫਸਲ ਦੀ ਬਿਮਾਰੀ ਜਾਂਚਣ ਦਾ ਤਰੀਕਾ ਚੁਣੋ।",
        environmentalPrediction: "🌦️ ਵਾਤਾਵਰਣ ਅਧਾਰਿਤ ਜਾਂਚ",
        leafImageDetection: "🍃 ਪੱਤੇ ਦੀ ਤਸਵੀਰ ਜਾਂਚ",
        environmentalDiseasePrediction: "ਵਾਤਾਵਰਣ ਅਧਾਰਿਤ ਬਿਮਾਰੀ ਜਾਂਚ",
        randomForestDescription: "Random Forest ਮਾਡਲ ਰਾਹੀਂ ਮਿੱਟੀ ਅਤੇ ਮੌਸਮ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ।",
        cropDetails: "🌾 ਫਸਲ ਦੀ ਜਾਣਕਾਰੀ",
        selectCrop: "ਆਪਣੀ ਫਸਲ ਚੁਣੋ",
        chooseCrop: "ਫਸਲ ਚੁਣੋ",
        rice: "ਝੋਨਾ",
        maize: "ਮੱਕੀ",
        potato: "ਆਲੂ",
        sugarcane: "ਗੰਨਾ",
        tomato: "ਟਮਾਟਰ",
        wheat: "ਕਣਕ",
        soilInformation: "🧪 ਮਿੱਟੀ ਦੀ ਜਾਣਕਾਰੀ",
        soilMeasurements: "ਮਿੱਟੀ ਅਤੇ ਪੌਸ਼ਟਿਕ ਤੱਤਾਂ ਦੇ ਮਾਪ ਦਰਜ ਕਰੋ।",
        weatherInformation: "🌦️ ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ",
        weatherMeasurements: "ਮੌਸਮ ਅਤੇ ਵਾਤਾਵਰਣ ਦੇ ਮਾਪ ਦਰਜ ਕਰੋ।",
        measurementNote: "ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਇਕਾਈਆਂ ਵਿੱਚ ਮਾਪ ਦਰਜ ਕਰੋ। ਗਲਤ ਮੁੱਲ ਭਵਿੱਖਬਾਣੀ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕਰ ਸਕਦੇ ਹਨ।",
        analyzeCropHealth: "ਫਸਲ ਦੀ ਸਿਹਤ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ",
        downloadReport: "ਸੰਯੁਕਤ PDF ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਕਰੋ ↓",
        sharePDF: "PDF ਸਾਂਝੀ ਕਰੋ ↗",
        combinedReportNote: "ਸੰਯੁਕਤ AgriVision ਰਿਪੋਰਟ ਲਈ ਦੋਵੇਂ ਜਾਂਚਾਂ ਪੂਰੀਆਂ ਕਰੋ।",
        cnnDescription: "CNN ਮਾਡਲ ਰਾਹੀਂ ਬਿਮਾਰੀ ਪਛਾਣਨ ਲਈ ਪੱਤੇ ਦੀ ਸਾਫ਼ ਤਸਵੀਰ ਅਪਲੋਡ ਕਰੋ।",
        uploadLeafImage: "ਪੱਤੇ ਦੀ ਤਸਵੀਰ ਅਪਲੋਡ ਕਰੋ",
        uploadInstructions: "ਤਸਵੀਰ ਇੱਥੇ ਖਿੱਚੋ ਜਾਂ ਚੁਣਨ ਲਈ ਕਲਿੱਕ ਕਰੋ।",
        supportedFormats: "ਸਮਰਥਿਤ ਫਾਰਮੈਟ: JPG, JPEG, PNG",
        maximumSize: "ਵੱਧ ਤੋਂ ਵੱਧ ਫਾਈਲ ਆਕਾਰ: 5 MB",
        removeImage: "ਤਸਵੀਰ ਹਟਾਓ",
        imageQualityNote: "ਚੰਗੇ ਨਤੀਜਿਆਂ ਲਈ ਚੰਗੀ ਰੌਸ਼ਨੀ ਵਿੱਚ ਪ੍ਰਭਾਵਿਤ ਪੱਤੇ ਦੀ ਸਾਫ਼ ਤਸਵੀਰ ਅਪਲੋਡ ਕਰੋ।",
        detectLeafDisease: "ਪੱਤੇ ਦੀ ਬਿਮਾਰੀ ਪਛਾਣੋ",
        farmerSupport: "ਕਿਸਾਨ ਸਹਾਇਤਾ ਅਤੇ ਸਰੋਤ",
        governmentSchemes: "ਕਿਸਾਨ ਸੇਵਾਵਾਂ ਅਤੇ ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ",
        governmentDescription: "ਖੇਤੀਬਾੜੀ ਯੋਜਨਾਵਾਂ, ਸਰੋਤਾਂ ਅਤੇ ਸਰਕਾਰੀ ਸੇਵਾਵਾਂ ਬਾਰੇ ਜਾਣੋ।",
        pmKisanDescription: "ਕਿਸਾਨ ਰਜਿਸਟ੍ਰੇਸ਼ਨ, e-KYC, ਲਾਭਪਾਤਰੀ ਜਾਣਕਾਰੀ ਅਤੇ ਭੁਗਤਾਨ ਦੀ ਸਥਿਤੀ ਵੇਖੋ।",
        pmFasal: "ਪ੍ਰਧਾਨ ਮੰਤਰੀ ਫਸਲ ਬੀਮਾ ਯੋਜਨਾ",
        pmFasalDescription: "ਫਸਲ ਬੀਮਾ, ਅਰਜ਼ੀ ਅਤੇ ਦਾਅਵੇ ਸੰਬੰਧੀ ਜਾਣਕਾਰੀ ਪ੍ਰਾਪਤ ਕਰੋ।",
        visitPortal: "ਅਧਿਕਾਰਤ ਪੋਰਟਲ ਵੇਖੋ →",
        insuranceHelpline: "ਫਸਲ ਬੀਮਾ ਹੈਲਪਲਾਈਨ",
        soilHealthCard: "ਮਿੱਟੀ ਸਿਹਤ ਕਾਰਡ",
        soilCardDescription: "ਮਿੱਟੀ ਦੀ ਜਾਂਚ ਅਤੇ ਪੌਸ਼ਟਿਕ ਤੱਤਾਂ ਦੀ ਸਿਫਾਰਸ਼ ਬਾਰੇ ਜਾਣੋ।",
        farmerPortal: "ਕਿਸਾਨ ਪੋਰਟਲ",
        farmerPortalDescription: "ਕਿਸਾਨਾਂ ਲਈ ਖੇਤੀਬਾੜੀ ਜਾਣਕਾਰੀ ਅਤੇ ਯੋਜਨਾਵਾਂ ਲੱਭੋ।",
        mkisanPortal: "ਐਮ-ਕਿਸਾਨ ਪੋਰਟਲ", mkisanDescription: "ਕਿਸਾਨਾਂ ਲਈ ਮੋਬਾਈਲ ਅਧਾਰਿਤ ਖੇਤੀਬਾੜੀ ਜਾਣਕਾਰੀ ਅਤੇ ਸਲਾਹ ਸੇਵਾਵਾਂ ਵੇਖੋ।",
        importantInformation: "ਮਹੱਤਵਪੂਰਨ ਜਾਣਕਾਰੀ",
        servicesDisclaimer: "AgriVision ਇੱਕ ਸੁਤੰਤਰ ਵਿਦਿਅਕ ਪ੍ਰੋਜੈਕਟ ਹੈ। ਇਹ ਕਿਸੇ ਸਰਕਾਰੀ ਵਿਭਾਗ ਨਾਲ ਸੰਬੰਧਿਤ ਨਹੀਂ ਹੈ। ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ ਦੀ ਜਾਣਕਾਰੀ ਅਧਿਕਾਰਤ ਪੋਰਟਲ 'ਤੇ ਜਾਂਚੋ।",
        aboutAgrivision: "AGRIVISION ਬਾਰੇ",
        technologyAgriculture: "ਖੇਤੀਬਾੜੀ ਦੀ ਮਦਦ ਕਰਨ ਵਾਲੀ ਤਕਨਾਲੋਜੀ",
        aboutDescription: "AgriVision ਇੱਕ AI ਅਧਾਰਿਤ ਖੇਤੀਬਾੜੀ ਪ੍ਰੋਜੈਕਟ ਹੈ, ਜੋ ਵਾਤਾਵਰਣੀ ਡਾਟਾ ਅਤੇ ਪੱਤਿਆਂ ਦੀਆਂ ਤਸਵੀਰਾਂ ਰਾਹੀਂ ਸੰਭਾਵਿਤ ਫਸਲ ਬਿਮਾਰੀਆਂ ਪਛਾਣਨ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।",
        platformDescription: "ਇਹ ਪਲੇਟਫਾਰਮ ਫਸਲ ਸਿਹਤ ਵਿਸ਼ਲੇਸ਼ਣ ਲਈ Machine Learning ਅਤੇ Deep Learning ਵਰਤਦਾ ਹੈ।",
        footerTagline: "ਸਮਾਰਟ ਅਤੇ ਸਿਹਤਮੰਦ ਖੇਤੀਬਾੜੀ ਭਵਿੱਖ ਬਣਾਉਣਾ।",
        predictionDisclaimer: "AI ਭਵਿੱਖਬਾਣੀਆਂ ਅੰਦਾਜ਼ੇ ਹਨ ਅਤੇ ਖੇਤੀਬਾੜੀ ਮਾਹਰ ਦੀ ਸਲਾਹ ਦਾ ਬਦਲ ਨਹੀਂ ਹਨ।",
        independentProject: "AgriVision ਇੱਕ ਸੁਤੰਤਰ ਪ੍ਰੋਜੈਕਟ ਹੈ, ਸਰਕਾਰੀ ਵੈੱਬਸਾਈਟ ਨਹੀਂ।"
    },
    te: {
        home: "హోమ్",
        diseasePrediction: "వ్యాధి అంచనా",
        environmentalAnalysis: "పర్యావరణ విశ్లేషణ",
        leafDetection: "ఆకు పరీక్ష",
        farmerServices: "రైతు సేవలు",
        about: "మా గురించి",
        contact: "సంప్రదించండి",
        getStarted: "ప్రారంభించండి →",
        heroTag: "🌿 స్మార్ట్ వ్యవసాయ సాంకేతికత",
        heroTitle: "ఆరోగ్యకరమైన పంట.<span>మంచి రేపటి కోసం.</span>",
        heroDescription: "నేల, వాతావరణం మరియు ఆకు చిత్రాల విశ్లేషణ ద్వారా రైతులకు పంట వ్యాధులను గుర్తించడంలో సహాయం.",
        predictCrop: "పంట వ్యాధిని పరీక్షించండి →",
        exploreServices: "రైతు సేవలను చూడండి",
        easyToUse: "✓ ఉపయోగించడానికి సులభం",
        aiPowered: "✓ AI విశ్లేషణ",
        farmerFriendly: "✓ రైతులకు అనుకూలం",
        smartFarming: "స్మార్ట్ వ్యవసాయం",
        healthierAgriculture: "మెరుగైన వ్యవసాయం కోసం సాంకేతికత",
        growSmarter: "తెలివిగా సాగు చేయండి",
        protectCrops: "మీ పంటలను రక్షించండి",
        weatherAnalysis: "వాతావరణ విశ్లేషణ",
        weatherDescription: "పంట ఆరోగ్యాన్ని ప్రభావితం చేసే వాతావరణ పరిస్థితులను విశ్లేషించండి.",
        soilInsights: "నేల సమాచారం",
        soilDescription: "నేల లక్షణాలు మరియు పోషకాల సమాచారాన్ని ఉపయోగించండి.",
        aiPrediction: "AI అంచనా",
        aiDescription: "మెషిన్ లెర్నింగ్ ద్వారా పంట వ్యాధుల గురించి తెలుసుకోండి.",
        leafDiseaseDetection: "ఆకు వ్యాధి గుర్తింపు",
        leafDescription: "అప్‌లోడ్ చేసిన ఆకు చిత్రం నుండి వ్యాధులను గుర్తించండి.",
        cropAssistant: "పంట ఆరోగ్య సహాయకుడు",
        checkCropHealth: "మీ పంట ఆరోగ్యాన్ని తనిఖీ చేయండి",
        analysisDescription: "కృత్రిమ మేధస్సుతో పంట వ్యాధులను తనిఖీ చేసే పద్ధతిని ఎంచుకోండి.",
        environmentalPrediction: "🌦️ పర్యావరణ ఆధారిత అంచనా",
        leafImageDetection: "🍃 ఆకు చిత్రం ద్వారా గుర్తింపు",
        environmentalDiseasePrediction: "పర్యావరణ ఆధారిత వ్యాధి అంచనా",
        randomForestDescription: "Random Forest మోడల్ ద్వారా నేల మరియు వాతావరణ పరిస్థితులను విశ్లేషించండి.",
        cropDetails: "🌾 పంట వివరాలు",
        selectCrop: "మీ పంటను ఎంచుకోండి",
        chooseCrop: "పంటను ఎంచుకోండి",
        rice: "వరి",
        maize: "మొక్కజొన్న",
        potato: "బంగాళాదుంప",
        sugarcane: "చెరకు",
        tomato: "టమాటా",
        wheat: "గోధుమ",
        soilInformation: "🧪 నేల సమాచారం",
        soilMeasurements: "నేల మరియు పోషకాల కొలతలను నమోదు చేయండి.",
        weatherInformation: "🌦️ వాతావరణ సమాచారం",
        weatherMeasurements: "వాతావరణ మరియు పర్యావరణ కొలతలను నమోదు చేయండి.",
        measurementNote: "దయచేసి సరైన ప్రమాణాల్లో కొలతలను నమోదు చేయండి. తప్పు విలువలు అంచనాను ప్రభావితం చేయవచ్చు.",
        analyzeCropHealth: "పంట ఆరోగ్యాన్ని విశ్లేషించండి",
        downloadReport: "సంయుక్త PDF నివేదికను డౌన్‌లోడ్ చేయండి ↓",
        sharePDF: "PDF పంచుకోండి ↗",
        combinedReportNote: "సంయుక్త AgriVision నివేదిక కోసం రెండు పరీక్షలను పూర్తి చేయండి.",
        cnnDescription: "CNN మోడల్ ద్వారా వ్యాధులను గుర్తించడానికి స్పష్టమైన ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి.",
        uploadLeafImage: "ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి",
        uploadInstructions: "చిత్రాన్ని ఇక్కడికి లాగండి లేదా ఎంచుకోవడానికి క్లిక్ చేయండి.",
        supportedFormats: "మద్దతు ఉన్న ఫార్మాట్‌లు: JPG, JPEG, PNG",
        maximumSize: "గరిష్ఠ ఫైల్ పరిమాణం: 5 MB",
        removeImage: "చిత్రాన్ని తొలగించండి",
        imageQualityNote: "మెరుగైన ఫలితాల కోసం మంచి వెలుతురులో ప్రభావిత ఆకు యొక్క స్పష్టమైన చిత్రాన్ని అప్‌లోడ్ చేయండి.",
        detectLeafDisease: "ఆకు వ్యాధిని గుర్తించండి",
        farmerSupport: "రైతు సహాయం మరియు వనరులు",
        governmentSchemes: "రైతు సేవలు మరియు ప్రభుత్వ పథకాలు",
        governmentDescription: "వ్యవసాయ పథకాలు, వనరులు మరియు ప్రభుత్వ సేవల గురించి తెలుసుకోండి.",
        pmKisanDescription: "రైతు నమోదు, e-KYC, లబ్ధిదారుల సమాచారం మరియు చెల్లింపు స్థితిని చూడండి.",
        pmFasal: "ప్రధానమంత్రి ఫసల్ బీమా యోజన",
        pmFasalDescription: "పంట బీమా, దరఖాస్తు మరియు క్లెయిమ్ వివరాలను తెలుసుకోండి.",
        visitPortal: "అధికారిక పోర్టల్‌ను సందర్శించండి →",
        insuranceHelpline: "పంట బీమా హెల్ప్‌లైన్",
        soilHealthCard: "నేల ఆరోగ్య కార్డు",
        soilCardDescription: "నేల పరీక్ష మరియు పోషకాల సిఫార్సుల గురించి తెలుసుకోండి.",
        farmerPortal: "రైతు పోర్టల్",
        farmerPortalDescription: "రైతుల కోసం వ్యవసాయ సమాచారం మరియు పథకాలను కనుగొనండి.",
        mkisanPortal: "ఎం-కిసాన్ పోర్టల్", mkisanDescription: "రైతుల కోసం మొబైల్ ఆధారిత వ్యవసాయ సమాచారం మరియు సలహా సేవలను చూడండి.",
        importantInformation: "ముఖ్యమైన సమాచారం",
        servicesDisclaimer: "AgriVision ఒక స్వతంత్ర విద్యా ప్రాజెక్ట్. ఇది ఏ ప్రభుత్వ శాఖతోనూ అనుబంధించబడలేదు. ప్రభుత్వ పథకాల తాజా సమాచారాన్ని అధికారిక పోర్టల్‌లో తనిఖీ చేయండి.",
        aboutAgrivision: "AGRIVISION గురించి",
        technologyAgriculture: "వ్యవసాయానికి మద్దతు ఇచ్చే సాంకేతికత",
        aboutDescription: "AgriVision అనేది AI ఆధారిత వ్యవసాయ ప్రాజెక్ట్. ఇది పర్యావరణ డేటా మరియు ఆకు చిత్రాల ద్వారా సంభావ్య పంట వ్యాధులను గుర్తించడంలో సహాయపడుతుంది.",
        platformDescription: "ఈ ప్లాట్‌ఫారమ్ పంట ఆరోగ్య విశ్లేషణ కోసం Machine Learning మరియు Deep Learning ఉపయోగిస్తుంది.",
        footerTagline: "స్మార్ట్ మరియు ఆరోగ్యకరమైన వ్యవసాయ భవిష్యత్తును నిర్మించడం.",
        predictionDisclaimer: "AI అంచనాలు కేవలం అంచనాలు మాత్రమే; అవి వ్యవసాయ నిపుణుల సలహాకు ప్రత్యామ్నాయం కావు.",
        independentProject: "AgriVision ఒక స్వతంత్ర ప్రాజెక్ట్, ప్రభుత్వ వెబ్‌సైట్ కాదు."
    },
    ta: {
        home: "முகப்பு",
        diseasePrediction: "நோய் கணிப்பு",
        environmentalAnalysis: "சுற்றுச்சூழல் பகுப்பாய்வு",
        leafDetection: "இலை பரிசோதனை",
        farmerServices: "விவசாயி சேவைகள்",
        about: "எங்களைப் பற்றி",
        contact: "தொடர்பு",
        getStarted: "தொடங்குங்கள் →",
        heroTag: "🌿 நவீன வேளாண் தொழில்நுட்பம்",
        heroTitle: "ஆரோக்கியமான பயிர்.<span>சிறந்த எதிர்காலம்.</span>",
        heroDescription: "மண், வானிலை மற்றும் இலைப் படங்களை ஆய்வு செய்வதன் மூலம் பயிர் நோய்களைக் கண்டறிய விவசாயிகளுக்கு உதவுகிறது.",
        predictCrop: "பயிர் நோயைச் சரிபார்க்கவும் →",
        exploreServices: "விவசாயி சேவைகளைப் பார்க்கவும்",
        easyToUse: "✓ பயன்படுத்த எளிது",
        aiPowered: "✓ AI பகுப்பாய்வு",
        farmerFriendly: "✓ விவசாயிகளுக்கு ஏற்றது",
        smartFarming: "நவீன விவசாயம்",
        healthierAgriculture: "சிறந்த விவசாயத்திற்கான தொழில்நுட்பம்",
        growSmarter: "புத்திசாலித்தனமாக விவசாயம் செய்யுங்கள்",
        protectCrops: "உங்கள் பயிர்களைப் பாதுகாக்கவும்",
        weatherAnalysis: "வானிலை பகுப்பாய்வு",
        weatherDescription: "பயிர்களின் ஆரோக்கியத்தை பாதிக்கக்கூடிய வானிலை நிலைகளை ஆய்வு செய்யுங்கள்.",
        soilInsights: "மண் தகவல்கள்",
        soilDescription: "மண்ணின் பண்புகள் மற்றும் ஊட்டச்சத்து தகவல்களைப் பயன்படுத்துங்கள்.",
        aiPrediction: "AI கணிப்பு",
        aiDescription: "இயந்திரக் கற்றல் மூலம் பயிர்களின் சாத்தியமான நோய்களை அறியுங்கள்.",
        leafDiseaseDetection: "இலை நோய் கண்டறிதல்",
        leafDescription: "பதிவேற்றிய இலைப் படத்திலிருந்து சாத்தியமான நோய்களைக் கண்டறியுங்கள்.",
        cropAssistant: "பயிர் ஆரோக்கிய உதவியாளர்",
        checkCropHealth: "உங்கள் பயிரின் ஆரோக்கியத்தைச் சரிபார்க்கவும்",
        analysisDescription: "செயற்கை நுண்ணறிவு மூலம் பயிர் நோய்களைச் சரிபார்க்கும் முறையைத் தேர்ந்தெடுக்கவும்.",
        environmentalPrediction: "🌦️ சுற்றுச்சூழல் அடிப்படையிலான கணிப்பு",
        leafImageDetection: "🍃 இலைப் பட ஆய்வு",
        environmentalDiseasePrediction: "சுற்றுச்சூழல் நோய் கணிப்பு",
        randomForestDescription: "Random Forest மாதிரி மூலம் மண் மற்றும் வானிலையை ஆய்வு செய்யுங்கள்.",
        cropDetails: "🌾 பயிர் விவரங்கள்",
        selectCrop: "உங்கள் பயிரைத் தேர்ந்தெடுக்கவும்",
        chooseCrop: "பயிரைத் தேர்ந்தெடுக்கவும்",
        rice: "நெல்",
        maize: "மக்காச்சோளம்",
        potato: "உருளைக்கிழங்கு",
        sugarcane: "கரும்பு",
        tomato: "தக்காளி",
        wheat: "கோதுமை",
        soilInformation: "🧪 மண் தகவல்கள்",
        soilMeasurements: "மண் மற்றும் ஊட்டச்சத்து அளவுகளை உள்ளிடவும்.",
        weatherInformation: "🌦️ வானிலை தகவல்கள்",
        weatherMeasurements: "வானிலை மற்றும் சுற்றுச்சூழல் அளவுகளை உள்ளிடவும்.",
        measurementNote: "சரியான அலகுகளில் அளவுகளை உள்ளிடவும். தவறான மதிப்புகள் கணிப்பைப் பாதிக்கலாம்.",
        analyzeCropHealth: "பயிர் ஆரோக்கியத்தைப் பகுப்பாய்வு செய்யுங்கள்",
        downloadReport: "ஒருங்கிணைந்த PDF அறிக்கையைப் பதிவிறக்கவும் ↓",
        sharePDF: "PDF பகிரவும் ↗",
        combinedReportNote: "ஒருங்கிணைந்த AgriVision அறிக்கைக்காக இரண்டு சோதனைகளையும் முடிக்கவும்.",
        cnnDescription: "CNN மாதிரி மூலம் நோயைக் கண்டறிய தெளிவான இலைப் படத்தைப் பதிவேற்றவும்.",
        uploadLeafImage: "இலைப் படத்தைப் பதிவேற்றவும்",
        uploadInstructions: "படத்தை இங்கே இழுத்து விடவும் அல்லது தேர்வு செய்யக் கிளிக் செய்யவும்.",
        supportedFormats: "ஆதரிக்கப்படும் வடிவங்கள்: JPG, JPEG, PNG",
        maximumSize: "அதிகபட்ச கோப்பு அளவு: 5 MB",
        removeImage: "படத்தை அகற்றவும்",
        imageQualityNote: "சிறந்த முடிவுகளுக்கு நல்ல வெளிச்சத்தில் பாதிக்கப்பட்ட இலையின் தெளிவான படத்தைப் பதிவேற்றவும்.",
        detectLeafDisease: "இலை நோயைக் கண்டறியவும்",
        farmerSupport: "விவசாயி உதவி மற்றும் வளங்கள்",
        governmentSchemes: "விவசாயி சேவைகள் மற்றும் அரசு திட்டங்கள்",
        governmentDescription: "வேளாண் திட்டங்கள், விவசாய வளங்கள் மற்றும் அரசு சேவைகளைப் பற்றி அறியுங்கள்.",
        pmKisanDescription: "விவசாயி பதிவு, e-KYC, பயனாளி தகவல் மற்றும் பணம் செலுத்தும் நிலையைப் பார்க்கவும்.",
        pmFasal: "பிரதமர் பயிர் காப்பீட்டுத் திட்டம்",
        pmFasalDescription: "பயிர் காப்பீடு, விண்ணப்பம் மற்றும் கோரிக்கை தொடர்பான தகவல்களைப் பெறுங்கள்.",
        visitPortal: "அதிகாரப்பூர்வ இணையதளத்தைப் பார்க்கவும் →",
        insuranceHelpline: "பயிர் காப்பீட்டு உதவி எண்",
        soilHealthCard: "மண் சுகாதார அட்டை",
        soilCardDescription: "மண் பரிசோதனை மற்றும் ஊட்டச்சத்து பரிந்துரைகளைப் பற்றி அறியுங்கள்.",
        farmerPortal: "விவசாயி இணையதளம்",
        farmerPortalDescription: "விவசாயிகளுக்கான வேளாண் தகவல்கள் மற்றும் திட்டங்களைக் கண்டறியுங்கள்.",
        mkisanPortal: "எம்-கிசான் இணையதளம்", mkisanDescription: "விவசாயிகளுக்கான கைப்பேசி வேளாண் தகவல் மற்றும் ஆலோசனை சேவைகளைப் பார்க்கவும்.",
        importantInformation: "முக்கியமான தகவல்",
        servicesDisclaimer: "AgriVision ஒரு சுயாதீன கல்வித் திட்டமாகும். இது எந்த அரசு துறையுடனும் இணைக்கப்படவில்லை. அரசு திட்டங்களின் சமீபத்திய தகவல்களை அதிகாரப்பூர்வ இணையதளங்களில் சரிபார்க்கவும்.",
        aboutAgrivision: "AGRIVISION பற்றி",
        technologyAgriculture: "வேளாண்மைக்கு ஆதரவான தொழில்நுட்பம்",
        aboutDescription: "AgriVision என்பது சுற்றுச்சூழல் தரவு மற்றும் இலைப் படங்கள் மூலம் சாத்தியமான பயிர் நோய்களைக் கண்டறிய உதவும் AI அடிப்படையிலான வேளாண் திட்டமாகும்.",
        platformDescription: "இந்தத் தளம் பயிர் ஆரோக்கியப் பகுப்பாய்விற்கு Machine Learning மற்றும் Deep Learning பயன்படுத்துகிறது.",
        footerTagline: "சிறந்த மற்றும் ஆரோக்கியமான வேளாண் எதிர்காலத்தை உருவாக்குதல்.",
        predictionDisclaimer: "AI கணிப்புகள் மதிப்பீடுகள் மட்டுமே; அவை வேளாண் நிபுணர் ஆலோசனைக்கு மாற்றாகாது.",
        independentProject: "AgriVision ஒரு சுயாதீன திட்டம்; அரசு இணையதளம் அல்ல."
    }
};

Object.assign(translations, additionalTranslations);

const fieldTranslations = {
    hi: {
        Nitrogen: "नाइट्रोजन",
        Phosphorus: "फॉस्फोरस",
        Potassium: "पोटैशियम",
        pH_Value: "मिट्टी का pH",
        Soil_Temperature: "मिट्टी का तापमान",
        Humidity: "नमी",
        Rainfall: "वर्षा",
        Weather_Temp_F: "मौसम का तापमान",
        Weather_Humidity: "मौसम की नमी",
        Cloud_Cover_pct: "बादलों का आवरण",
        Wind_Speed_kmh: "हवा की गति",
        Rolling_Rainfall_mm: "कुल वर्षा",
        Temp_Variance: "तापमान में बदलाव"
    },
    or: {
        Nitrogen: "ନାଇଟ୍ରୋଜେନ୍",
        Phosphorus: "ଫସଫରସ୍",
        Potassium: "ପୋଟାସିୟମ୍",
        pH_Value: "ମାଟିର pH",
        Soil_Temperature: "ମାଟିର ତାପମାତ୍ରା",
        Humidity: "ଆର୍ଦ୍ରତା",
        Rainfall: "ବର୍ଷା",
        Weather_Temp_F: "ପାଣିପାଗ ତାପମାତ୍ରା",
        Weather_Humidity: "ପାଣିପାଗ ଆର୍ଦ୍ରତା",
        Cloud_Cover_pct: "ମେଘ ଆବରଣ",
        Wind_Speed_kmh: "ପବନର ବେଗ",
        Rolling_Rainfall_mm: "ମୋଟ ବର୍ଷା",
        Temp_Variance: "ତାପମାତ୍ରା ପରିବର୍ତ୍ତନ"
    },
    bn: {
        Nitrogen: "নাইট্রোজেন",
        Phosphorus: "ফসফরাস",
        Potassium: "পটাশিয়াম",
        pH_Value: "মাটির pH",
        Soil_Temperature: "মাটির তাপমাত্রা",
        Humidity: "আর্দ্রতা",
        Rainfall: "বৃষ্টিপাত",
        Weather_Temp_F: "আবহাওয়ার তাপমাত্রা",
        Weather_Humidity: "আবহাওয়ার আর্দ্রতা",
        Cloud_Cover_pct: "মেঘের আবরণ",
        Wind_Speed_kmh: "বাতাসের গতি",
        Rolling_Rainfall_mm: "মোট বৃষ্টিপাত",
        Temp_Variance: "তাপমাত্রার পরিবর্তন"
    },
    gu: {
        Nitrogen: "નાઇટ્રોજન",
        Phosphorus: "ફોસ્ફરસ",
        Potassium: "પોટેશિયમ",
        pH_Value: "જમીનનો pH",
        Soil_Temperature: "જમીનનું તાપમાન",
        Humidity: "ભેજ",
        Rainfall: "વરસાદ",
        Weather_Temp_F: "હવામાનનું તાપમાન",
        Weather_Humidity: "હવામાનની ભેજ",
        Cloud_Cover_pct: "વાદળોનું આવરણ",
        Wind_Speed_kmh: "પવનની ગતિ",
        Rolling_Rainfall_mm: "કુલ વરસાદ",
        Temp_Variance: "તાપમાનમાં ફેરફાર"
    },
    mr: {
        Nitrogen: "नायट्रोजन",
        Phosphorus: "फॉस्फरस",
        Potassium: "पोटॅशियम",
        pH_Value: "मातीचा pH",
        Soil_Temperature: "मातीचे तापमान",
        Humidity: "आर्द्रता",
        Rainfall: "पाऊस",
        Weather_Temp_F: "हवेचे तापमान",
        Weather_Humidity: "हवेतील आर्द्रता",
        Cloud_Cover_pct: "ढगांचे आवरण",
        Wind_Speed_kmh: "वाऱ्याचा वेग",
        Rolling_Rainfall_mm: "एकूण पाऊस",
        Temp_Variance: "तापमानातील बदल"
    },
    pa: {
        Nitrogen: "ਨਾਈਟ੍ਰੋਜਨ",
        Phosphorus: "ਫਾਸਫੋਰਸ",
        Potassium: "ਪੋਟਾਸ਼ੀਅਮ",
        pH_Value: "ਮਿੱਟੀ ਦਾ pH",
        Soil_Temperature: "ਮਿੱਟੀ ਦਾ ਤਾਪਮਾਨ",
        Humidity: "ਨਮੀ",
        Rainfall: "ਮੀਂਹ",
        Weather_Temp_F: "ਮੌਸਮ ਦਾ ਤਾਪਮਾਨ",
        Weather_Humidity: "ਮੌਸਮ ਦੀ ਨਮੀ",
        Cloud_Cover_pct: "ਬੱਦਲਾਂ ਦੀ ਮਾਤਰਾ",
        Wind_Speed_kmh: "ਹਵਾ ਦੀ ਗਤੀ",
        Rolling_Rainfall_mm: "ਕੁੱਲ ਮੀਂਹ",
        Temp_Variance: "ਤਾਪਮਾਨ ਵਿੱਚ ਤਬਦੀਲੀ"
    },
    te: {
        Nitrogen: "నత్రజని",
        Phosphorus: "భాస్వరం",
        Potassium: "పొటాషియం",
        pH_Value: "నేల pH",
        Soil_Temperature: "నేల ఉష్ణోగ్రత",
        Humidity: "తేమ",
        Rainfall: "వర్షపాతం",
        Weather_Temp_F: "వాతావరణ ఉష్ణోగ్రత",
        Weather_Humidity: "వాతావరణ తేమ",
        Cloud_Cover_pct: "మేఘాల కవచం",
        Wind_Speed_kmh: "గాలి వేగం",
        Rolling_Rainfall_mm: "మొత్తం వర్షపాతం",
        Temp_Variance: "ఉష్ణోగ్రత మార్పు"
    },
    ta: {
        Nitrogen: "நைட்ரஜன்",
        Phosphorus: "பாஸ்பரஸ்",
        Potassium: "பொட்டாசியம்",
        pH_Value: "மண்ணின் pH",
        Soil_Temperature: "மண் வெப்பநிலை",
        Humidity: "ஈரப்பதம்",
        Rainfall: "மழைப்பொழிவு",
        Weather_Temp_F: "வானிலை வெப்பநிலை",
        Weather_Humidity: "வானிலை ஈரப்பதம்",
        Cloud_Cover_pct: "மேக மூட்டம்",
        Wind_Speed_kmh: "காற்றின் வேகம்",
        Rolling_Rainfall_mm: "மொத்த மழைப்பொழிவு",
        Temp_Variance: "வெப்பநிலை மாற்றம்"
    }
};

function closeMobileMenu() {
    if (!navLinks || !navMenuToggle) return;

    navLinks.classList.remove("mobile-menu-open");
    navMenuToggle.setAttribute("aria-expanded", "false");
    navMenuToggle.setAttribute("aria-label", translateText("openMenu"));
}

if (navbar && navMenuToggle && navLinks) {
    navMenuToggle.addEventListener("click", function(event) {
        event.stopPropagation();

        const isOpen = navLinks.classList.toggle("mobile-menu-open");

        navMenuToggle.setAttribute("aria-expanded", String(isOpen));
        navMenuToggle.setAttribute(
            "aria-label",
            translateText(isOpen ? "closeMenu" : "openMenu")
        );
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", function(event) {
        if (
            !navbar.contains(event.target) &&
            !navMenuToggle.contains(event.target)
        ) {
            closeMobileMenu();
        }
    });

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });

    window.addEventListener("resize", function() {
        if (window.innerWidth > 850) {
            closeMobileMenu();
        }
    });
}

function generateInputs(featureList, container) {
    if (!container) return;

    container.replaceChildren();

    featureList.forEach(feature => {
        const group = document.createElement("div");
        group.className = "input-group";

        const label = document.createElement("label");
        label.htmlFor = feature;
        label.dataset.featureLabel = feature;
        label.textContent = getFeatureLabel(feature);

        const input = document.createElement("input");
        input.type = "number";
        input.id = feature;
        input.name = feature;
        input.step = "any";
        input.required = true;

        group.append(label, input);
        container.appendChild(group);
    });
}

generateInputs(soilFeatures, soilFields);
generateInputs(weatherFeatures, weatherFields);

if (pdfReportActions && predictionContainer) {
    const leafSection = document.getElementById("leaf-disease");

    if (leafSection) {
        predictionContainer.insertBefore(
            pdfReportActions,
            leafSection.nextSibling
        );
    } else {
        predictionContainer.appendChild(pdfReportActions);
    }
}

function createConfidenceBar(value) {
    const safeValue = Math.min(100, Math.max(0, Number(value) || 0));

    const track = document.createElement("div");
    track.className = "confidence-track";

    const fill = document.createElement("div");
    fill.className = "confidence-fill";
    fill.style.width = safeValue + "%";

    track.appendChild(fill);

    return track;
}

function addInformationSection(container, title, items) {
    if (!Array.isArray(items) || items.length === 0) return;

    const heading = document.createElement("h3");
    heading.textContent = title;

    const list = document.createElement("ul");

    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = translateDiseaseContent(item);
        list.appendChild(li);
    });

    container.append(heading, list);
}

const diseaseContentTranslations = {
    hi: {
        "a destructive caterpillar pest that commonly attacks maize.": "मक्का की फसल पर हमला करने वाला एक विनाशकारी इल्ली कीट।",
        "holes in leaves": "पत्तियों में छेद होना",
        "window-pane feeding damage": "पत्तियों की ऊपरी परत खुरचने से पारदर्शी खिड़की जैसे निशान बनना",
        "damage inside the whorl": "पौधे की पत्तियों के बीच के कुंडलित भाग में नुकसान",
        "fall armyworm larvae feeding on plants": "फॉल आर्मीवर्म की इल्लियों द्वारा पौधों को खाना",
        "scout fields regularly": "खेतों की नियमित निगरानी करें",
        "use integrated pest management": "एकीकृत कीट प्रबंधन अपनाएँ",
        "conserve natural enemies": "कीटों के प्राकृतिक शत्रुओं का संरक्षण करें"
    },
    or: {
        "a destructive caterpillar pest that commonly attacks maize.": "ମକା ଫସଲକୁ ସାଧାରଣତଃ ଆକ୍ରମଣ କରୁଥିବା ଏକ କ୍ଷତିକାରକ ଶୂକ ପୋକ।",
        "holes in leaves": "ପତ୍ରରେ ଛିଦ୍ର ହେବା",
        "window-pane feeding damage": "ପତ୍ରର ଉପରିଭାଗ ଖାଇବା ଯୋଗୁଁ କାଚ ଭଳି ସ୍ୱଚ୍ଛ ଦାଗ ହେବା",
        "damage inside the whorl": "ପତ୍ରର ଗୁଡ଼ା ଭିତର ଭାଗରେ କ୍ଷତି",
        "fall armyworm larvae feeding on plants": "ଫଲ୍ ଆର୍ମିୱର୍ମ ଶୂକ ଗଛକୁ ଖାଇବା",
        "scout fields regularly": "ନିୟମିତ ଭାବେ କ୍ଷେତ ଯାଞ୍ଚ କରନ୍ତୁ",
        "use integrated pest management": "ସମନ୍ୱିତ କୀଟ ପରିଚାଳନା ପଦ୍ଧତି ଅନୁସରଣ କରନ୍ତୁ",
        "conserve natural enemies": "କୀଟମାନଙ୍କର ପ୍ରାକୃତିକ ଶତ୍ରୁମାନଙ୍କୁ ସୁରକ୍ଷା କରନ୍ତୁ"
    },
    bn: {
        "a destructive caterpillar pest that commonly attacks maize.": "ভুট্টা ফসলে আক্রমণকারী একটি ক্ষতিকর শুঁয়োপোকা পোকা।",
        "holes in leaves": "পাতায় ছিদ্র হওয়া",
        "window-pane feeding damage": "পাতার উপরিভাগ খেয়ে স্বচ্ছ জানালার মতো দাগ তৈরি হওয়া",
        "damage inside the whorl": "পাতার ভেতরের কুণ্ডলিত অংশে ক্ষতি",
        "fall armyworm larvae feeding on plants": "ফল আর্মিওয়ার্মের শূককীট গাছ খেয়ে ক্ষতি করে",
        "scout fields regularly": "নিয়মিত জমি পর্যবেক্ষণ করুন",
        "use integrated pest management": "সমন্বিত বালাই ব্যবস্থাপনা ব্যবহার করুন",
        "conserve natural enemies": "পোকার প্রাকৃতিক শত্রুদের সংরক্ষণ করুন"
    },
    gu: {
        "a destructive caterpillar pest that commonly attacks maize.": "મકાઈના પાક પર સામાન્ય રીતે હુમલો કરતી વિનાશક ઇયળ. ",
        "holes in leaves": "પાંદડાંમાં છિદ્રો થવા",
        "window-pane feeding damage": "પાંદડાની ઉપરની સપાટી ખવાઈ જવાથી પારદર્શક બારી જેવા ડાઘ થવા",
        "damage inside the whorl": "પાંદડાના વળેલા મધ્ય ભાગમાં નુકસાન",
        "fall armyworm larvae feeding on plants": "ફોલ આર્મીવર્મની ઇયળો છોડને ખાઈને નુકસાન કરે છે",
        "scout fields regularly": "ખેતરની નિયમિત તપાસ કરો",
        "use integrated pest management": "સંકલિત જીવાત વ્યવસ્થાપન અપનાવો",
        "conserve natural enemies": "જીવાતોના કુદરતી શત્રુઓનું સંરક્ષણ કરો"
    },
    mr: {
        "a destructive caterpillar pest that commonly attacks maize.": "मका पिकावर सामान्यतः हल्ला करणारी नुकसानकारक अळी.",
        "holes in leaves": "पानांवर छिद्रे पडणे",
        "window-pane feeding damage": "पानांचा पृष्ठभाग खाल्ल्यामुळे पारदर्शक खिडकीसारखे डाग दिसणे",
        "damage inside the whorl": "पानांच्या गुंडाळलेल्या आतील भागाचे नुकसान",
        "fall armyworm larvae feeding on plants": "फॉल आर्मीवर्मच्या अळ्या झाडे खाऊन नुकसान करतात",
        "scout fields regularly": "शेताची नियमित पाहणी करा",
        "use integrated pest management": "एकात्मिक कीड व्यवस्थापन वापरा",
        "conserve natural enemies": "किडींच्या नैसर्गिक शत्रूंचे संवर्धन करा"
    },
    pa: {
        "a destructive caterpillar pest that commonly attacks maize.": "ਮੱਕੀ ਦੀ ਫਸਲ ਉੱਤੇ ਹਮਲਾ ਕਰਨ ਵਾਲੀ ਨੁਕਸਾਨਦਾਇਕ ਸੁੰਡੀ।",
        "holes in leaves": "ਪੱਤਿਆਂ ਵਿੱਚ ਛੇਕ ਹੋਣਾ",
        "window-pane feeding damage": "ਪੱਤੇ ਦੀ ਉੱਪਰੀ ਪਰਤ ਖਾਣ ਨਾਲ ਪਾਰਦਰਸ਼ੀ ਖਿੜਕੀ ਵਰਗੇ ਨਿਸ਼ਾਨ ਬਣਨਾ",
        "damage inside the whorl": "ਪੱਤਿਆਂ ਦੇ ਅੰਦਰਲੇ ਵਲ੍ਹੇ ਹੋਏ ਹਿੱਸੇ ਨੂੰ ਨੁਕਸਾਨ",
        "fall armyworm larvae feeding on plants": "ਫਾਲ ਆਰਮੀਵਰਮ ਦੀਆਂ ਸੁੰਡੀਆਂ ਪੌਦਿਆਂ ਨੂੰ ਖਾਂਦੀਆਂ ਹਨ",
        "scout fields regularly": "ਖੇਤਾਂ ਦੀ ਨਿਯਮਿਤ ਜਾਂਚ ਕਰੋ",
        "use integrated pest management": "ਏਕੀਕ੍ਰਿਤ ਕੀਟ ਪ੍ਰਬੰਧਨ ਅਪਣਾਓ",
        "conserve natural enemies": "ਕੀੜਿਆਂ ਦੇ ਕੁਦਰਤੀ ਦੁਸ਼ਮਣਾਂ ਦੀ ਰੱਖਿਆ ਕਰੋ"
    },
    te: {
        "a destructive caterpillar pest that commonly attacks maize.": "మొక్కజొన్న పంటపై సాధారణంగా దాడి చేసే నష్టకరమైన గొంగళి పురుగు.",
        "holes in leaves": "ఆకులపై రంధ్రాలు ఏర్పడటం",
        "window-pane feeding damage": "ఆకు పైపొరను తినడం వల్ల పారదర్శక కిటికీ వంటి మచ్చలు ఏర్పడటం",
        "damage inside the whorl": "ఆకుల చుట్టల లోపలి భాగానికి నష్టం కలగడం",
        "fall armyworm larvae feeding on plants": "ఫాల్ ఆర్మీవర్మ్ లార్వాలు మొక్కలను తిని నష్టం కలిగిస్తాయి",
        "scout fields regularly": "పొలాలను క్రమం తప్పకుండా పరిశీలించండి",
        "use integrated pest management": "సమగ్ర పురుగు నిర్వహణ పద్ధతులను ఉపయోగించండి",
        "conserve natural enemies": "పురుగుల సహజ శత్రువులను సంరక్షించండి"
    },
    ta: {
        "a destructive caterpillar pest that commonly attacks maize.": "மக்காச்சோளப் பயிரை பொதுவாகத் தாக்கும் தீங்கு விளைவிக்கும் புழு பூச்சி.",
        "holes in leaves": "இலைகளில் துளைகள் ஏற்படுதல்",
        "window-pane feeding damage": "இலையின் மேற்பரப்பைத் தின்றதால் கண்ணாடி போன்ற வெளிப்படையான தடங்கள் தோன்றுதல்",
        "damage inside the whorl": "இலைகளின் சுருண்ட உள் பகுதியில் சேதம் ஏற்படுதல்",
        "fall armyworm larvae feeding on plants": "பால் ஆர்மிவோர்ம் புழுக்கள் செடிகளைத் தின்று சேதப்படுத்துகின்றன",
        "scout fields regularly": "வயல்களைத் தொடர்ந்து கண்காணிக்கவும்",
        "use integrated pest management": "ஒருங்கிணைந்த பூச்சி மேலாண்மையைப் பயன்படுத்தவும்",
        "conserve natural enemies": "பூச்சிகளின் இயற்கை எதிரிகளைப் பாதுகாக்கவும்"
    }
};

function translateDiseaseContent(value) {
    const original = String(value ?? "");
    const normalized = original.replace(/\s+/g, " ").trim().toLowerCase();
    return diseaseContentTranslations[currentLanguage]?.[normalized] ?? original;
}

function displayDiseaseInfo(container, info) {
    if (!info) {
        const message = document.createElement("p");
        message.textContent = translateText("diseaseInfoUnavailable");
        container.appendChild(message);
        return;
    }

    const heading = document.createElement("h3");
    heading.textContent = translateText("aboutDisease");

    const description = document.createElement("p");
    description.textContent = info.description ? translateDiseaseContent(info.description) : translateText("noDescription");

    container.append(heading, description);

    addInformationSection(container, translateText("symptoms"), info.symptoms);
    addInformationSection(container, translateText("possibleCauses"), info.causes);
    addInformationSection(container, translateText("prevention"), info.prevention);
}

const diseaseNameTranslations = {
    hi: { "Bacterial leaf blight": "जीवाणु पत्ती झुलसा", "Brown spot": "भूरा धब्बा रोग", "Leaf blast": "पत्ती ब्लास्ट रोग", "Leaf smut": "पत्ती कंड रोग", "Healthy": "स्वस्थ", "Early blight": "अगेती झुलसा", "Late blight": "पछेती झुलसा", "Powdery mildew": "चूर्णिल आसिता", "Downy mildew": "मृदुरोमिल आसिता" },
    or: { "Bacterial leaf blight": "ଜୀବାଣୁ ପତ୍ର ପୋଡ଼ା ରୋଗ", "Brown spot": "ବାଦାମୀ ଦାଗ ରୋଗ", "Leaf blast": "ପତ୍ର ବ୍ଲାଷ୍ଟ ରୋଗ", "Leaf smut": "ପତ୍ର କାଜଳ ରୋଗ", "Healthy": "ସୁସ୍ଥ", "Early blight": "ପ୍ରାରମ୍ଭିକ ପୋଡ଼ା ରୋଗ", "Late blight": "ବିଳମ୍ବିତ ପୋଡ଼ା ରୋଗ", "Powdery mildew": "ଚୂର୍ଣ୍ଣିଳ ରୋଗ", "Downy mildew": "ଡାଉନି ମିଲ୍ଡିଉ" },
    bn: { "Bacterial leaf blight": "ব্যাকটেরিয়াজনিত পাতার ঝলসা", "Brown spot": "বাদামি দাগ রোগ", "Leaf blast": "পাতার ব্লাস্ট রোগ", "Leaf smut": "পাতার স্মাট রোগ", "Healthy": "সুস্থ", "Early blight": "আর্লি ব্লাইট", "Late blight": "লেট ব্লাইট", "Powdery mildew": "পাউডারি মিলডিউ", "Downy mildew": "ডাউনি মিলডিউ" },
    gu: { "Bacterial leaf blight": "બેક્ટેરિયલ પાનનો સુકારો", "Brown spot": "ભૂરા ટપકાનો રોગ", "Leaf blast": "પાનનો બ્લાસ્ટ રોગ", "Leaf smut": "પાનનો સ્મટ રોગ", "Healthy": "તંદુરસ્ત", "Early blight": "પ્રારંભિક સુકારો", "Late blight": "મોડો સુકારો", "Powdery mildew": "પાવડરી મિલ્ડ્યુ", "Downy mildew": "ડાઉની મિલ્ડ્યુ" },
    mr: { "Bacterial leaf blight": "जिवाणूजन्य पान करपा", "Brown spot": "तपकिरी ठिपक्यांचा रोग", "Leaf blast": "पानावरील ब्लास्ट रोग", "Leaf smut": "पानावरील स्मट रोग", "Healthy": "निरोगी", "Early blight": "अर्ली ब्लाइट", "Late blight": "लेट ब्लाइट", "Powdery mildew": "भुरी रोग", "Downy mildew": "केवडा रोग" },
    pa: { "Bacterial leaf blight": "ਬੈਕਟੀਰੀਆ ਕਾਰਨ ਪੱਤੇ ਦਾ ਝੁਲਸਾ", "Brown spot": "ਭੂਰੇ ਧੱਬਿਆਂ ਦਾ ਰੋਗ", "Leaf blast": "ਪੱਤੇ ਦਾ ਬਲਾਸਟ ਰੋਗ", "Leaf smut": "ਪੱਤੇ ਦਾ ਸਮਟ ਰੋਗ", "Healthy": "ਤੰਦਰੁਸਤ", "Early blight": "ਅਰਲੀ ਬਲਾਈਟ", "Late blight": "ਲੇਟ ਬਲਾਈਟ", "Powdery mildew": "ਪਾਊਡਰੀ ਮਿਲਡੀਊ", "Downy mildew": "ਡਾਊਨੀ ਮਿਲਡੀਊ" },
    te: { "Bacterial leaf blight": "బాక్టీరియా ఆకు ఎండు తెగులు", "Brown spot": "గోధుమ మచ్చ తెగులు", "Leaf blast": "ఆకు బ్లాస్ట్ తెగులు", "Leaf smut": "ఆకు స్మట్ తెగులు", "Healthy": "ఆరోగ్యంగా ఉంది", "Early blight": "ఎర్లీ బ్లైట్", "Late blight": "లేట్ బ్లైట్", "Powdery mildew": "బూజు తెగులు", "Downy mildew": "డౌనీ మిల్డ్యూ" },
    ta: { "Bacterial leaf blight": "பாக்டீரியா இலை கருகல் நோய்", "Brown spot": "பழுப்பு புள்ளி நோய்", "Leaf blast": "இலை வெடிப்பு நோய்", "Leaf smut": "இலை கரிப்பூட்டை நோய்", "Healthy": "ஆரோக்கியமானது", "Early blight": "ஆரம்ப கருகல் நோய்", "Late blight": "தாமத கருகல் நோய்", "Powdery mildew": "சாம்பல் பூஞ்சை நோய்", "Downy mildew": "டவுனி மில்டியூ" }
};

Object.entries({hi: {'Fall Armyworm Infestation': 'फॉल आर्मीवर्म का प्रकोप', 'Maize Lethal Necrosis': 'मक्का का घातक नेक्रोसिस रोग', 'Healthy': 'स्वस्थ'},
or: {'Fall Armyworm Infestation': 'ଫଲ୍ ଆର୍ମିୱର୍ମ ଆକ୍ରମଣ', 'Maize Lethal Necrosis': 'ମକାର ଘାତକ ନେକ୍ରୋସିସ୍ ରୋଗ', 'Healthy': 'ସୁସ୍ଥ'},
bn: {'Fall Armyworm Infestation': 'ফল আর্মিওয়ার্মের আক্রমণ', 'Maize Lethal Necrosis': 'ভুট্টার লিথাল নেক্রোসিস রোগ', 'Healthy': 'সুস্থ'},
gu: {'Fall Armyworm Infestation': 'ફોલ આર્મીવર્મનો ઉપદ્રવ', 'Maize Lethal Necrosis': 'મકાઈનો ઘાતક નેક્રોસિસ રોગ', 'Healthy': 'તંદુરસ્ત'},
mr: {'Fall Armyworm Infestation': 'फॉल आर्मीवर्मचा प्रादुर्भाव', 'Maize Lethal Necrosis': 'मक्याचा घातक नेक्रोसिस रोग', 'Healthy': 'निरोगी'},
pa: {'Fall Armyworm Infestation': 'ਫਾਲ ਆਰਮੀਵਰਮ ਦਾ ਹਮਲਾ', 'Maize Lethal Necrosis': 'ਮੱਕੀ ਦਾ ਘਾਤਕ ਨੈਕਰੋਸਿਸ ਰੋਗ', 'Healthy': 'ਤੰਦਰੁਸਤ'},
te: {'Fall Armyworm Infestation': 'ఫాల్ ఆర్మీవర్మ్ ఉధృతి', 'Maize Lethal Necrosis': 'మొక్కజొన్న లెథల్ నెక్రోసిస్ వ్యాధి', 'Healthy': 'ఆరోగ్యంగా ఉంది'},
ta: {'Fall Armyworm Infestation': 'பால் ஆர்மிவோர்ம் தாக்குதல்', 'Maize Lethal Necrosis': 'மக்காச்சோள கொடிய நெக்ரோசிஸ் நோய்', 'Healthy': 'ஆரோக்கியமானது'}}).forEach(([language, entries]) => {
    Object.assign(diseaseNameTranslations[language], entries);
});

function translateDiseaseName(name) {
    const value = String(name ?? "");
    const dictionary = diseaseNameTranslations[currentLanguage] || {};
    const normalized = value.toLowerCase().replaceAll("_", " ").replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
    const match = Object.entries(dictionary).find(([english]) => {
        const candidate = english.toLowerCase().replaceAll("_", " ").replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
        return normalized === candidate || normalized.endsWith(candidate);
    });
    return match ? match[1] : value;
}

function displayTopPredictions(container, predictions, imageMode = false) {
    if (!Array.isArray(predictions) || predictions.length === 0) return;

    const heading = document.createElement("h3");
    heading.textContent = translateText("topPredictions");

    container.appendChild(heading);

    predictions.forEach(item => {
        const predictionItem = document.createElement("div");
        predictionItem.className = "prediction-item";

        const label = document.createElement("div");
        label.className = "prediction-label";

        const name = document.createElement("span");
        name.textContent = imageMode
            ? item.disease_name || item.disease
            : item.disease;
        name.textContent = translateDiseaseName(name.textContent);

        const percentage = document.createElement("span");
        percentage.textContent = (Number(item.confidence) || 0) + "%";

        label.append(name, percentage);

        predictionItem.append(
            label,
            createConfidenceBar(item.confidence)
        );

        container.appendChild(predictionItem);
    });
}

function getDiseaseInfo(name) {
    if (typeof diseaseInfo === "undefined" || !diseaseInfo) {
        return null;
    }

    return diseaseInfo[name] || null;
}

function displayResult(data) {
    if (!result) return;

    result.replaceChildren();

    const heading = document.createElement("h2");
    heading.textContent = translateText("predictionResult");

    const disease = document.createElement("h3");
    disease.textContent = translateDiseaseName(data.predicted_disease);

    const confidence = document.createElement("p");
    confidence.textContent = `${translateText("modelScore")}: ${data.confidence}%`;

    const note = document.createElement("p");
    note.textContent = translateText("predictionNote");

    result.append(
        heading,
        disease,
        confidence,
        createConfidenceBar(data.confidence),
        note
    );

    displayTopPredictions(result, data.top_predictions);

    displayDiseaseInfo(
        result,
        getDiseaseInfo(data.predicted_disease)
    );
}

async function readAPIResponse(response) {
    let data;

    try {
        data = await response.json();
    } catch {
        throw new Error(translateText("invalidServerResponse"));
    }

    if (!response.ok || !data.success) {
        throw new Error(data.error || translateText("predictionFailed"));
    }

    return data;
}

function updateReportButton() {
    if (!downloadReportButton) return;

    const hasEnvironmental = Boolean(environmentalReportData);
    const hasLeaf = Boolean(leafReportData);
    const ready = hasEnvironmental || hasLeaf;

    downloadReportButton.hidden = !ready;
    downloadReportButton.disabled = !ready;

    if (shareReportButton) {
        shareReportButton.hidden = !ready;
        shareReportButton.disabled = !ready;
    }

    if (hasEnvironmental && hasLeaf) {
        downloadReportButton.textContent = translateText("downloadCombinedReport");
    } else {
        downloadReportButton.textContent = translateText("downloadPredictionReport");
    }
}

if (predictionForm) {
    predictionForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        if (!predictionForm.reportValidity()) return;

        const cropElement = document.getElementById("crop");

        if (!cropElement || !predictButton || !result) return;

        const crop = cropElement.value;
        const payload = {};

        features.forEach(feature => {
            const input = document.getElementById(feature);
            payload[feature] = Number(input.value);
        });

        const crops = [
            "Maize",
            "Potato",
            "Rice",
            "Sugarcane",
            "Tomato",
            "Wheat"
        ];

        crops.forEach(item => {
            payload["Crop_" + item] = crop === item ? 1 : 0;
        });

        const inputValues = {
            crop: crop,
            soil: {},
            weather: {}
        };

        soilFeatures.forEach(feature => {
            inputValues.soil[feature.replaceAll("_", " ")] = payload[feature];
        });

        weatherFeatures.forEach(feature => {
            inputValues.weather[feature.replaceAll("_", " ")] = payload[feature];
        });

        environmentalReportData = null;
        updateReportButton();

        predictButton.disabled = true;
        predictButton.innerHTML = `<span>${translateText("analyzing")}</span><span>⏳</span>`;
        result.textContent = translateText("analyzingCropData");

        try {
            const response = await fetch(
                `${API_BASE_URL}/predict`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(payload)
                }
            );

            const data = await readAPIResponse(response);

            environmentalReportData = {
                inputs: inputValues,
                prediction: data,
                diseaseInfo: getDiseaseInfo(data.predicted_disease)
            };

            displayResult(data);
            updateReportButton();

        } catch (error) {
            result.replaceChildren();

            const message = document.createElement("p");
            message.textContent = `${translateText("error")}: ${error.message}`;

            result.appendChild(message);
            console.error("Environmental Prediction Error:", error);

        } finally {
            predictButton.disabled = false;
            predictButton.innerHTML =
                `<span>${translateText("analyzeCropHealth")}</span><span>→</span>`;
        }
    });
}

function clearImagePreview() {
    if (currentImageURL) {
        URL.revokeObjectURL(currentImageURL);
        currentImageURL = null;
    }

    if (leafImage) {
        leafImage.value = "";
    }

    if (imagePreview) {
        imagePreview.removeAttribute("src");
        imagePreview.style.display = "none";
    }

    if (removeImageButton) {
        removeImageButton.hidden = true;
    }

    if (imageResult) {
        imageResult.replaceChildren();
    }

    leafReportData = null;
    updateReportButton();
}

function showImagePreview(file) {
    if (!file) return;

    const validTypes = ["image/jpeg", "image/png"];

    if (!validTypes.includes(file.type)) {
        alert(translateText("invalidImageType"));
        clearImagePreview();
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert(translateText("imageTooLarge"));
        clearImagePreview();
        return;
    }

    if (currentImageURL) {
        URL.revokeObjectURL(currentImageURL);
    }

    currentImageURL = URL.createObjectURL(file);

    if (imagePreview) {
        imagePreview.src = currentImageURL;
        imagePreview.style.display = "block";
    }

    if (removeImageButton) {
        removeImageButton.hidden = false;
    }

    if (imageResult) {
        imageResult.replaceChildren();
    }

    leafReportData = null;
    updateReportButton();
}

function fileToDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(
            new Error(translateText("imageReadError"))
        );

        reader.readAsDataURL(file);
    });
}

if (leafImage && imagePreview) {
    leafImage.addEventListener("change", function() {
        showImagePreview(this.files[0]);
    });

    if (removeImageButton) {
        removeImageButton.addEventListener("click", clearImagePreview);
    }

    if (uploadArea) {
        uploadArea.addEventListener("dragover", function(event) {
            event.preventDefault();
            uploadArea.classList.add("drag-over");
        });

        uploadArea.addEventListener("dragleave", function() {
            uploadArea.classList.remove("drag-over");
        });

        uploadArea.addEventListener("drop", function(event) {
            event.preventDefault();
            uploadArea.classList.remove("drag-over");

            const file = event.dataTransfer.files[0];

            if (!file) return;

            const transfer = new DataTransfer();
            transfer.items.add(file);
            leafImage.files = transfer.files;

            showImagePreview(file);
        });
    }
}

function displayImageResult(data) {
    if (!imageResult) return;

    imageResult.replaceChildren();

    const heading = document.createElement("h2");
    heading.textContent = translateText("leafPrediction");

    const disease = document.createElement("h3");
    disease.textContent = translateDiseaseName(data.disease_name || data.predicted_disease);

    const confidence = document.createElement("p");
    confidence.textContent = `${translateText("modelScore")}: ${data.confidence}%`;

    const note = document.createElement("p");
    note.textContent = translateText("predictionNote");

    imageResult.append(
        heading,
        disease,
        confidence,
        createConfidenceBar(data.confidence),
        note
    );

    displayTopPredictions(imageResult, data.top_predictions, true);
    displayDiseaseInfo(imageResult, data.disease_info);
}

if (imagePredictButton && leafImage && imageResult) {
    const imageForm = document.getElementById("imageForm");

    if (imageForm) {
        imageForm.addEventListener("submit", async function(event) {
            event.preventDefault();

            const file = leafImage.files[0];

            if (!file) {
                imageResult.textContent = translateText("uploadImageFirst");
                return;
            }

            if (!["image/jpeg", "image/png"].includes(file.type)) {
                imageResult.textContent = translateText("invalidImageType");
                return;
            }

            if (file.size > 5 * 1024 * 1024) {
                imageResult.textContent = translateText("imageTooLarge");
                return;
            }

            const formData = new FormData();
            formData.append("image", file);

            leafReportData = null;
            updateReportButton();

            imagePredictButton.disabled = true;
            imagePredictButton.innerHTML =
                `<span>${translateText("analyzingImage")}</span><span>⏳</span>`;

            imageResult.textContent = translateText("analyzingLeafImage");

            try {
                const response = await fetch(
                    `${API_BASE_URL}/predict-image`,
                    {
                        method: "POST",
                        body: formData
                    }
                );

                const data = await readAPIResponse(response);
                const imageData = await fileToDataURL(file);

                leafReportData = {
                    prediction: data,
                    imageData: imageData,
                    imageType: file.type
                };

                displayImageResult(data);
                updateReportButton();

            } catch (error) {
                imageResult.replaceChildren();

                const message = document.createElement("p");
                message.textContent = `${translateText("error")}: ${error.message}`;

                imageResult.appendChild(message);
                console.error("Image Prediction Error:", error);

            } finally {
                imagePredictButton.disabled = false;
                imagePredictButton.innerHTML =
                    `<span>${translateText("detectLeafDisease")}</span><span>→</span>`;
            }
        });
    }
}

const predictionTabs = document.querySelectorAll(".prediction-tab");
const environmentalSection = document.getElementById("environment");
const leafSection = document.getElementById("leaf-disease");

if (environmentalSection && leafSection && predictionTabs.length) {
    environmentalSection.hidden = false;
    leafSection.hidden = true;

    predictionTabs.forEach(tab => {
        tab.addEventListener("click", function(event) {
            event.preventDefault();

            const target = this.dataset.target;

            if (target !== "environment" && target !== "leaf-disease") {
                return;
            }

            environmentalSection.hidden = target !== "environment";
            leafSection.hidden = target !== "leaf-disease";

            predictionTabs.forEach(item => {
                const isActive = item === this;
                item.classList.toggle("active", isActive);
                item.setAttribute("aria-selected", String(isActive));
            });
        });
    });
}

function escapeHTML(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function pdfText(key) {
    return pdfTranslations[currentLanguage]?.[key] ??
        pdfTranslations.en[key] ??
        key;
}

function translateCropName(value) {
    const cropKeys = {
        Rice: "rice",
        Maize: "maize",
        Potato: "potato",
        Sugarcane: "sugarcane",
        Tomato: "tomato",
        Wheat: "wheat"
    };
    const key = cropKeys[String(value ?? "").trim()];
    return key ? translateText(key) : value;
}

function addPDFSection(container, title) {
    const heading = document.createElement("h2");
    heading.textContent = title;
    container.appendChild(heading);
}

function addPDFField(container, label, value) {
    const paragraph = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = `${label}: `;
    paragraph.append(strong, document.createTextNode(String(value ?? pdfText("notAvailable"))));
    container.appendChild(paragraph);
}

function addPDFList(container, title, items) {
    if (!Array.isArray(items) || !items.length) return;
    addPDFSection(container, title);
    const list = document.createElement("ul");
    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = translateDiseaseContent(item);
        list.appendChild(li);
    });
    container.appendChild(list);
}

function addPDFPredictions(container, predictions, imageMode = false) {
    addPDFSection(container, pdfText("topPredictions"));
    if (!Array.isArray(predictions) || !predictions.length) {
        const paragraph = document.createElement("p");
        paragraph.textContent = pdfText("topPredictionsUnavailable");
        container.appendChild(paragraph);
        return;
    }
    const list = document.createElement("ol");
    predictions.forEach(item => {
        const li = document.createElement("li");
        const name = imageMode
            ? item.disease_name || item.disease
            : item.disease;
        li.textContent = `${translateDiseaseName(name || pdfText("unknown"))} - ${Number(item.confidence) || 0}%`;
        list.appendChild(li);
    });
    container.appendChild(list);
}

function addPDFDiseaseDetails(container, info) {
    if (!info) {
        const paragraph = document.createElement("p");
        paragraph.textContent = translateText("diseaseInfoUnavailable");
        container.appendChild(paragraph);
        return;
    }
    addPDFSection(container, pdfText("diseaseDescription"));
    const description = document.createElement("p");
    description.textContent = info.description ? translateDiseaseContent(info.description) : translateText("noDescription");
    container.appendChild(description);
    addPDFList(container, pdfText("symptoms"), info.symptoms);
    addPDFList(container, pdfText("possibleCauses"), info.causes);
    addPDFList(container, pdfText("prevention"), info.prevention);
}

function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
        if (window.html2canvas) {
            resolve();
            return;
        }
        const existing = document.querySelector(`script[src="${src}"]`);
        if (existing) {
            existing.addEventListener("load", resolve, { once: true });
            existing.addEventListener("error", reject, { once: true });
            return;
        }
        const script = document.createElement("script");
        script.src = src;
        script.async = true;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

function loadReportFonts() {
    const href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&family=Noto+Sans+Gujarati:wght@400;600;700&family=Noto+Sans+Gurmukhi:wght@400;600;700&family=Noto+Sans+Oriya:wght@400;600;700&family=Noto+Sans+Tamil:wght@400;600;700&family=Noto+Sans+Telugu:wght@400;600;700&display=swap";
    let link = document.querySelector("link[data-agrivision-report-fonts]");
    if (!link) {
        link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        link.dataset.agrivisionReportFonts = "true";
        document.head.appendChild(link);
    }
    return new Promise(resolve => {
        const ready = () => (document.fonts?.ready ?? Promise.resolve()).then(resolve);
        if (link.sheet) ready();
        else {
            link.addEventListener("load", ready, { once: true });
            link.addEventListener("error", resolve, { once: true });
        }
    });
}

async function createPDFReport() {
    if (!environmentalReportData && !leafReportData) {
        throw new Error(translateText("completePredictionFirst"));
    }
    if (!window.jspdf || !window.jspdf.jsPDF) {
        throw new Error(translateText("pdfLibraryError"));
    }

    try {
        await loadScriptOnce("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js");
        await loadReportFonts();
    } catch {
        throw new Error(translateText("pdfLibraryError"));
    }

    if (!window.html2canvas) {
        throw new Error(translateText("pdfLibraryError"));
    }

    const root = document.createElement("div");
    root.style.cssText = "position:fixed;left:-10000px;top:0;width:794px;padding:42px;background:#ffffff;color:#26372d;font-family:'Noto Sans Devanagari','Noto Sans Oriya','Noto Sans Bengali','Noto Sans Gujarati','Noto Sans Gurmukhi','Noto Sans Telugu','Noto Sans Tamil',Arial,sans-serif;font-size:15px;line-height:1.65;box-sizing:border-box;z-index:-1;";

    const style = document.createElement("style");
    style.textContent = `
        .agrivision-pdf-header{background:#17623a;color:#fff;padding:24px 30px;border-radius:12px;margin-bottom:28px}
        .agrivision-pdf-header h1{font-size:30px;margin:0 0 4px;font-weight:700}
        .agrivision-pdf-header p{margin:0;font-size:14px;letter-spacing:1px}
        .agrivision-pdf-title{font-size:25px;color:#10452a;margin:0 0 8px}
        .agrivision-pdf-date{color:#6e7d72;font-size:13px;margin-bottom:24px}
        .agrivision-pdf-section{border:1px solid #dfe8dc;border-radius:10px;padding:18px 22px;margin:18px 0;break-inside:avoid}
        .agrivision-pdf-section h2{font-size:18px;color:#17623a;margin:0 0 12px;border-bottom:1px solid #eaf3e9;padding-bottom:7px}
        .agrivision-pdf-section h3{font-size:15px;color:#10452a;margin:16px 0 7px}
        .agrivision-pdf-section p{margin:6px 0;overflow-wrap:anywhere}
        .agrivision-pdf-section ul,.agrivision-pdf-section ol{padding-left:25px;margin:7px 0}
        .agrivision-pdf-section li{margin:4px 0;overflow-wrap:anywhere}
        .agrivision-pdf-image{max-width:100%;max-height:260px;object-fit:contain;display:block;margin:10px auto}
        .agrivision-pdf-note{background:#f6f7f1;border-left:4px solid #e8a34a;padding:15px 18px;margin-top:24px;border-radius:5px}
        .agrivision-pdf-footer{margin-top:25px;padding-top:12px;border-top:1px solid #dfe8dc;color:#6e7d72;font-size:12px;text-align:center}
        strong{color:#26372d}
    `;
    root.appendChild(style);

    const header = document.createElement("div");
    header.className = "agrivision-pdf-header";
    const brand = document.createElement("h1");
    brand.textContent = "AgriVision";
    const tagline = document.createElement("p");
    tagline.textContent = pdfText("headerTagline");
    header.append(brand, tagline);
    root.appendChild(header);

    const title = document.createElement("h1");
    title.className = "agrivision-pdf-title";
    title.textContent = pdfText("reportTitle");
    root.appendChild(title);

    const date = document.createElement("p");
    date.className = "agrivision-pdf-date";
    date.textContent = `${pdfText("generatedOn")}: ${new Date().toLocaleString()}`;
    root.appendChild(date);

    if (environmentalReportData) {
        const section = document.createElement("section");
        section.className = "agrivision-pdf-section";
        addPDFSection(section, `1. ${pdfText("environmentalPrediction")}`);
        addPDFSection(section, pdfText("cropDetails"));
        addPDFField(section, pdfText("selectedCrop"), translateCropName(environmentalReportData.inputs.crop));
        addPDFSection(section, pdfText("soilMeasurements"));
        Object.entries(environmentalReportData.inputs.soil || {}).forEach(([key, value]) => {
            const featureKey = features.find(item => item.replaceAll("_", " ").toLowerCase() === key.toLowerCase());
            addPDFField(section, featureKey ? getFeatureLabel(featureKey) : key, value);
        });
        addPDFSection(section, pdfText("weatherMeasurements"));
        Object.entries(environmentalReportData.inputs.weather || {}).forEach(([key, value]) => {
            const featureKey = features.find(item => item.replaceAll("_", " ").toLowerCase() === key.toLowerCase());
            addPDFField(section, featureKey ? getFeatureLabel(featureKey) : key, value);
        });
        addPDFSection(section, pdfText("predictionResult"));
        addPDFField(section, pdfText("predictedDisease"), translateDiseaseName(environmentalReportData.prediction.predicted_disease));
        addPDFField(section, pdfText("modelScore"), `${environmentalReportData.prediction.confidence}%`);
        addPDFPredictions(section, environmentalReportData.prediction.top_predictions);
        addPDFDiseaseDetails(section, environmentalReportData.diseaseInfo);
        root.appendChild(section);
    }

    if (leafReportData) {
        const section = document.createElement("section");
        section.className = "agrivision-pdf-section";
        addPDFSection(section, `${environmentalReportData ? "2" : "1"}. ${pdfText("leafImagePrediction")}`);
        addPDFSection(section, pdfText("uploadedLeafImage"));
        if (leafReportData.imageData) {
            const image = document.createElement("img");
            image.className = "agrivision-pdf-image";
            image.src = leafReportData.imageData;
            section.appendChild(image);
        }
        addPDFSection(section, pdfText("predictionResult"));
        addPDFField(section, pdfText("predictedDisease"), translateDiseaseName(leafReportData.prediction.disease_name || leafReportData.prediction.predicted_disease));
        addPDFField(section, pdfText("modelScore"), `${leafReportData.prediction.confidence}%`);
        addPDFPredictions(section, leafReportData.prediction.top_predictions, true);
        addPDFDiseaseDetails(section, leafReportData.prediction.disease_info);
        root.appendChild(section);
    }

    const note = document.createElement("div");
    note.className = "agrivision-pdf-note";
    note.textContent = pdfText("importantNote");
    root.appendChild(note);

    const footer = document.createElement("div");
    footer.className = "agrivision-pdf-footer";
    footer.textContent = pdfText("footerNote");
    root.appendChild(footer);

    document.body.appendChild(root);
    translateStaticTextNodes(root);

    try {
        await Promise.all(Array.from(root.querySelectorAll("img")).map(image => {
            if (image.complete) return Promise.resolve();
            return new Promise(resolve => {
                image.onload = resolve;
                image.onerror = resolve;
            });
        }));
        if (document.fonts?.ready) await document.fonts.ready;

        const canvas = await window.html2canvas(root, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#ffffff",
            logging: false,
            windowWidth: 794
        });

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const margin = 8;
        const printableWidth = pageWidth - margin * 2;
        const printableHeight = pageHeight - margin * 2;
        const sliceHeight = Math.floor(canvas.width * printableHeight / printableWidth);
        let offset = 0;
        let page = 0;

        while (offset < canvas.height) {
            const currentHeight = Math.min(sliceHeight, canvas.height - offset);
            const pageCanvas = document.createElement("canvas");
            pageCanvas.width = canvas.width;
            pageCanvas.height = currentHeight;
            const context = pageCanvas.getContext("2d");
            context.drawImage(canvas, 0, offset, canvas.width, currentHeight, 0, 0, canvas.width, currentHeight);
            if (page > 0) doc.addPage();
            const imageData = pageCanvas.toDataURL("image/png");
            const renderedHeight = currentHeight * printableWidth / canvas.width;
            doc.addImage(imageData, "PNG", margin, margin, printableWidth, renderedHeight, undefined, "FAST");
            page += 1;
            offset += currentHeight;
        }

        const fileName = environmentalReportData && leafReportData
            ? "AgriVision_Combined_Prediction_Report.pdf"
            : environmentalReportData
                ? "AgriVision_Environmental_Prediction_Report.pdf"
                : "AgriVision_Leaf_Prediction_Report.pdf";

        return { blob: doc.output("blob"), fileName };
    } finally {
        root.remove();
    }
}

async function downloadPDFReport() {
    try {
        const report = await createPDFReport();

        const downloadURL = URL.createObjectURL(report.blob);
        const link = document.createElement("a");

        link.href = downloadURL;
        link.download = report.fileName;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => {
            URL.revokeObjectURL(downloadURL);
        }, 1000);

    } catch (error) {
        alert(error.message);
        console.error("PDF Download Error:", error);
    }
}

async function sharePDFReport() {
    if (!environmentalReportData && !leafReportData) {
        alert(translateText("completePredictionFirst"));
        return;
    }

    if (!shareReportButton) return;

    shareReportButton.disabled = true;
    shareReportButton.textContent = translateText("preparingPDF");

    try {
        const report = await createPDFReport();

        const pdfFile = new File(
            [report.blob],
            report.fileName,
            {
                type: "application/pdf"
            }
        );

        if (
            navigator.share &&
            navigator.canShare &&
            navigator.canShare({ files: [pdfFile] })
        ) {
            await navigator.share({
                files: [pdfFile],
                title: "AgriVision Prediction Report",
                text: "Here is my AgriVision crop health prediction report."
            });

        } else {
            const downloadURL = URL.createObjectURL(report.blob);
            const link = document.createElement("a");

            link.href = downloadURL;
            link.download = report.fileName;

            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => {
                URL.revokeObjectURL(downloadURL);
            }, 1000);

            const message =
                "Here is my AgriVision crop health prediction report. " +
                "I have downloaded the PDF. Please find it attached.";

            window.open(
                "https://wa.me/?text=" + encodeURIComponent(message),
                "_blank"
            );

            alert(translateText("pdfDownloadedAttach"));
        }

    } catch (error) {
        if (error.name !== "AbortError") {
            console.error("PDF Sharing Error:", error);
            alert(translateText("sharePDFError"));
        }

    } finally {
        shareReportButton.disabled = false;
        shareReportButton.textContent = translateText("sharePDF");
    }
}

if (downloadReportButton) {
    downloadReportButton.addEventListener("click", downloadPDFReport);
}

if (shareReportButton) {
    shareReportButton.addEventListener("click", sharePDFReport);
}

const pdfTranslations = {
    en: { headerTagline: "CROP HEALTH ANALYSIS REPORT", reportTitle: "Crop Health Prediction Report", generatedOn: "Generated on", environmentalPrediction: "Environmental Prediction", cropDetails: "Crop Details", selectedCrop: "Selected Crop", soilMeasurements: "Soil Measurements", weatherMeasurements: "Weather Measurements", predictionResult: "Prediction Result", predictedDisease: "Predicted Disease", modelScore: "Model Score", leafImagePrediction: "Leaf Image Prediction", uploadedLeafImage: "Uploaded Leaf Image", topPredictions: "Top Predictions", topPredictionsUnavailable: "Top predictions are unavailable.", diseaseDescription: "Disease Description", symptoms: "Symptoms", possibleCauses: "Possible Causes", prevention: "Prevention", importantNote: "Important: AgriVision provides AI-generated estimates for educational and informational purposes. Results are not confirmed field diagnoses. Please consult an agricultural expert before taking crop treatment decisions.", footerNote: "AgriVision | AI-generated estimates, not confirmed diagnoses", notAvailable: "Not available", unknown: "Unknown" },
    hi: { headerTagline: "फसल स्वास्थ्य विश्लेषण रिपोर्ट", reportTitle: "फसल स्वास्थ्य पूर्वानुमान रिपोर्ट", generatedOn: "रिपोर्ट तैयार करने की तारीख", environmentalPrediction: "पर्यावरण आधारित जाँच", cropDetails: "फसल की जानकारी", selectedCrop: "चुनी गई फसल", soilMeasurements: "मिट्टी के माप", weatherMeasurements: "मौसम के माप", predictionResult: "जाँच का परिणाम", predictedDisease: "अनुमानित रोग", modelScore: "मॉडल स्कोर", leafImagePrediction: "पत्ती की तस्वीर से जाँच", uploadedLeafImage: "अपलोड की गई पत्ती की तस्वीर", topPredictions: "मुख्य अनुमान", topPredictionsUnavailable: "मुख्य अनुमान उपलब्ध नहीं हैं।", diseaseDescription: "रोग का विवरण", symptoms: "लक्षण", possibleCauses: "संभावित कारण", prevention: "बचाव", importantNote: "महत्वपूर्ण: AgriVision शैक्षिक और जानकारी के उद्देश्य से AI आधारित अनुमान देता है। ये परिणाम खेत में रोग की पुष्टि नहीं करते। फसल के उपचार का निर्णय लेने से पहले कृषि विशेषज्ञ से सलाह लें।", footerNote: "AgriVision | AI आधारित अनुमान, रोग की पुष्टि नहीं", notAvailable: "उपलब्ध नहीं", unknown: "अज्ञात" },
    or: { headerTagline: "ଫସଲ ସ୍ୱାସ୍ଥ୍ୟ ବିଶ୍ଳେଷଣ ରିପୋର୍ଟ", reportTitle: "ଫସଲ ସ୍ୱାସ୍ଥ୍ୟ ପୂର୍ବାନୁମାନ ରିପୋର୍ଟ", generatedOn: "ରିପୋର୍ଟ ପ୍ରସ୍ତୁତ ତାରିଖ", environmentalPrediction: "ପରିବେଶ ଆଧାରିତ ଯାଞ୍ଚ", cropDetails: "ଫସଲ ବିବରଣୀ", selectedCrop: "ଚୟନିତ ଫସଲ", soilMeasurements: "ମାଟିର ମାପ", weatherMeasurements: "ପାଣିପାଗ ମାପ", predictionResult: "ଯାଞ୍ଚ ଫଳାଫଳ", predictedDisease: "ଅନୁମାନିତ ରୋଗ", modelScore: "ମଡେଲ୍ ସ୍କୋର", leafImagePrediction: "ପତ୍ର ଛବି ଆଧାରିତ ଯାଞ୍ଚ", uploadedLeafImage: "ଅପଲୋଡ୍ ହୋଇଥିବା ପତ୍ର ଛବି", topPredictions: "ମୁଖ୍ୟ ଅନୁମାନ", topPredictionsUnavailable: "ମୁଖ୍ୟ ଅନୁମାନ ଉପଲବ୍ଧ ନାହିଁ।", diseaseDescription: "ରୋଗର ବିବରଣୀ", symptoms: "ଲକ୍ଷଣ", possibleCauses: "ସମ୍ଭାବ୍ୟ କାରଣ", prevention: "ପ୍ରତିରୋଧ", importantNote: "ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ: AgriVision ଶିକ୍ଷା ଓ ସୂଚନା ପାଇଁ AI ଆଧାରିତ ଅନୁମାନ ଦିଏ। ଏହା ରୋଗର ନିଶ୍ଚିତ ନିର୍ଣ୍ଣୟ ନୁହେଁ। ଫସଲ ଚିକିତ୍ସା ପୂର୍ବରୁ କୃଷି ବିଶେଷଜ୍ଞଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।", footerNote: "AgriVision | AI ଆଧାରିତ ଅନୁମାନ, ନିଶ୍ଚିତ ରୋଗ ନିର୍ଣ୍ଣୟ ନୁହେଁ", notAvailable: "ଉପଲବ୍ଧ ନାହିଁ", unknown: "ଅଜଣା" },
    bn: { headerTagline: "ফসলের স্বাস্থ্য বিশ্লেষণ প্রতিবেদন", reportTitle: "ফসলের স্বাস্থ্য পূর্বাভাস প্রতিবেদন", generatedOn: "প্রতিবেদন তৈরির তারিখ", environmentalPrediction: "পরিবেশভিত্তিক পরীক্ষা", cropDetails: "ফসলের বিবরণ", selectedCrop: "নির্বাচিত ফসল", soilMeasurements: "মাটির পরিমাপ", weatherMeasurements: "আবহাওয়ার পরিমাপ", predictionResult: "পরীক্ষার ফলাফল", predictedDisease: "সম্ভাব্য রোগ", modelScore: "মডেল স্কোর", leafImagePrediction: "পাতার ছবি পরীক্ষা", uploadedLeafImage: "আপলোড করা পাতার ছবি", topPredictions: "প্রধান পূর্বাভাস", topPredictionsUnavailable: "প্রধান পূর্বাভাস পাওয়া যায়নি।", diseaseDescription: "রোগের বিবরণ", symptoms: "লক্ষণ", possibleCauses: "সম্ভাব্য কারণ", prevention: "প্রতিরোধ", importantNote: "গুরুত্বপূর্ণ: AgriVision শিক্ষামূলক ও তথ্যের উদ্দেশ্যে AI-ভিত্তিক অনুমান প্রদান করে। ফলাফল নিশ্চিত রোগ নির্ণয় নয়। ফসলের চিকিৎসার সিদ্ধান্ত নেওয়ার আগে কৃষি বিশেষজ্ঞের পরামর্শ নিন।", footerNote: "AgriVision | AI-ভিত্তিক অনুমান, নিশ্চিত রোগ নির্ণয় নয়", notAvailable: "পাওয়া যায়নি", unknown: "অজানা" },
    gu: { headerTagline: "પાક આરોગ્ય વિશ્લેષણ અહેવાલ", reportTitle: "પાક આરોગ્ય આગાહી અહેવાલ", generatedOn: "અહેવાલ બનાવ્યાની તારીખ", environmentalPrediction: "પર્યાવરણ આધારિત તપાસ", cropDetails: "પાકની વિગતો", selectedCrop: "પસંદ કરેલો પાક", soilMeasurements: "જમીનના માપ", weatherMeasurements: "હવામાનના માપ", predictionResult: "તપાસનું પરિણામ", predictedDisease: "અનુમાનિત રોગ", modelScore: "મોડેલ સ્કોર", leafImagePrediction: "પાંદડાના ચિત્રની તપાસ", uploadedLeafImage: "અપલોડ કરેલું પાંદડાનું ચિત્ર", topPredictions: "મુખ્ય આગાહીઓ", topPredictionsUnavailable: "મુખ્ય આગાહીઓ ઉપલબ્ધ નથી.", diseaseDescription: "રોગની વિગતો", symptoms: "લક્ષણો", possibleCauses: "સંભવિત કારણો", prevention: "બચાવ", importantNote: "મહત્વપૂર્ણ: AgriVision શૈક્ષણિક અને માહિતીના હેતુ માટે AI આધારિત અંદાજ આપે છે. પરિણામો રોગની પુષ્ટિ નથી. પાકની સારવાર અંગે નિર્ણય લેતા પહેલાં કૃષિ નિષ્ણાતની સલાહ લો.", footerNote: "AgriVision | AI આધારિત અંદાજ, રોગની પુષ્ટિ નથી", notAvailable: "ઉપલબ્ધ નથી", unknown: "અજ્ઞાત" },
    mr: { headerTagline: "पीक आरोग्य विश्लेषण अहवाल", reportTitle: "पीक आरोग्य अंदाज अहवाल", generatedOn: "अहवाल तयार केल्याची तारीख", environmentalPrediction: "पर्यावरणावर आधारित तपासणी", cropDetails: "पिकाची माहिती", selectedCrop: "निवडलेले पीक", soilMeasurements: "मातीचे मोजमाप", weatherMeasurements: "हवामानाचे मोजमाप", predictionResult: "तपासणीचा निकाल", predictedDisease: "संभाव्य रोग", modelScore: "मॉडेल गुण", leafImagePrediction: "पानाच्या प्रतिमेवरून तपासणी", uploadedLeafImage: "अपलोड केलेली पानाची प्रतिमा", topPredictions: "मुख्य अंदाज", topPredictionsUnavailable: "मुख्य अंदाज उपलब्ध नाहीत.", diseaseDescription: "रोगाची माहिती", symptoms: "लक्षणे", possibleCauses: "संभाव्य कारणे", prevention: "प्रतिबंध", importantNote: "महत्त्वाचे: AgriVision शैक्षणिक आणि माहितीच्या उद्देशाने AI आधारित अंदाज देते. हे निकाल रोगाचे निश्चित निदान नाहीत. पिकावरील उपचार ठरवण्यापूर्वी कृषी तज्ज्ञांचा सल्ला घ्या.", footerNote: "AgriVision | AI आधारित अंदाज, निश्चित निदान नाही", notAvailable: "उपलब्ध नाही", unknown: "अज्ञात" },
    pa: { headerTagline: "ਫਸਲ ਸਿਹਤ ਵਿਸ਼ਲੇਸ਼ਣ ਰਿਪੋਰਟ", reportTitle: "ਫਸਲ ਸਿਹਤ ਅਨੁਮਾਨ ਰਿਪੋਰਟ", generatedOn: "ਰਿਪੋਰਟ ਬਣਾਉਣ ਦੀ ਮਿਤੀ", environmentalPrediction: "ਵਾਤਾਵਰਣ ਅਧਾਰਿਤ ਜਾਂਚ", cropDetails: "ਫਸਲ ਦੇ ਵੇਰਵੇ", selectedCrop: "ਚੁਣੀ ਹੋਈ ਫਸਲ", soilMeasurements: "ਮਿੱਟੀ ਦੇ ਮਾਪ", weatherMeasurements: "ਮੌਸਮ ਦੇ ਮਾਪ", predictionResult: "ਜਾਂਚ ਦਾ ਨਤੀਜਾ", predictedDisease: "ਸੰਭਾਵਿਤ ਬਿਮਾਰੀ", modelScore: "ਮਾਡਲ ਸਕੋਰ", leafImagePrediction: "ਪੱਤੇ ਦੀ ਤਸਵੀਰ ਦੀ ਜਾਂਚ", uploadedLeafImage: "ਅਪਲੋਡ ਕੀਤੀ ਪੱਤੇ ਦੀ ਤਸਵੀਰ", topPredictions: "ਮੁੱਖ ਅਨੁਮਾਨ", topPredictionsUnavailable: "ਮੁੱਖ ਅਨੁਮਾਨ ਉਪਲਬਧ ਨਹੀਂ ਹਨ।", diseaseDescription: "ਬਿਮਾਰੀ ਦੇ ਵੇਰਵੇ", symptoms: "ਲੱਛਣ", possibleCauses: "ਸੰਭਾਵਿਤ ਕਾਰਨ", prevention: "ਬਚਾਅ", importantNote: "ਮਹੱਤਵਪੂਰਨ: AgriVision ਸਿੱਖਿਆ ਅਤੇ ਜਾਣਕਾਰੀ ਲਈ AI ਅਧਾਰਿਤ ਅਨੁਮਾਨ ਦਿੰਦਾ ਹੈ। ਇਹ ਪੱਕੀ ਬਿਮਾਰੀ ਦੀ ਜਾਂਚ ਨਹੀਂ ਹੈ। ਫਸਲ ਦੇ ਇਲਾਜ ਦਾ ਫੈਸਲਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਖੇਤੀ ਮਾਹਿਰ ਦੀ ਸਲਾਹ ਲਵੋ।", footerNote: "AgriVision | AI ਅਧਾਰਿਤ ਅਨੁਮਾਨ, ਪੱਕੀ ਜਾਂਚ ਨਹੀਂ", notAvailable: "ਉਪਲਬਧ ਨਹੀਂ", unknown: "ਅਣਜਾਣ" },
    te: { headerTagline: "పంట ఆరోగ్య విశ్లేషణ నివేదిక", reportTitle: "పంట ఆరోగ్య అంచనా నివేదిక", generatedOn: "నివేదిక రూపొందించిన తేదీ", environmentalPrediction: "పర్యావరణ ఆధారిత అంచనా", cropDetails: "పంట వివరాలు", selectedCrop: "ఎంచుకున్న పంట", soilMeasurements: "నేల కొలతలు", weatherMeasurements: "వాతావరణ కొలతలు", predictionResult: "అంచనా ఫలితం", predictedDisease: "అంచనా వ్యాధి", modelScore: "మోడల్ స్కోర్", leafImagePrediction: "ఆకు చిత్రం ఆధారిత అంచనా", uploadedLeafImage: "అప్‌లోడ్ చేసిన ఆకు చిత్రం", topPredictions: "ప్రధాన అంచనాలు", topPredictionsUnavailable: "ప్రధాన అంచనాలు అందుబాటులో లేవు.", diseaseDescription: "వ్యాధి వివరాలు", symptoms: "లక్షణాలు", possibleCauses: "సంభావ్య కారణాలు", prevention: "నివారణ", importantNote: "ముఖ్యమైనది: AgriVision విద్యా మరియు సమాచార ప్రయోజనాల కోసం AI ఆధారిత అంచనాలను అందిస్తుంది. ఇవి నిర్ధారిత వ్యాధి నిర్ధారణలు కావు. పంట చికిత్స నిర్ణయించే ముందు వ్యవసాయ నిపుణుడిని సంప్రదించండి.", footerNote: "AgriVision | AI ఆధారిత అంచనాలు, నిర్ధారిత నిర్ధారణలు కావు", notAvailable: "అందుబాటులో లేదు", unknown: "తెలియదు" },
    ta: { headerTagline: "பயிர் ஆரோக்கிய பகுப்பாய்வு அறிக்கை", reportTitle: "பயிர் ஆரோக்கிய கணிப்பு அறிக்கை", generatedOn: "அறிக்கை உருவாக்கிய தேதி", environmentalPrediction: "சுற்றுச்சூழல் அடிப்படையிலான கணிப்பு", cropDetails: "பயிர் விவரங்கள்", selectedCrop: "தேர்ந்தெடுத்த பயிர்", soilMeasurements: "மண் அளவீடுகள்", weatherMeasurements: "வானிலை அளவீடுகள்", predictionResult: "கணிப்பு முடிவு", predictedDisease: "கணிக்கப்பட்ட நோய்", modelScore: "மாதிரி மதிப்பெண்", leafImagePrediction: "இலைப் படக் கணிப்பு", uploadedLeafImage: "பதிவேற்றிய இலைப் படம்", topPredictions: "முக்கிய கணிப்புகள்", topPredictionsUnavailable: "முக்கிய கணிப்புகள் கிடைக்கவில்லை.", diseaseDescription: "நோய் விவரம்", symptoms: "அறிகுறிகள்", possibleCauses: "சாத்தியமான காரணங்கள்", prevention: "தடுப்பு", importantNote: "முக்கியம்: AgriVision கல்வி மற்றும் தகவல் நோக்கங்களுக்காக AI அடிப்படையிலான மதிப்பீடுகளை வழங்குகிறது. இவை உறுதிப்படுத்தப்பட்ட நோய் கண்டறிதல்கள் அல்ல. பயிர் சிகிச்சை முடிவுகளை எடுப்பதற்கு முன் வேளாண் நிபுணரை அணுகவும்.", footerNote: "AgriVision | AI மதிப்பீடுகள், உறுதிப்படுத்தப்பட்ட நோய் கண்டறிதல் அல்ல", notAvailable: "கிடைக்கவில்லை", unknown: "தெரியாதது" }
};

const dynamicTranslations = {
    hi: { aboutDisease: "🌿 रोग के बारे में", noDescription: "कोई विवरण उपलब्ध नहीं है।", predictionNote: "यह मॉडल का अनुमान है, खेत में रोग की पुष्टि नहीं।", invalidServerResponse: "सर्वर से गलत प्रतिक्रिया मिली।", predictionFailed: "भविष्यवाणी विफल रही।", downloadCombinedReport: "संयुक्त PDF रिपोर्ट डाउनलोड करें ↓", downloadPredictionReport: "PDF रिपोर्ट डाउनलोड करें ↓", analyzing: "विश्लेषण हो रहा है...", analyzingCropData: "फसल के डेटा का विश्लेषण हो रहा है...", error: "त्रुटि", invalidImageType: "कृपया JPG या PNG तस्वीर चुनें।", imageTooLarge: "तस्वीर का आकार 5 MB से अधिक नहीं होना चाहिए।", imageReadError: "अपलोड की गई पत्ती की तस्वीर पढ़ी नहीं जा सकी।", leafPrediction: "🌿 पत्ती के रोग की जाँच", uploadImageFirst: "कृपया पहले पत्ती की तस्वीर अपलोड करें।", analyzingImage: "तस्वीर का विश्लेषण हो रहा है...", analyzingLeafImage: "पत्ती की तस्वीर का विश्लेषण हो रहा है...", completePredictionFirst: "रिपोर्ट बनाने से पहले कोई जाँच पूरी करें।", pdfLibraryError: "PDF लाइब्रेरी लोड नहीं हुई। इंटरनेट जाँचकर पेज रीफ्रेश करें।", preparingPDF: "PDF तैयार हो रही है...", pdfDownloadedAttach: "PDF डाउनलोड हो गई है। रिपोर्ट भेजने के लिए इसे WhatsApp में संलग्न करें।", sharePDFError: "PDF साझा नहीं हो सकी। कृपया डाउनलोड करके साझा करें।" },
    or: { aboutDisease: "🌿 ରୋଗ ବିଷୟରେ", noDescription: "କୌଣସି ବିବରଣୀ ଉପଲବ୍ଧ ନାହିଁ।", predictionNote: "ଏହା ମଡେଲ୍‌ର ଅନୁମାନ, କ୍ଷେତରେ ନିଶ୍ଚିତ ରୋଗ ନିର୍ଣ୍ଣୟ ନୁହେଁ।", invalidServerResponse: "ସର୍ଭରରୁ ଭୁଲ୍ ଉତ୍ତର ମିଳିଲା।", predictionFailed: "ପୂର୍ବାନୁମାନ ବିଫଳ ହେଲା।", downloadCombinedReport: "ଯୁକ୍ତ PDF ରିପୋର୍ଟ ଡାଉନଲୋଡ୍ କରନ୍ତୁ ↓", downloadPredictionReport: "PDF ରିପୋର୍ଟ ଡାଉନଲୋଡ୍ କରନ୍ତୁ ↓", analyzing: "ବିଶ୍ଳେଷଣ ଚାଲିଛି...", analyzingCropData: "ଫସଲ ତଥ୍ୟ ବିଶ୍ଳେଷଣ ହେଉଛି...", error: "ତ୍ରୁଟି", invalidImageType: "ଦୟାକରି JPG କିମ୍ବା PNG ଛବି ବାଛନ୍ତୁ।", imageTooLarge: "ଛବିର ଆକାର 5 MB ରୁ ଅଧିକ ହେବା ଉଚିତ୍ ନୁହେଁ।", imageReadError: "ଅପଲୋଡ୍ ହୋଇଥିବା ପତ୍ର ଛବି ପଢ଼ିହେଲା ନାହିଁ।", leafPrediction: "🌿 ପତ୍ର ରୋଗ ଯାଞ୍ଚ", uploadImageFirst: "ଦୟାକରି ପ୍ରଥମେ ପତ୍ର ଛବି ଅପଲୋଡ୍ କରନ୍ତୁ।", analyzingImage: "ଛବି ବିଶ୍ଳେଷଣ ହେଉଛି...", analyzingLeafImage: "ପତ୍ର ଛବି ବିଶ୍ଳେଷଣ ହେଉଛି...", completePredictionFirst: "ରିପୋର୍ଟ ତିଆରି କରିବା ପୂର୍ବରୁ ଏକ ଯାଞ୍ଚ ସମ୍ପୂର୍ଣ୍ଣ କରନ୍ତୁ।", pdfLibraryError: "PDF ଲାଇବ୍ରେରୀ ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ। ଇଣ୍ଟରନେଟ୍ ଯାଞ୍ଚ କରି ପୃଷ୍ଠା ରିଫ୍ରେଶ୍ କରନ୍ତୁ।", preparingPDF: "PDF ପ୍ରସ୍ତୁତ ହେଉଛି...", pdfDownloadedAttach: "PDF ଡାଉନଲୋଡ୍ ହୋଇଛି। WhatsApp ରେ ପଠାଇବା ପାଇଁ ଫାଇଲ୍‌ଟି ସଂଲଗ୍ନ କରନ୍ତୁ।", sharePDFError: "PDF ସେୟାର୍ ହୋଇପାରିଲା ନାହିଁ। ଦୟାକରି ଡାଉନଲୋଡ୍ କରି ସେୟାର୍ କରନ୍ତୁ।" },
    bn: { aboutDisease: "🌿 রোগ সম্পর্কে", noDescription: "কোনো বিবরণ পাওয়া যায়নি।", predictionNote: "এটি মডেলের অনুমান, মাঠপর্যায়ে নিশ্চিত রোগ নির্ণয় নয়।", invalidServerResponse: "সার্ভার থেকে ভুল প্রতিক্রিয়া পাওয়া গেছে।", predictionFailed: "পূর্বাভাস ব্যর্থ হয়েছে।", downloadCombinedReport: "সম্মিলিত PDF প্রতিবেদন ডাউনলোড করুন ↓", downloadPredictionReport: "PDF প্রতিবেদন ডাউনলোড করুন ↓", analyzing: "বিশ্লেষণ চলছে...", analyzingCropData: "ফসলের তথ্য বিশ্লেষণ করা হচ্ছে...", error: "ত্রুটি", invalidImageType: "অনুগ্রহ করে JPG বা PNG ছবি নির্বাচন করুন।", imageTooLarge: "ছবির আকার 5 MB-এর বেশি হতে পারবে না।", imageReadError: "আপলোড করা পাতার ছবি পড়া যায়নি।", leafPrediction: "🌿 পাতার রোগ পরীক্ষা", uploadImageFirst: "অনুগ্রহ করে প্রথমে পাতার ছবি আপলোড করুন।", analyzingImage: "ছবি বিশ্লেষণ করা হচ্ছে...", analyzingLeafImage: "পাতার ছবি বিশ্লেষণ করা হচ্ছে...", completePredictionFirst: "প্রতিবেদন তৈরির আগে একটি পরীক্ষা সম্পন্ন করুন।", pdfLibraryError: "PDF লাইব্রেরি লোড হয়নি। ইন্টারনেট পরীক্ষা করে পৃষ্ঠা রিফ্রেশ করুন।", preparingPDF: "PDF প্রস্তুত করা হচ্ছে...", pdfDownloadedAttach: "PDF ডাউনলোড হয়েছে। WhatsApp-এ পাঠাতে ডাউনলোড করা ফাইলটি সংযুক্ত করুন।", sharePDFError: "PDF শেয়ার করা যায়নি। অনুগ্রহ করে ডাউনলোড করে শেয়ার করুন।" },
    gu: { aboutDisease: "🌿 રોગ વિશે", noDescription: "કોઈ વિગતો ઉપલબ્ધ નથી.", predictionNote: "આ મોડેલનો અંદાજ છે, ખેતરમાં રોગની પુષ્ટિ નથી.", invalidServerResponse: "સર્વર તરફથી ખોટો પ્રતિસાદ મળ્યો.", predictionFailed: "આગાહી નિષ્ફળ ગઈ.", downloadCombinedReport: "સંયુક્ત PDF અહેવાલ ડાઉનલોડ કરો ↓", downloadPredictionReport: "PDF અહેવાલ ડાઉનલોડ કરો ↓", analyzing: "વિશ્લેષણ થઈ રહ્યું છે...", analyzingCropData: "પાકના ડેટાનું વિશ્લેષણ થઈ રહ્યું છે...", error: "ભૂલ", invalidImageType: "કૃપા કરીને JPG અથવા PNG ચિત્ર પસંદ કરો.", imageTooLarge: "ચિત્રનું કદ 5 MBથી વધુ ન હોવું જોઈએ.", imageReadError: "અપલોડ કરેલું પાંદડાનું ચિત્ર વાંચી શકાયું નથી.", leafPrediction: "🌿 પાંદડાના રોગની તપાસ", uploadImageFirst: "કૃપા કરીને પહેલાં પાંદડાનું ચિત્ર અપલોડ કરો.", analyzingImage: "ચિત્રનું વિશ્લેષણ થઈ રહ્યું છે...", analyzingLeafImage: "પાંદડાના ચિત્રનું વિશ્લેષણ થઈ રહ્યું છે...", completePredictionFirst: "અહેવાલ બનાવતા પહેલાં તપાસ પૂર્ણ કરો.", pdfLibraryError: "PDF લાઇબ્રેરી લોડ થઈ શકી નથી. ઇન્ટરનેટ તપાસીને પેજ રિફ્રેશ કરો.", preparingPDF: "PDF તૈયાર થઈ રહી છે...", pdfDownloadedAttach: "PDF ડાઉનલોડ થઈ ગઈ છે. WhatsAppમાં મોકલવા માટે ફાઇલ જોડો.", sharePDFError: "PDF શેર થઈ શકી નથી. કૃપા કરીને ડાઉનલોડ કરીને શેર કરો." },
    mr: { aboutDisease: "🌿 रोगाबद्दल", noDescription: "कोणतीही माहिती उपलब्ध नाही.", predictionNote: "हा मॉडेलचा अंदाज आहे; शेतातील रोगाचे निश्चित निदान नाही.", invalidServerResponse: "सर्व्हरकडून चुकीचा प्रतिसाद मिळाला.", predictionFailed: "अंदाज अयशस्वी झाला.", downloadCombinedReport: "एकत्रित PDF अहवाल डाउनलोड करा ↓", downloadPredictionReport: "PDF अहवाल डाउनलोड करा ↓", analyzing: "विश्लेषण सुरू आहे...", analyzingCropData: "पिकाच्या डेटाचे विश्लेषण सुरू आहे...", error: "त्रुटी", invalidImageType: "कृपया JPG किंवा PNG प्रतिमा निवडा.", imageTooLarge: "प्रतिमेचा आकार 5 MB पेक्षा जास्त नसावा.", imageReadError: "अपलोड केलेली पानाची प्रतिमा वाचता आली नाही.", leafPrediction: "🌿 पानाच्या रोगाची तपासणी", uploadImageFirst: "कृपया आधी पानाची प्रतिमा अपलोड करा.", analyzingImage: "प्रतिमेचे विश्लेषण सुरू आहे...", analyzingLeafImage: "पानाच्या प्रतिमेचे विश्लेषण सुरू आहे...", completePredictionFirst: "अहवाल तयार करण्यापूर्वी तपासणी पूर्ण करा.", pdfLibraryError: "PDF लायब्ररी लोड झाली नाही. इंटरनेट तपासून पृष्ठ रीफ्रेश करा.", preparingPDF: "PDF तयार होत आहे...", pdfDownloadedAttach: "PDF डाउनलोड झाला आहे. WhatsApp वर पाठवण्यासाठी फाइल जोडा.", sharePDFError: "PDF शेअर करता आला नाही. कृपया डाउनलोड करून शेअर करा." },
    pa: { aboutDisease: "🌿 ਬਿਮਾਰੀ ਬਾਰੇ", noDescription: "ਕੋਈ ਵੇਰਵਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।", predictionNote: "ਇਹ ਮਾਡਲ ਦਾ ਅਨੁਮਾਨ ਹੈ, ਖੇਤ ਵਿੱਚ ਬਿਮਾਰੀ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ।", invalidServerResponse: "ਸਰਵਰ ਤੋਂ ਗਲਤ ਜਵਾਬ ਮਿਲਿਆ।", predictionFailed: "ਅਨੁਮਾਨ ਅਸਫਲ ਰਿਹਾ।", downloadCombinedReport: "ਸੰਯੁਕਤ PDF ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਕਰੋ ↓", downloadPredictionReport: "PDF ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਕਰੋ ↓", analyzing: "ਵਿਸ਼ਲੇਸ਼ਣ ਜਾਰੀ ਹੈ...", analyzingCropData: "ਫਸਲ ਦੇ ਡਾਟੇ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਹੋ ਰਿਹਾ ਹੈ...", error: "ਗਲਤੀ", invalidImageType: "ਕਿਰਪਾ ਕਰਕੇ JPG ਜਾਂ PNG ਤਸਵੀਰ ਚੁਣੋ।", imageTooLarge: "ਤਸਵੀਰ ਦਾ ਆਕਾਰ 5 MB ਤੋਂ ਵੱਧ ਨਹੀਂ ਹੋਣਾ ਚਾਹੀਦਾ।", imageReadError: "ਅਪਲੋਡ ਕੀਤੀ ਪੱਤੇ ਦੀ ਤਸਵੀਰ ਪੜ੍ਹੀ ਨਹੀਂ ਜਾ ਸਕੀ।", leafPrediction: "🌿 ਪੱਤੇ ਦੀ ਬਿਮਾਰੀ ਦੀ ਜਾਂਚ", uploadImageFirst: "ਕਿਰਪਾ ਕਰਕੇ ਪਹਿਲਾਂ ਪੱਤੇ ਦੀ ਤਸਵੀਰ ਅਪਲੋਡ ਕਰੋ।", analyzingImage: "ਤਸਵੀਰ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਹੋ ਰਿਹਾ ਹੈ...", analyzingLeafImage: "ਪੱਤੇ ਦੀ ਤਸਵੀਰ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਹੋ ਰਿਹਾ ਹੈ...", completePredictionFirst: "ਰਿਪੋਰਟ ਬਣਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚ ਪੂਰੀ ਕਰੋ।", pdfLibraryError: "PDF ਲਾਇਬ੍ਰੇਰੀ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀ। ਇੰਟਰਨੈੱਟ ਜਾਂਚ ਕੇ ਪੰਨਾ ਰਿਫ੍ਰੈਸ਼ ਕਰੋ।", preparingPDF: "PDF ਤਿਆਰ ਹੋ ਰਹੀ ਹੈ...", pdfDownloadedAttach: "PDF ਡਾਊਨਲੋਡ ਹੋ ਗਈ ਹੈ। WhatsApp 'ਤੇ ਭੇਜਣ ਲਈ ਫਾਈਲ ਜੋੜੋ।", sharePDFError: "PDF ਸਾਂਝੀ ਨਹੀਂ ਹੋ ਸਕੀ। ਕਿਰਪਾ ਕਰਕੇ ਡਾਊਨਲੋਡ ਕਰਕੇ ਸਾਂਝੀ ਕਰੋ।" },
    te: { aboutDisease: "🌿 వ్యాధి గురించి", noDescription: "వివరాలు అందుబాటులో లేవు.", predictionNote: "ఇది మోడల్ అంచనా మాత్రమే; పొలంలో నిర్ధారించిన వ్యాధి నిర్ధారణ కాదు.", invalidServerResponse: "సర్వర్ నుండి చెల్లని స్పందన వచ్చింది.", predictionFailed: "అంచనా విఫలమైంది.", downloadCombinedReport: "సంయుక్త PDF నివేదికను డౌన్‌లోడ్ చేయండి ↓", downloadPredictionReport: "PDF నివేదికను డౌన్‌లోడ్ చేయండి ↓", analyzing: "విశ్లేషిస్తోంది...", analyzingCropData: "పంట డేటాను విశ్లేషిస్తోంది...", error: "లోపం", invalidImageType: "దయచేసి JPG లేదా PNG చిత్రాన్ని ఎంచుకోండి.", imageTooLarge: "చిత్ర పరిమాణం 5 MB మించకూడదు.", imageReadError: "అప్‌లోడ్ చేసిన ఆకు చిత్రాన్ని చదవలేకపోయాం.", leafPrediction: "🌿 ఆకు వ్యాధి అంచనా", uploadImageFirst: "దయచేసి ముందుగా ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి.", analyzingImage: "చిత్రాన్ని విశ్లేషిస్తోంది...", analyzingLeafImage: "ఆకు చిత్రాన్ని విశ్లేషిస్తోంది...", completePredictionFirst: "నివేదిక రూపొందించే ముందు ఒక అంచనాను పూర్తి చేయండి.", pdfLibraryError: "PDF లైబ్రరీ లోడ్ కాలేదు. ఇంటర్నెట్ తనిఖీ చేసి పేజీని రిఫ్రెష్ చేయండి.", preparingPDF: "PDF సిద్ధమవుతోంది...", pdfDownloadedAttach: "PDF డౌన్‌లోడ్ అయింది. WhatsAppలో పంపడానికి ఫైల్‌ను జత చేయండి.", sharePDFError: "PDFను పంచుకోలేకపోయాం. దయచేసి డౌన్‌లోడ్ చేసి పంచుకోండి." },
    ta: { aboutDisease: "🌿 நோய் பற்றி", noDescription: "விவரம் கிடைக்கவில்லை.", predictionNote: "இது மாதிரியின் மதிப்பீடு மட்டுமே; வயலில் உறுதிப்படுத்தப்பட்ட நோய் கண்டறிதல் அல்ல.", invalidServerResponse: "சேவையகத்திலிருந்து தவறான பதில் கிடைத்தது.", predictionFailed: "கணிப்பு தோல்வியடைந்தது.", downloadCombinedReport: "ஒருங்கிணைந்த PDF அறிக்கையைப் பதிவிறக்கவும் ↓", downloadPredictionReport: "PDF அறிக்கையைப் பதிவிறக்கவும் ↓", analyzing: "பகுப்பாய்வு நடைபெறுகிறது...", analyzingCropData: "பயிர் தரவு பகுப்பாய்வு செய்யப்படுகிறது...", error: "பிழை", invalidImageType: "JPG அல்லது PNG படத்தைத் தேர்ந்தெடுக்கவும்.", imageTooLarge: "படத்தின் அளவு 5 MB-ஐ விட அதிகமாக இருக்கக்கூடாது.", imageReadError: "பதிவேற்றிய இலைப் படத்தைப் படிக்க முடியவில்லை.", leafPrediction: "🌿 இலை நோய் கணிப்பு", uploadImageFirst: "முதலில் இலைப் படத்தைப் பதிவேற்றவும்.", analyzingImage: "படம் பகுப்பாய்வு செய்யப்படுகிறது...", analyzingLeafImage: "இலைப் படம் பகுப்பாய்வு செய்யப்படுகிறது...", completePredictionFirst: "அறிக்கையை உருவாக்குவதற்கு முன் கணிப்பை முடிக்கவும்.", pdfLibraryError: "PDF நூலகத்தை ஏற்ற முடியவில்லை. இணையத்தைச் சரிபார்த்து பக்கத்தைப் புதுப்பிக்கவும்.", preparingPDF: "PDF தயாராகிறது...", pdfDownloadedAttach: "PDF பதிவிறக்கப்பட்டது. WhatsApp-ல் அனுப்ப பதிவிறக்கிய கோப்பை இணைக்கவும்.", sharePDFError: "PDF-ஐப் பகிர முடியவில்லை. பதிவிறக்கம் செய்து பகிரவும்." }
};

Object.entries(dynamicTranslations).forEach(([language, entries]) => {
    Object.assign(translations[language], entries);
    translations[language].symptoms = pdfTranslations[language].symptoms;
    translations[language].possibleCauses = pdfTranslations[language].possibleCauses;
    translations[language].prevention = pdfTranslations[language].prevention;
    translations[language].topPredictions = pdfTranslations[language].topPredictions;
    translations[language].predictionResult = pdfTranslations[language].predictionResult;
    translations[language].modelScore = pdfTranslations[language].modelScore;
});

function translateText(key) {
    return translations[currentLanguage]?.[key] ??
        translations.en[key] ??
        key;
}

function getFeatureLabel(feature) {
    return fieldTranslations[currentLanguage]?.[feature] ??
        feature.replaceAll("_", " ");
}

function translateFeatureLabels() {
    document.querySelectorAll("[data-feature-label]").forEach(label => {
        const feature = label.dataset.featureLabel;
        label.textContent = getFeatureLabel(feature);
    });
}

function translateDynamicElements() {
    translateFarmerServiceCards();
    if (downloadReportButton && !downloadReportButton.disabled) {
        updateReportButton();
    }

    if (shareReportButton && !shareReportButton.disabled) {
        shareReportButton.textContent = translateText("sharePDF");
    }

    if (environmentalReportData?.prediction && result) {
        displayResult(environmentalReportData.prediction);
    }

    if (leafReportData?.prediction && imageResult) {
        displayImageResult(leafReportData.prediction);
    }

    if (navMenuToggle) {
        const isOpen = navLinks?.classList.contains("mobile-menu-open");
        navMenuToggle.setAttribute(
            "aria-label",
            translateText(isOpen ? "closeMenu" : "openMenu")
        );
    }
}

const originalStaticText = new WeakMap();

function normalizeTranslationText(value) {
    return String(value ?? "").replace(/\s+/g, " ").trim();
}

function getEnglishTranslationLookup() {
    const lookup = new Map();
    Object.entries(translations.en).forEach(([key, value]) => {
        if (typeof value === "string" && !value.includes("<")) {
            const normalized = normalizeTranslationText(value);
            if (normalized && !lookup.has(normalized)) lookup.set(normalized, key);
        }
    });
    return lookup;
}

function translateStaticTextNodes(root = document) {
    const lookup = getEnglishTranslationLookup();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(node => {
        const parent = node.parentElement;
        if (!parent || parent.closest("script,style,noscript,textarea,[data-i18n]")) return;
        if (!originalStaticText.has(node)) originalStaticText.set(node, node.nodeValue);
        const original = originalStaticText.get(node);
        const normalized = normalizeTranslationText(original);
        const key = lookup.get(normalized);
        if (!key) return;
        const leading = original.match(/^\s*/)?.[0] ?? "";
        const trailing = original.match(/\s*$/)?.[0] ?? "";
        const translated = translateText(key);
        const nextValue = `${leading}${translated}${trailing}`;
        if (node.nodeValue !== nextValue) node.nodeValue = nextValue;
    });

    document.querySelectorAll("input[placeholder],textarea[placeholder]").forEach(element => {
        if (!element.dataset.originalPlaceholder) element.dataset.originalPlaceholder = element.placeholder;
        const key = lookup.get(normalizeTranslationText(element.dataset.originalPlaceholder));
        if (key) element.placeholder = translateText(key);
    });

    document.querySelectorAll("[aria-label]").forEach(element => {
        if (!element.dataset.originalAriaLabel) element.dataset.originalAriaLabel = element.getAttribute("aria-label");
        const key = lookup.get(normalizeTranslationText(element.dataset.originalAriaLabel));
        if (key) element.setAttribute("aria-label", translateText(key));
    });

    document.querySelectorAll("[title]").forEach(element => {
        if (!element.dataset.originalTitle) element.dataset.originalTitle = element.getAttribute("title");
        const key = lookup.get(normalizeTranslationText(element.dataset.originalTitle));
        if (key) element.setAttribute("title", translateText(key));
    });

    document.querySelectorAll("img[alt]").forEach(element => {
        if (!element.dataset.originalAlt) element.dataset.originalAlt = element.getAttribute("alt");
        const key = lookup.get(normalizeTranslationText(element.dataset.originalAlt));
        if (key) element.setAttribute("alt", translateText(key));
    });
}

function startStaticTranslationObserver() {
    if (window.agrivisionTranslationObserver) return;
    window.agrivisionTranslationObserver = new MutationObserver(records => {
        records.forEach(record => {
            record.addedNodes?.forEach(node => {
                if (node.nodeType === Node.TEXT_NODE) {
                    translateStaticTextNodes(node.parentElement || document);
                } else if (node.nodeType === Node.ELEMENT_NODE) {
                    translateStaticTextNodes(node);
                }
            });
        });
    });
    window.agrivisionTranslationObserver.observe(document.body, {
        childList: true,
        subtree: true
    });
}

function translateFarmerServiceCards() {
    const cards = document.querySelectorAll(".services-grid .service-card");
    const descriptions = ["pmKisanDescription", "pmFasalDescription", "soilCardDescription", "farmerPortalDescription", "mkisanDescription"];
    const titles = [null, "pmFasal", "soilHealthCard", "farmerPortal", "mkisanPortal"];
    cards.forEach((card, index) => {
        const heading = card.querySelector("h3");
        const paragraph = card.querySelector("p:not(.helpline-label):not(.helpline-number)");
        const portalLink = card.querySelector("a");
        if (heading && titles[index]) heading.textContent = translateText(titles[index]);
        if (paragraph && descriptions[index]) paragraph.textContent = translateText(descriptions[index]);
        if (portalLink) portalLink.textContent = translateText("visitPortal");
        const helpline = card.querySelector(".helpline-label");
        if (helpline) helpline.textContent = translateText("insuranceHelpline");
    });
}

function applyLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;

    document.documentElement.lang = language;
    document.documentElement.dir = "ltr";

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        const translated = translateText(key);

        if (translated !== key) {
            element.innerHTML = translated;
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        element.placeholder = translateText(element.dataset.i18nPlaceholder);
    });

    document.querySelectorAll("[data-i18n-title]").forEach(element => {
        element.title = translateText(element.dataset.i18nTitle);
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
        element.setAttribute(
            "aria-label",
            translateText(element.dataset.i18nAriaLabel)
        );
    });

    const heroHeading = document.querySelector(".hero-content h1");
    if (heroHeading && translations[language].heroTitle) {
        heroHeading.innerHTML = translations[language].heroTitle;
    }

    translateFeatureLabels();
    translateStaticTextNodes();
    translateFarmerServiceCards();
    translateDynamicElements();

    const selector = document.getElementById("languageSelector");

    if (selector) {
        selector.value = language;
    }

    try {
        localStorage.setItem("agrivisionLanguage", language);
    } catch (error) {
        console.warn("Could not save language preference:", error);
    }
}

function initializeLanguage() {
    const selector = document.getElementById("languageSelector");

    if (selector && !selector.dataset.languageListenerAttached) {
        selector.addEventListener("change", event => {
            applyLanguage(event.target.value);
        });

        selector.dataset.languageListenerAttached = "true";
    }

    let savedLanguage = "en";

    try {
        savedLanguage = localStorage.getItem("agrivisionLanguage") || "en";
    } catch {
        savedLanguage = "en";
    }

    applyLanguage(translations[savedLanguage] ? savedLanguage : "en");
    startStaticTranslationObserver();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeLanguage, { once: true });
} else {
    initializeLanguage();
}