
function buyProduct(productName) {
  alert("Thank you for your interest in " + productName + "!");
}

document.getElementById("contactForm")
.addEventListener("submit", function(event) {
  event.preventDefault();

  alert("Thank you! Your message has been submitted.");

  this.reset();
});
