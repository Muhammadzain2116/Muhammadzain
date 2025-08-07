// Show a welcome popup when page loads
window.addEventListener("load", function() {
   alert("👋 Welcome to My Portfolio!");
});

// Toggle dark/light mode
document.getElementById("toggle-mode").addEventListener("click", function() {
   document.body.classList.toggle("light-mode");
   
   // Change button icon
   const btn = document.getElementById("toggle-mode");
   if (document.body.classList.contains("light-mode")) {
      btn.textContent = "🌑 Toggle Dark Mode";
   } else {
      btn.textContent = "🌙 Toggle Light Mode";
   }
});