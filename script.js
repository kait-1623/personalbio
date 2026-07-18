const themebutton = document.getElementById("themebutton");

themebutton.addEventListener("click", function() {
  document.body.classList.toggle("inverse-mode");

if (document.body.classList.contains("inverse-mode")) {
  themebutton.textContent = "Normal Mode";
} else {
  themebutton.textContent = "Inverse Mode";
}});