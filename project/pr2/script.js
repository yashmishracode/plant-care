// ==========================================
// PLANT CARE ASSISTANT
// ==========================================


// ------------------------------------------
// HTML ELEMENTS
// ------------------------------------------

const imageUpload = document.getElementById("imageUpload");

const plantImage = document.getElementById("plantImage");

const imagePlaceholder =
    document.getElementById("imagePlaceholder");

const cameraButton =
    document.getElementById("cameraButton");

const captureButton =
    document.getElementById("captureButton");

const camera =
    document.getElementById("camera");

const canvas =
    document.getElementById("canvas");

const loading =
    document.getElementById("loading");

const result =
    document.getElementById("result");

const plantName =
    document.getElementById("plantName");

const plantDescription =
    document.getElementById("plantDescription");

const confidence =
    document.getElementById("confidence");

const waterText =
    document.getElementById("waterText");

const manureText =
    document.getElementById("manureText");

const sunlightText =
    document.getElementById("sunlightText");

const temperatureText =
    document.getElementById("temperatureText");

const nextWater =
    document.getElementById("nextWater");

const nextManure =
    document.getElementById("nextManure");

const plantSelect =
    document.getElementById("plantSelect");


// ------------------------------------------
// PLANT DATABASE
// ------------------------------------------

const plantDatabase = {

    rose: {

        name: "Rose",

        description:
            "Roses prefer regular watering, good sunlight and nutrient-rich soil.",

        waterDays: 2,

        manureDays: 30,

        sunlight: "5–6 hours",

        temperature: "18–30°C"

    },


    tulsi: {

        name: "Tulsi",

        description:
            "Tulsi grows well in warm conditions with plenty of sunlight and moderate watering.",

        waterDays: 2,

        manureDays: 30,

        sunlight: "5–6 hours",

        temperature: "20–35°C"

    },


    moneyPlant: {

        name: "Money Plant",

        description:
            "Money plants are easy to maintain and can grow in indirect sunlight.",

        waterDays: 7,

        manureDays: 45,

        sunlight: "Indirect light",

        temperature: "18–30°C"

    },


    aloeVera: {

        name: "Aloe Vera",

        description:
            "Aloe Vera stores water in its leaves and therefore needs less frequent watering.",

        waterDays: 10,

        manureDays: 60,

        sunlight: "4–6 hours",

        temperature: "18–32°C"

    },


    snakePlant: {

        name: "Snake Plant",

        description:
            "Snake plants are drought tolerant and are suitable for indoor environments.",

        waterDays: 14,

        manureDays: 60,

        sunlight: "Low–medium",

        temperature: "18–30°C"

    },


    tomato: {

        name: "Tomato Plant",

        description:
            "Tomato plants need regular moisture, sunlight and nutrients for healthy fruit production.",

        waterDays: 2,

        manureDays: 20,

        sunlight: "6–8 hours",

        temperature: "20–30°C"

    },


    mint: {

        name: "Mint",

        description:
            "Mint likes moist soil and partial to full sunlight.",

        waterDays: 2,

        manureDays: 30,

        sunlight: "4–6 hours",

        temperature: "15–30°C"

    },


    hibiscus: {

        name: "Hibiscus",

        description:
            "Hibiscus plants need good sunlight, regular watering and periodic feeding.",

        waterDays: 3,

        manureDays: 30,

        sunlight: "5–6 hours",

        temperature: "18–32°C"

    }

};


// ------------------------------------------
// MOBILE NET MODEL
// ------------------------------------------

let model = null;


// Load AI model

async function loadModel() {

    try {

        console.log("Loading AI model...");

        model = await mobilenet.load();

        console.log("AI model loaded successfully.");

    }

    catch (error) {

        console.error(
            "Could not load AI model:",
            error
        );

    }

}


// Start loading when website opens

loadModel();


// ------------------------------------------
// IMAGE UPLOAD
// ------------------------------------------

imageUpload.addEventListener(
    "change",
    function(event) {

        const file =
            event.target.files[0];

        if (!file) {
            return;
        }

        const reader =
            new FileReader();

        reader.onload =
            function(e) {

                plantImage.src =
                    e.target.result;

                showImage();

                analyzePlant();

            };

        reader.readAsDataURL(file);

    }
);


// ------------------------------------------
// SHOW IMAGE
// ------------------------------------------

function showImage() {

    imagePlaceholder.style.display =
        "none";

    camera.style.display =
        "none";

    plantImage.style.display =
        "block";

}


// ------------------------------------------
// CAMERA
// ------------------------------------------

let cameraStream = null;


cameraButton.addEventListener(
    "click",
    async function() {

        try {

            cameraStream =
                await navigator.mediaDevices
                    .getUserMedia({
                        video: {
                            facingMode: "environment"
                        },
                        audio: false
                    });

            camera.srcObject =
                cameraStream;

            camera.style.display =
                "block";

            plantImage.style.display =
                "none";

            imagePlaceholder.style.display =
                "none";

            captureButton.style.display =
                "inline-block";

            cameraButton.style.display =
                "none";

        }

        catch (error) {

            alert(
                "Camera could not be opened. Please allow camera permission or upload an image."
            );

            console.error(error);

        }

    }
);


// ------------------------------------------
// CAPTURE CAMERA IMAGE
// ------------------------------------------

