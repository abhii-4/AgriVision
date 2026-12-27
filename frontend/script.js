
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
const pdfReportActions = document.querySelector(".pdf-report-actions");
const predictionContainer = document.querySelector(".prediction-container");

const navbar = document.querySelector(".navbar");
const navContainer = document.querySelector(".nav-container");
const navLinks = document.querySelector(".nav-links");

if (navbar && navContainer && navLinks) {
    const menuButton = document.createElement("button");

    menuButton.type = "button";
    menuButton.className = "mobile-menu-toggle";
    menuButton.innerHTML = "⋮";
    menuButton.setAttribute("aria-label", "Toggle navigation menu");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-controls", "mobileNavigation");

    navLinks.id = "mobileNavigation";

    navContainer.insertBefore(menuButton, navLinks);

    menuButton.addEventListener("click", function() {
        const isOpen = navLinks.classList.toggle("mobile-menu-open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function() {
            navLinks.classList.remove("mobile-menu-open");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", function(event) {
        if (!navbar.contains(event.target)) {
            navLinks.classList.remove("mobile-menu-open");
            menuButton.setAttribute("aria-expanded", "false");
        }
    });

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            navLinks.classList.remove("mobile-menu-open");
            menuButton.setAttribute("aria-expanded", "false");
        }
    });
}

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
let shareReportButton = null;

if (downloadReportButton) {
    shareReportButton = document.createElement("button");
    shareReportButton.id = "shareReportButton";
    shareReportButton.type = "button";
    shareReportButton.textContent = "Share PDF ↗";
    shareReportButton.className = downloadReportButton.className;
    shareReportButton.hidden = true;
    shareReportButton.disabled = true;

    downloadReportButton.insertAdjacentElement(
        "afterend",
        shareReportButton
    );
}

function generateInputs(featureList, container) {
    if (!container) return;

    featureList.forEach(feature => {
        const group = document.createElement("div");
        group.className = "input-group";

        const label = document.createElement("label");
        label.htmlFor = feature;
        label.textContent = feature.replaceAll("_", " ");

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
        li.textContent = item;
        list.appendChild(li);
    });

    container.append(heading, list);
}

function displayDiseaseInfo(container, info) {
    if (!info) {
        const message = document.createElement("p");
        message.textContent = "Additional disease information is unavailable.";
        container.appendChild(message);
        return;
    }

    const heading = document.createElement("h3");
    heading.textContent = "🌿 About the Disease";

    const description = document.createElement("p");
    description.textContent = info.description || "No description available.";

    container.append(heading, description);

    addInformationSection(container, "🩺 Symptoms", info.symptoms);
    addInformationSection(container, "⚠️ Possible Causes", info.causes);
    addInformationSection(container, "🛡️ Prevention", info.prevention);
}

