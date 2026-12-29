const result = document.getElementById("result");
function show(message, className) {
  result.textContent = message;
  result.className = className;
}
document.getElementById("accept").addEventListener("click", () => show("Accepted", "accepted"));
document.getElementById("deny").addEventListener("click", () => show("Oops", "denied"));