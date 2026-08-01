const imageInput = document.getElementById("imageInput");
const previewImage = document.getElementById("previewImage");
const resizeBtn = document.getElementById("resizeBtn");
const downloadBtn = document.getElementById("downloadBtn");

let originalImage = new Image();

imageInput.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {
        originalImage.src = e.target.result;
        previewImage.src = e.target.result;
    };

    reader.readAsDataURL(file);
});

resizeBtn.addEventListener("click", function () {

    const width = parseInt(document.getElementById("width").value);
    const height = parseInt(document.getElementById("height").value);

    if (!width || !height) {
        alert("Please enter Width and Height");
        return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");

    ctx.drawImage(originalImage, 0, 0, width, height);

    const resizedImage = canvas.toDataURL("image/png");

    previewImage.src = resizedImage;
    downloadBtn.href = resizedImage;

    alert("Image Resized Successfully!");
});