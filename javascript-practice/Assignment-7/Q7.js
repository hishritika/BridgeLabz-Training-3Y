const trackingBox = document.getElementById("trackingBox");
const coordsDisplay = document.getElementById("coordsDisplay");

// Track live mouse movement inside the 400x400 box
trackingBox.addEventListener("mousemove", function (event) {
    coordsDisplay.textContent = "clientX: " + event.clientX + ", clientY: " + event.clientY;
});

// Drop a red dot at the exact double-click position inside the box
trackingBox.addEventListener("dblclick", function (event) {
    const boxRect = trackingBox.getBoundingClientRect();
    const posX = event.clientX - boxRect.left;
    const posY = event.clientY - boxRect.top;

    const redDot = document.createElement("div");
    redDot.className = "red-dot";
    redDot.style.left = posX + "px";
    redDot.style.top = posY + "px";

    trackingBox.appendChild(redDot);
});