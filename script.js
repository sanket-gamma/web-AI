
const foodImage = document.getElementById("foodImage");
const preview = document.getElementById("preview");
const analyzeBtn = document.getElementById("analyzeBtn");
const result = document.getElementById("result");

let selectedFile = null;

// Image upload and preview
foodImage.addEventListener("change", function () {
    selectedFile = this.files[0];

    if (!selectedFile) {
        preview.style.display = "none";
        result.textContent = "";
        return;
    }

    if (!selectedFile.type.startsWith("image/")) {
        result.textContent = "Please select a valid image.";
        selectedFile = null;
        return;
    }

    const imageURL = URL.createObjectURL(selectedFile);

    preview.src = imageURL;
    preview.style.display = "block";

    result.textContent = "Image uploaded successfully!";
});

// Analyze button
analyzeBtn.addEventListener("click", function () {
    if (!selectedFile) {
        result.textContent = "Please upload a food image first.";
        return;
    }

    result.textContent =
        "Image preview is ready. AI analysis will be connected in the next development stage.";
});
