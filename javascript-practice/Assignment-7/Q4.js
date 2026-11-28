const pageBody = document.body;
const lightBtn = document.getElementById("lightBtn");
const darkBtn = document.getElementById("darkBtn");
const blueBtn = document.getElementById("blueBtn");
const currentThemeText = document.getElementById("currentThemeText");

// Function to apply theme class and custom data-theme attribute using setAttribute()
function changeTheme(themeName) {
    pageBody.setAttribute("class", themeName + "-theme");
    pageBody.setAttribute("data-theme", themeName);
    currentThemeText.textContent = "Current Theme: " + themeName;
}

// Event listeners for each theme button
lightBtn.addEventListener("click", function () {
    changeTheme("light");
});

darkBtn.addEventListener("click", function () {
    changeTheme("dark");
});

blueBtn.addEventListener("click", function () {
    changeTheme("blue");
});