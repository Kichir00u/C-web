        // Function to toggle dark mode
        function toggleMode() {
            const body = document.body;
            body.classList.toggle("dark-mode");
            body.classList.toggle("light-mode");

            // Store the user's preference in localStorage
            const isDarkMode = body.classList.contains("dark-mode");
            localStorage.setItem("dark-mode", isDarkMode);
        }

        // Check user's preference in localStorage on page load
        document.addEventListener("DOMContentLoaded", function () {
            const isDarkMode = localStorage.getItem("dark-mode") === "true";

            // Set the initial mode based on user's preference
            const body = document.body;
            body.classList.toggle("dark-mode", isDarkMode);
            body.classList.toggle("light-mode", !isDarkMode);
        });