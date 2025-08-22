// register.js
document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let role = document.getElementById("role").value;

    if (!name || !email || !password || !role) {
        alert("Please fill all fields");
        return;
    }

    // Get existing users
    let users = JSON.parse(localStorage.getItem("maniportal")) || [];

    // Check if email already exists
    if (users.some(user => user.email === email)) {
        alert(" Email already registered. Please login.");
        return;
    }

    // Add new user with empty appliedJobs
    users.push({ name, email, password, role, appliedJobs: [] });
    localStorage.setItem("maniportal", JSON.stringify(users));

    // Save last registered email for prefill on login
    localStorage.setItem("lastRegisteredEmail", email);

    alert(" Registration successful! Please login.");
    window.location.href = "login.html"; // Redirect to login page
});