function displayTopPredictions(container, predictions, imageMode = false) {
    if (!Array.isArray(predictions) || predictions.length === 0) return;

    const heading = document.createElement("h3");
    heading.textContent = "📊 Top Predictions";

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
    heading.textContent = "🔬 Prediction Result";

    const disease = document.createElement("h3");
    disease.textContent = data.predicted_disease;

    const confidence = document.createElement("p");
    confidence.textContent = `Model score: ${data.confidence}%`;

    const note = document.createElement("p");
    note.textContent =
        "This is a model estimate, not a confirmed field diagnosis.";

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
        throw new Error("Invalid response from the server.");
    }

    if (!response.ok || !data.success) {
        throw new Error(data.error || "Prediction failed.");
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
        downloadReportButton.textContent = "Download Combined PDF Report ↓";
    } else {
        downloadReportButton.textContent = "Download Prediction PDF ↓";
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
        predictButton.innerHTML = "<span>Analyzing...</span><span>⏳</span>";
        result.textContent = "Analyzing crop data...";

        try {
            const response = await fetch(
                "https://agrivision-backend-3lyu.onrender.com/predict",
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
            message.textContent = "Error: " + error.message;

            result.appendChild(message);
            console.error("Environmental Prediction Error:", error);

        } finally {
            predictButton.disabled = false;
            predictButton.innerHTML =
                "<span>Analyze Crop Health</span><span>→</span>";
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
        alert("Please select a JPG or PNG image.");
        clearImagePreview();
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Image size must not exceed 5 MB.");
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
            new Error("Could not read the uploaded leaf image.")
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
    heading.textContent = "🌿 Leaf Disease Prediction";

    const disease = document.createElement("h3");
    disease.textContent = data.disease_name || data.predicted_disease;

    const confidence = document.createElement("p");
    confidence.textContent = `Model score: ${data.confidence}%`;

    const note = document.createElement("p");
    note.textContent =
        "This is a model estimate, not a confirmed field diagnosis.";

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
                imageResult.textContent = "Please upload a leaf image first.";
                return;
            }

            if (!["image/jpeg", "image/png"].includes(file.type)) {
                imageResult.textContent = "Only JPG and PNG images are supported.";
                return;
            }

            if (file.size > 5 * 1024 * 1024) {
                imageResult.textContent = "Image size must not exceed 5 MB.";
                return;
            }

            const formData = new FormData();
            formData.append("image", file);

            leafReportData = null;
            updateReportButton();

            imagePredictButton.disabled = true;
            imagePredictButton.innerHTML =
                "<span>Analyzing Image...</span><span>⏳</span>";

            imageResult.textContent = "Analyzing leaf image...";

            try {
                const response = await fetch(
                    "https://agrivision-backend-3lyu.onrender.com/predict-image",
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
                message.textContent = "Error: " + error.message;

                imageResult.appendChild(message);
                console.error("Image Prediction Error:", error);

            } finally {
                imagePredictButton.disabled = false;
                imagePredictButton.innerHTML =
                    "<span>Detect Leaf Disease</span><span>→</span>";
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

function createPDFReport() {
    if (!environmentalReportData && !leafReportData) {
        throw new Error("Please complete a prediction before generating the report.");
    }

    if (!window.jspdf || !window.jspdf.jsPDF) {
        throw new Error(
            "PDF library could not be loaded. Please check your internet connection and refresh the page."
        );
    }

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 17;
    const contentWidth = pageWidth - margin * 2;

    let y = 38;

    function drawHeader() {
        doc.setFillColor(23, 98, 58);
        doc.rect(0, 0, pageWidth, 27, "F");

        doc.setTextColor(255, 255, 255);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(19);
        doc.text("AgriVision", margin, 13);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.text("CROP HEALTH ANALYSIS REPORT", margin, 20);

        doc.setTextColor(38, 55, 45);
    }

    function drawFooter() {
        const pageCount = doc.internal.getNumberOfPages();

        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);

            doc.setDrawColor(220, 230, 220);
            doc.line(
                margin,
                pageHeight - 15,
                pageWidth - margin,
                pageHeight - 15
            );

            doc.setFont("helvetica", "normal");
            doc.setFontSize(8);
            doc.setTextColor(110, 125, 114);

            doc.text(
                "AgriVision | AI-generated estimates, not confirmed diagnoses",
                margin,
                pageHeight - 9
            );

            doc.text(
                `Page ${i} of ${pageCount}`,
                pageWidth - margin,
                pageHeight - 9,
                { align: "right" }
            );
        }
    }

    function newPage() {
        doc.addPage();
        drawHeader();
        y = 38;
    }

    function checkSpace(required = 12) {
        if (y + required > pageHeight - 22) {
            newPage();
        }
    }

    function addTitle(text) {
        checkSpace(18);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(15);
        doc.setTextColor(16, 69, 42);
        doc.text(text, margin, y);

        y += 10;
    }

    function addSubheading(text) {
        checkSpace(13);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.setTextColor(23, 98, 58);
        doc.text(text, margin, y);

        y += 7;
    }

    function addText(text, bold = false) {
        const lines = doc.splitTextToSize(
            String(text ?? "Not available"),
            contentWidth
        );

        const height = lines.length * 5 + 2;
        checkSpace(height);

        doc.setFont("helvetica", bold ? "bold" : "normal");
        doc.setFontSize(9);
        doc.setTextColor(38, 55, 45);
        doc.text(lines, margin, y);

        y += height;
    }

    function addField(label, value) {
        addText(`${label}: ${value}`);
    }

    function addList(title, items) {
        if (!Array.isArray(items) || items.length === 0) return;

        addSubheading(title);

        items.forEach(item => {
            addText(`- ${item}`);
        });

        y += 2;
    }

    function addPredictions(predictions, imageMode = false) {
        if (!Array.isArray(predictions) || predictions.length === 0) {
            addText("Top predictions are unavailable.");
            return;
        }

        addSubheading("Top Predictions");

        predictions.forEach((item, index) => {
            const name = imageMode
                ? item.disease_name || item.disease
                : item.disease;

            addText(
                `${index + 1}. ${name || "Unknown"} - ${Number(item.confidence) || 0}%`
            );
        });

        y += 2;
    }

    function addDiseaseDetails(info) {
        if (!info) {
            addText("Additional disease information is unavailable.");
            return;
        }

        addSubheading("Disease Description");
        addText(info.description || "No description available.");

        addList("Symptoms", info.symptoms);
        addList("Possible Causes", info.causes);
        addList("Prevention", info.prevention);
    }

    drawHeader();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(16, 69, 42);
    doc.text("Crop Health Prediction Report", margin, y);

    y += 10;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(90, 105, 94);

    doc.text(
        `Generated on: ${new Date().toLocaleString()}`,
        margin,
        y
    );

    y += 12;

    if (environmentalReportData) {
        addTitle("1. Environmental Prediction");

        const environment = environmentalReportData;
        const environmentPrediction = environment.prediction;

        addSubheading("Crop Details");
        addField("Selected Crop", environment.inputs.crop);

        addSubheading("Soil Measurements");

        Object.entries(environment.inputs.soil).forEach(([key, value]) => {
            addField(key, value);
        });

        addSubheading("Weather Measurements");

        Object.entries(environment.inputs.weather).forEach(([key, value]) => {
            addField(key, value);
        });

        addSubheading("Prediction Result");
        addField(
            "Predicted Disease",
            environmentPrediction.predicted_disease
        );
        addField("Model Score", `${environmentPrediction.confidence}%`);

        addPredictions(environmentPrediction.top_predictions);
        addDiseaseDetails(environment.diseaseInfo);
    }

    if (leafReportData) {
        if (environmentalReportData) {
            newPage();
        }

        addTitle(
            environmentalReportData
                ? "2. Leaf Image Prediction"
                : "1. Leaf Image Prediction"
        );

        const leaf = leafReportData;
        const leafPrediction = leaf.prediction;

        addSubheading("Uploaded Leaf Image");

        if (leaf.imageData) {
            try {
                const imageFormat = leaf.imageType === "image/png"
                    ? "PNG"
                    : "JPEG";

                const imageProperties = doc.getImageProperties(leaf.imageData);

                const maxImageWidth = contentWidth;
                const maxImageHeight = 65;

                const ratio = Math.min(
                    maxImageWidth / imageProperties.width,
                    maxImageHeight / imageProperties.height
                );

                const imageWidth = imageProperties.width * ratio;
                const imageHeight = imageProperties.height * ratio;

                checkSpace(imageHeight + 8);

                doc.addImage(
                    leaf.imageData,
                    imageFormat,
                    margin,
                    y,
                    imageWidth,
                    imageHeight
                );

                y += imageHeight + 8;

            } catch (error) {
                addText("The uploaded image could not be inserted into the PDF.");
            }
        }

        addSubheading("Prediction Result");

        addField(
            "Predicted Disease",
            leafPrediction.disease_name || leafPrediction.predicted_disease
        );

        addField("Model Score", `${leafPrediction.confidence}%`);

        addPredictions(leafPrediction.top_predictions, true);
        addDiseaseDetails(leafPrediction.disease_info);
    }

    checkSpace(25);

    y += 5;

    addText(
        "Important: AgriVision provides AI-generated estimates for educational and informational purposes. Results are not confirmed field diagnoses. Please consult an agricultural expert before taking crop treatment decisions."
    );

    drawFooter();

    const fileName = environmentalReportData && leafReportData
        ? "AgriVision_Combined_Prediction_Report.pdf"
        : environmentalReportData
            ? "AgriVision_Environmental_Prediction_Report.pdf"
            : "AgriVision_Leaf_Prediction_Report.pdf";

    const pdfBlob = doc.output("blob");

    return {
        blob: pdfBlob,
        fileName: fileName
    };
}

function downloadPDFReport() {
    try {
        const report = createPDFReport();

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
        alert("Please complete a prediction before sharing the report.");
        return;
    }

    if (!shareReportButton) return;

    shareReportButton.disabled = true;
    shareReportButton.textContent = "Preparing PDF...";

    try {
        const report = createPDFReport();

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

            alert(
                "Your PDF has been downloaded. Attach the downloaded PDF in WhatsApp to send the actual report."
            );
        }

    } catch (error) {
        if (error.name !== "AbortError") {
            console.error("PDF Sharing Error:", error);
            alert("Could not share the PDF. Please download it and share manually.");
        }

    } finally {
        shareReportButton.disabled = false;
        shareReportButton.textContent = "Share PDF ↗";
    }
}

if (downloadReportButton) {
    downloadReportButton.addEventListener("click", downloadPDFReport);
}

if (shareReportButton) {
    shareReportButton.addEventListener("click", sharePDFReport);
}

function updateReportButton() {
    const hasReport = Boolean(environmentalPrediction || imagePrediction);

    downloadReportButton.hidden = !hasReport;
    downloadReportButton.disabled = !hasReport;

    shareReportButton.hidden = !hasReport;
    shareReportButton.disabled = !hasReport;
}
