document.getElementById("form-contacto").addEventListener("submit", function(event) {
  event.preventDefault();
  alert("¡Gracias por tu mensaje! Te responderé pronto.");
  this.reset();
});