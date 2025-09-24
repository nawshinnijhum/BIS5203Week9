// Initialize when page loads
window.onload = function() {
    checkTime();
};

// Check current time and set appropriate image
function checkTime() {
    const currentHour = new Date().getHours();
    const timeImage = document.getElementById('timeImage');
    
    if (currentHour <= 17) {
        timeImage.src = 'assets/sun.webp';
    } else {
        timeImage.src = 'assets/moon.jpg';
    }
}

// Show image function
function showImage() {
    document.getElementById('timeImage').style.display = 'block';
}

// Hide image function
function hideImage() {
    document.getElementById('timeImage').style.display = 'none';
}

// Font size control variables
let currentFontSize = 32; // Starting font size in pixels
const fontSizeStep = 2; // Amount to increase/decrease by

// Increase font size function
function increaseFontSize() {
    currentFontSize += fontSizeStep;
    document.getElementById('pageTitle').style.fontSize = currentFontSize + 'px';
}

// Decrease font size function
function decreaseFontSize() {
    if (currentFontSize > fontSizeStep) { // Prevent font from becoming too small
        currentFontSize -= fontSizeStep;
        document.getElementById('pageTitle').style.fontSize = currentFontSize + 'px';
    }
}