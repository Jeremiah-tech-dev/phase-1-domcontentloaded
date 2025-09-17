document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM fully loaded and parsed");
    // Your code to run after the DOM is fully loaded
    const element = document.getElementById("text");
    element.textContent = "This is really cool!";
});