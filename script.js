const imageUpload = document.getElementById("imageUpload");
const preview = document.getElementById("preview");

imageUpload.addEventListener("change", function () {
    const file = this.files[0];

    if (file) {
        const reader = new FileReader();

        reader.addEventListener("load", function () {
            preview.src = this.result;
            preview.style.display = "block";
        });

        reader.readAsDataURL(file);
    }
});
const generateBtn = document.getElementById("generateBtn");

generateBtn.addEventListener("click", function () {

    document.getElementById("promptResult").innerHTML =
        document.getElementById("promptResult").innerHTML =
    "<h3>Prompt</h3><p>A cinematic portrait of a person standing in dramatic lighting, ultra realistic, highly detailed.</p>";
    document.getElementById("styleResult").innerHTML =
`
<div class="result-card">
<h3>Style</h3>
<p>Cinematic, Hyper Realistic</p>
</div>
`;
    document.getElementById("lightingResult").innerHTML =
`
<div class="result-card">
<h3>Lighting</h3>
<p>Soft Rim Light, Golden Hour</p>
</div>
`;
    document.getElementById("cameraResult").innerHTML =
`
<div class="result-card">
<h3>Camera</h3>
<p>85mm Lens, f/1.8, Shallow Depth of Field</p>
</div>
`;
    document.getElementById("negativeResult").innerHTML =
`
<div class="result-card">
<h3>Negative Prompt</h3>
<p>blurry, low quality, distorted face, extra fingers</p>
</div>
`;
});