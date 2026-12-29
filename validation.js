
function check(id, bad, message) {
  document.getElementById(id).innerHTML = bad ? message : "";
  return !bad;
}

// Validate the form and write the report
function validateForm() {
  // Read the values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let num = document.getElementById("num").value.trim();
  let city = document.getElementById("city").value;
  let book = document.getElementById("book").value;
  let qty = document.getElementById("qty").value;
  let date = document.getElementById("date").value;
  let notes = document.getElementById("notes").value.trim();
  let contacts = document.querySelectorAll('input[name="contact"]:checked');
  let today = new Date();
  today.setHours(0, 0, 0, 0);

  // Check every field
  let ok = true;
  ok = check("nameError", name.length < 3, "Enter your full name.") && ok;
  ok = check("emailError", email.indexOf("@") === -1, "Enter a valid email.") && ok;
  ok = check("numError", num.length !== 10 || num.indexOf("07") !== 0 || isNaN(num), "Enter 10 digits starting with 07.") && ok;
  ok = check("cityError", city === "", "Select your city.") && ok;
  ok = check("bookError", book === "", "Select a book.") && ok;
  ok = check("qtyError", qty < 1 || qty > 10 || qty % 1 !== 0, "Quantity must be 1 to 10.") && ok;
  ok = check("contactError", contacts.length === 0, "Choose at least one.") && ok;
  ok = check("dateError", date !== "" && new Date(date + "T00:00:00") < today, "Date cannot be in the past.") && ok;
  ok = check("notesError", notes.length > 100, "Maximum 100 characters.") && ok;
  ok = check("termsError", !document.getElementById("terms").checked, "You must accept the terms.") && ok;

  let report = document.getElementById("report");
  report.value = ok ? "" : "Please fix the errors above.";

  // Write the report
  if (ok) {
    calculateOrderTotal();

    let ways = "";
    for (let i = 0; i < contacts.length; i++) ways += contacts[i].value + " ";
    let addons = "";
    let boxes = document.querySelectorAll('input[name="addons"]:checked');
    for (let i = 0; i < boxes.length; i++) addons += boxes[i].value + " ";

    report.value =
      "Name: " + name + "\nEmail: " + email + "\nMobile: " + num +
      "\nCity: " + city + "\nBook: " + book + "\nQuantity: " + qty +
      "\nDelivery: " + document.querySelector('input[name="delivery"]:checked').value +
      "\nPayment: " + document.getElementById("payment").value +
      "\nContact by: " + ways + "\nAdd-ons: " + (addons || "none") +
      "\nStudent: " + (document.getElementById("student").checked ? "yes" : "no") +
      "\nDate: " + (date || "any") + "\nNotes: " + (notes || "none") +
      "\n" + document.getElementById("orderSummary").innerHTML;
  }

  return false; // stay on the page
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