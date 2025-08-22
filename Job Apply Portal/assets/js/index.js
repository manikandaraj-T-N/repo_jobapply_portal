
//   displaying the username in header
 let profile_currentUser = JSON.parse(localStorage.getItem("maniportal_loggedinUser"));
    let profile=document.getElementById("profile-loggedin-user");
    profile.innerHTML=`<p class="username">Welcome, ${profile_currentUser.name}</p>`;


document.getElementById("darkModeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  let btn = document.getElementById("darkModeToggle");
  btn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});



// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("maniportal_loggedinUser");
  window.location.href = "../login.html";
});

