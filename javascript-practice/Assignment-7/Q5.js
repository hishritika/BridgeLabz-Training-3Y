const galleryImages = document.querySelectorAll("#galleryGrid img");
const modalOverlay = document.getElementById("modalOverlay");
const modalContent = document.getElementById("modalContent");
const modalImage = document.getElementById("modalImage");
const modalCaption = document.getElementById("modalCaption");

// Open modal with larger image when any grid image is clicked
for (let i = 0; i < galleryImages.length; i++) {
    galleryImages[i].addEventListener("click", function () {
        modalImage.src = this.src;
        modalImage.alt = this.alt;
        modalCaption.textContent = this.alt;
        modalOverlay.style.display = "flex";
    });
}

// Prevent modal from closing when clicking inside the modal box
modalContent.addEventListener("click", function (event) {
    event.stopPropagation();
});

// Close modal when clicking outside the modal box (on the dark overlay)
modalOverlay.addEventListener("click", function () {
    modalOverlay.style.display = "none";
});