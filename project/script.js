// DOM Elements
const imageInput = document.getElementById('imageInput');
const uploadBtn = document.getElementById('uploadBtn');
const previewContainer = document.getElementById('previewContainer');
const imagePreview = document.getElementById('imagePreview');
const analyzeBtn = document.getElementById('analyzeBtn');
const loadingSection = document.getElementById('loading');
const resultsSection = document.getElementById('results');
const resetBtn = document.getElementById('resetBtn');

// Plant Data Mock Database (Simulating an AI Backend)
const mockPlantDatabase = [
    {
        name: "Monstera Deliciosa",
        water: "Water every 1-2 weeks, allowing soil to dry out between waterings. Expect to water more often in brighter light.",
        manure: "Apply a balanced liquid fertilizer (20-20-20) once a month during the growing season (Spring and Summer)."
    },
    {
        name: "Snake Plant (Sansevieria)",
        water: "Water every 2-3 weeks. Do not overwater, as they are highly susceptible to root rot.",
        manure: "Feed with a mild cactus fertilizer just once at the beginning of Spring. They do not need much feeding."
    },
    {
        name: "Fiddle Leaf Fig",
        water: "Water thoroughly once a week, but ensure the top 2 inches of soil are completely dry before watering again.",
        manure: "Use a high-nitrogen liquid fertilizer once a month from Spring through Early Fall."
    }
];

// 1. Link the custom button to the hidden file input
uploadBtn.addEventListener('click', () => {
    imageInput.click();
});

// 2. Handle the image selection / camera capture
imageInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    
    if (file) {
        // Create a URL for the selected image to show a preview
        const reader = new FileReader();
        reader.onload = function(e) {
            imagePreview.src = e.target.result;
            
            // Hide upload button, show preview
            uploadBtn.parentElement.classList.add('hidden');
            previewContainer.classList.remove('hidden');
        };
        reader.readAsDataURL(file);
    }
});

// 3. Handle the Analysis process
analyzeBtn.addEventListener('click', () => {
    // Hide preview, show loading spinner
    previewContainer.classList.add('hidden');
    loadingSection.classList.remove('hidden');

    // Simulate an AI API call taking 2.5 seconds
    setTimeout(() => {
        // Pick a random plant from our mock database to simulate AI identification
        const randomPlant = mockPlantDatabase[Math.floor(Math.random() * mockPlantDatabase.length)];
        
        // Populate the results
        document.getElementById('plantName').innerText = randomPlant.name;
        document.getElementById('waterSchedule').innerText = randomPlant.water;
        document.getElementById('manureSchedule').innerText = randomPlant.manure;

        // Hide loading, show results
        loadingSection.classList.add('hidden');
        resultsSection.classList.remove('hidden');
    }, 2500);
});

// 4. Reset the app to check another plant
resetBtn.addEventListener('click', () => {
    // Reset inputs and UI state
    imageInput.value = '';
    resultsSection.classList.add('hidden');
    uploadBtn.parentElement.classList.remove('hidden');
});