// Check the order form before it is submitted
function validateForm() {
  // Assume the form is valid
  let isValid = true;

  // Clear old error messages
  document.getElementById("nameError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("bookError").innerHTML = "";
  document.getElementById("qtyError").innerHTML = "";

  // Name must not be empty
  let name = document.getElementById("name").value.trim();
  if (name === "") {
    document.getElementById("nameError").innerHTML = "Please enter your full name.";
    isValid = false;
  }

  // Email must contain @
  let email = document.getElementById("email").value.trim();
  if (email === "" || !email.includes("@")) {
    document.getElementById("emailError").innerHTML = "Please enter a valid email address.";
    isValid = false;
  }

  // A book must be selected
  let book = document.getElementById("book").value;
  if (book === "") {
    document.getElementById("bookError").innerHTML = "Please select a book.";
    isValid = false;
  }

  // Quantity must be from 1 to 10
  let qty = document.getElementById("qty").value;
  if (qty === "" || qty < 1 || qty > 10) {
    document.getElementById("qtyError").innerHTML = "Quantity must be between 1 and 10.";
    isValid = false;
  }

  // Show success message
  if (isValid) {
    alert("Form validated successfully!");
  }

  // false stops the submission
  return isValid;
}
// Calculate the order total
function calculateOrderTotal() {
  let summary = document.getElementById("orderSummary");
  let book = document.getElementById("book");
  let city = document.getElementById("city").value;
  let qty = Number(document.getElementById("qty").value);

  // Required choices
  if (book.value === "" || city === "" || qty < 1 || qty > 10) {
    summary.innerHTML = "Please choose a city, a book and a quantity (1 to 10).";
    return;
  }

  // Get the price from the option text, e.g. (8.500 JD)
  let text = book.options[book.selectedIndex].text;
  let total = parseFloat(text.split("(")[1]) * qty;

  // Student discount 10%
  if (document.getElementById("student").checked) {
    total = total * 0.9;
  }

  // Add-ons
  if (document.getElementById("gift").checked) total += 1.5;
  if (document.getElementById("bookmark").checked) total += 0.75;
  if (document.getElementById("note").checked) total += 0.5;

  // Delivery fee (standard is free from 25 JD)
  if (document.getElementById("express").checked) {
    total += city === "Amman" ? 5 : 6.5;
  } else if (total < 25) {
    total += city === "Amman" ? 2 : 3.5;
  }

  summary.innerHTML = "Total: " + total.toFixed(3) + " JD";
}
// Calculate the days needed to finish a book
function readingTime() {
  let pages = document.getElementById("t1").value;
  let minutes = document.getElementById("op1").value;
  let speed = { slow: 20, avg: 30, fast: 45 }[document.getElementById("op2").value];
  document.getElementById("days").innerHTML = pages > 0
    ? "You will finish in " + Math.ceil(pages / (speed * minutes / 60)) + " days."
    : "Enter the number of pages.";
}