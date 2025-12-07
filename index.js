window.onload = function() {
    // Retrieve the username from localStorage
    const username = localStorage.getItem("username");

    // Display the username in the user-info section
    if (username) {
        document.getElementById("user-id").innerText = "Welcome, " + username;
    } else {
        document.getElementById("user-id").innerText = "Welcome, Guest";
    }
};

function startQuiz() {
    alert("Quiz Started!");
}