captureButton.addEventListener(
    "click",
    function() {

        const context =
            canvas.getContext("2d");

        canvas.width =
            camera.videoWidth;

        canvas.height =
            camera.videoHeight;

        context.drawImage(
            camera,
            0,
            0,
            canvas.width,
            canvas.height
        );

        plantImage.src =
            canvas.toDataURL("image/png");

        plantImage.style.display =
            "block";

        camera.style.display =
            "none";

        captureButton.style.display =
            "none";

        cameraButton.style.display =
            "inline-block";


        // Stop camera

        if (cameraStream) {

            cameraStream
                .getTracks()
                .forEach(
                    track => track.stop()
                );

        }


        analyzePlant();

    }
);


// ------------------------------------------
// ANALYZE IMAGE
// ------------------------------------------

async function analyzePlant() {

    loading.style.display =
        "block";

    result.style.display =
        "none";


    // Wait for AI model

    if (!model) {

        await loadModel();

    }


    if (!model) {

        loading.style.display =
            "none";

        result.style.display =
            "block";

        confidence.textContent =
            "Manual";

        plantName.textContent =
            "Plant not identified";

        plantDescription.textContent =
            "Please select your plant manually from the list below.";

        return;

    }


    try {

        const predictions =
            await model.classify(
                plantImage
            );


        console.log(
            "AI predictions:",
            predictions
        );


        const bestPrediction =
            predictions[0];


        const detectedPlant =
            findPlant(
                bestPrediction.className
            );


        loading.style.display =
            "none";

        result.style.display =
            "block";


        if (detectedPlant) {

            displayPlant(
                detectedPlant,
                Math.round(
                    bestPrediction.probability * 100
                )
            );

        }

        else {

            confidence.textContent =
                Math.round(
                    bestPrediction.probability * 100
                ) + "%";

            plantName.textContent =
                "Plant not confidently identified";

            plantDescription.textContent =
                "AI detected: " +
                bestPrediction.className +
                ". Please choose your plant manually below for accurate care recommendations.";

            waterText.textContent =
                "-";

            manureText.textContent =
                "-";

            sunlightText.textContent =
                "-";

            temperatureText.textContent =
                "-";

            nextWater.textContent =
                "-";

            nextManure.textContent =
                "-";

        }

    }

    catch (error) {

        console.error(error);

        loading.style.display =
            "none";

        result.style.display =
            "block";

        plantName.textContent =
            "Analysis failed";

        plantDescription.textContent =
            "Please try another picture or select your plant manually.";

    }

}


// ------------------------------------------
// FIND PLANT FROM AI RESULT
// ------------------------------------------

function findPlant(label) {

    label =
        label.toLowerCase();


    if (
        label.includes("rose")
    ) {
        return "rose";
    }


    if (
        label.includes("aloe")
    ) {
        return "aloeVera";
    }


    if (
        label.includes("hibiscus")
    ) {
        return "hibiscus";
    }


    if (
        label.includes("mint")
    ) {
        return "mint";
    }


    if (
        label.includes("tomato")
    ) {
        return "tomato";
    }


    if (
        label.includes("snake")
    ) {
        return "snakePlant";
    }


    if (
        label.includes("pot")
        ||
        label.includes("plant")
        ||
        label.includes("flower")
    ) {

        // We don't automatically assume
        // a plant type because this could
        // produce an incorrect recommendation.

        return null;

    }


    return null;

}


// ------------------------------------------
// DISPLAY PLANT INFORMATION
// ------------------------------------------

function displayPlant(
    plantKey,
    confidenceValue
) {

    const plant =
        plantDatabase[plantKey];


    if (!plant) {
        return;
    }


    plantName.textContent =
        plant.name;


    plantDescription.textContent =
        plant.description;


    confidence.textContent =
        confidenceValue + "% AI match";


    waterText.textContent =
        "Every " +
        plant.waterDays +
        " days";


    manureText.textContent =
        "Every " +
        plant.manureDays +
        " days";


    sunlightText.textContent =
        plant.sunlight;


    temperatureText.textContent =
        plant.temperature;


    nextWater.textContent =
        calculateDate(
            plant.waterDays
        );


    nextManure.textContent =
        calculateDate(
            plant.manureDays
        );

}


// ------------------------------------------
// MANUAL PLANT SELECTION
// ------------------------------------------

plantSelect.addEventListener(
    "change",
    function() {

        const selectedPlant =
            plantSelect.value;


        if (!selectedPlant) {
            return;
        }


        displayPlant(
            selectedPlant,
            100
        );


        // Scroll to result

        document
            .querySelector(".result-area")
            .scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

    }
);


// ------------------------------------------
// CALCULATE FUTURE DATE
// ------------------------------------------

function calculateDate(days) {

    const date =
        new Date();


    date.setDate(
        date.getDate() + days
    );


    return date.toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}


// ------------------------------------------
// INITIAL RESULT
// ------------------------------------------

loading.style.display =
    "none";

result.style.display =
    "block";


// ------------------------------------------
// PAGE VISIBILITY
// ------------------------------------------

document.addEventListener(
    "visibilitychange",
    function() {

        if (
            document.hidden &&
            cameraStream
        ) {

            cameraStream
                .getTracks()
                .forEach(
                    track => track.stop()
                );

        }

    }
);