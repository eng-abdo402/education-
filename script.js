document.getElementById("studentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let age = document.getElementById("age").value;
  let alertBox = document.getElementById("alertBox");

  // Reset classes
  alertBox.className = "";

  if (name === "" || email === "" || age === "") {
    alertBox.textContent = "❌ Please fill all fields";
    alertBox.classList.add("error");
    return;
  }

  if (age < 16) {
    alertBox.textContent = "❌ Age must be 16 or above";
    alertBox.classList.add("error");
    return;
  }

  alertBox.textContent = "✅ Student registered successfully";
  alertBox.classList.add("success");

  this.reset();
});
