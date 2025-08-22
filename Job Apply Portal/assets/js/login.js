// login.js

// Prefill email if user just registered
window.addEventListener("DOMContentLoaded", function() {
    let savedEmail = localStorage.getItem("lastRegisteredEmail");
    if (savedEmail) {
        document.getElementById("email").value = savedEmail;
        localStorage.removeItem("lastRegisteredEmail"); // clear after use
    }
});

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let role = document.getElementById("role").value;


    // Your data
// const preaddusers = [
//   {
//     "name": "manikandan",
//     "email": "manikandarajnataraj@gmail.com",
//     "password": "1234",
//     "role": "user",
//     "appliedJobs": []
//   },
//   {
//     "name": "praveena",
//     "email": "praveenavts@gmail.com",
//     "password": "1234",
//     "role": "admin",
//     "appliedJobs": []
//   },
//   {
//     "name": "Anubala",
//     "email": "anuvts@gmail.com",
//     "password": "1234",
//     "role": "user",
//     "appliedJobs": []
//   },
//   {
//     "name": "Anubala",
//     "email": "Anubalavts@gmail.com",
//     "password": "1234",
//     "role": "user",
//     "appliedJobs": []
//   },
//   {
//     "name": "Rajesh",
//     "email": "rajesh@gmail.com",
//     "password": "1234",
//     "role": "user",
//     "appliedJobs": []
//   },
//   {
//     "name": "Kavitha",
//     "email": "kavitha.hr@gmail.com",
//     "password": "1234",
//     "role": "admin",
//     "appliedJobs": []
//   },
//   {
//     "name": "Suresh",
//     "email": "suresh@gmail.com",
//     "password": "1234",
//     "role": "user",
//     "appliedJobs": []
//   },
//   {
//     "name": "Divya",
//     "email": "divya.manager@gmail.com",
//     "password": "1234",
//     "role": "admin",
//     "appliedJobs": []
//   }
// ];

// // Save to localStorage
// localStorage.setItem("maniportal", JSON.stringify(preaddusers));

// To check if it's saved properly:
console.log(JSON.parse(localStorage.getItem("maniportal")));

// ======================= actual js =======================

    let users = JSON.parse(localStorage.getItem("maniportal")) || [];

    // Find user with email + password + role
    let user = users.find(u => u.email === email && u.password === password && u.role.toLowerCase() === role.toLowerCase());

    if (!user) {
        alert("❌Invalid credentials or role mismatch.");
        return;
    }

    // Store logged in user
    localStorage.setItem("maniportal_loggedinUser", JSON.stringify(user));

    alert(`Welcome back, ${user.name}!`);

    // Redirect based on role
    if (role.toLowerCase() === "admin") {
        window.location.href = "admin/admindashboard.html";
    } else {
        window.location.href = "user/home.html";
    }
});
