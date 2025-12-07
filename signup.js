
document.getElementById("signup-form").addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent the form from submitting the default way

    // Get the values of the form fields
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    // Validate the form inputs
    if (password !== confirmPassword) {
        alert("Passwords do not match. Please try again.");
        return;
    }

    if (username.trim() === "" || password.trim() === "") {
        alert("All fields are required.");
        return;
    }

    // Store the username in localStorage
    localStorage.setItem("username", username);

    // Simulate sign-up success and redirect to the home page
    alert("Sign-Up Successful! Welcome, " + username + ".");
    window.location.href = "index.html"; // Redirect to the home page (index.html)
});
