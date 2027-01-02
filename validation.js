// Calculate the order total
function getTotal() {
  var book = document.getElementById("book");
  var city = document.getElementById("city").value;
  var qty = parseInt(document.getElementById("qty").value);

  // The book price is written in brackets, e.g. (8.500 JD)
  var text = book.options[book.selectedIndex].text;
  var total = parseFloat(text.split("(")[1]) * qty;

  // 10% student discount
  if (document.getElementById("student").checked) {
    total = total * 0.9;
  }

  // Add-ons
  if (document.getElementById("gift").checked) {
    total = total + 1.5;
  }
  if (document.getElementById("bookmark").checked) {
    total = total + 0.75;
  }
  if (document.getElementById("note").checked) {
    total = total + 0.5;
  }

  // Delivery (standard is free from 25 JD)
  if (document.getElementById("express").checked) {
    if (city == "Amman") {
      total = total + 5;
    } else {
      total = total + 6.5;
    }
  } else if (total < 25) {
    if (city == "Amman") {
      total = total + 2;
    } else {
      total = total + 3.5;
    }
  }

  return total;
}

// Validate the form before sending
function validateForm() {
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var num = document.getElementById("num").value.trim();
  var city = document.getElementById("city").value;
  var book = document.getElementById("book").value;
  var qty = document.getElementById("qty").value;
  var date = document.getElementById("date").value;
  var notes = document.getElementById("notes").value;

  var today = new Date();
  today.setHours(0, 0, 0, 0);

  if (name.length < 3) {
    alert("Enter your full name.");
  } else if (email.indexOf("@") == -1) {
    alert("Enter a valid email.");
  } else if (num.length != 10 || num.substring(0, 2) != "07" || isNaN(num)) {
    alert("Enter a number that has 10 digits starting with 07.");
  } else if (city == "") {
    alert("Select your city.");
  } else if (book == "") {
    alert("Select a book.");
  } else if (qty < 1 || qty > 10 || qty != parseInt(qty)) {
    alert("Quantity must be 1 to 10.");
  } else if (!document.getElementById("sms").checked &&
    !document.getElementById("whatsapp").checked &&
    !document.getElementById("viaemail").checked) {
    alert("Choose how we should contact you.");
  } else if (date != "" && new Date(date) < today) {
    alert("Date cannot be in the past.");
  } else if (notes.length > 100) {
    alert("Notes: maximum 100 characters.");
  } else if (!document.getElementById("terms").checked) {
    alert("You must accept the terms.");
  } else {
    document.getElementById("result").innerHTML =
      "Thank you " + name + "!<br>Book: " + book +
      "<br>Quantity: " + qty +
      "<br>City: " + city +
      "<br>Total: " + getTotal().toFixed(3) + " JD";
  }

  return false; // Stay on the page (no reload)
}

// How many days you need to finish the book (tools.html)
function readingTime() {
  var pages = document.getElementById("t1").value;
  var minutes = document.getElementById("op1").value;
  var pace = document.getElementById("op2").value;
  var speed = 30; // pages per hour

  if (pace == "slow") {
    speed = 20;
  } else if (pace == "fast") {
    speed = 45;
  }

  if (pages > 0) {
    var days = Math.ceil(pages / (speed * minutes / 60));
    document.getElementById("days").innerHTML = "You will finish in " + days + " days.";
  } else {
    document.getElementById("days").innerHTML = "Enter the number of pages.";
  }

  return false;
}
// Choose a book from the two answers(tools)
function findBook() {
  var quick = document.getElementById("rd1").checked;
  var medium = document.getElementById("rd2").checked;
  var hour = document.getElementById("rd3").checked;
  var books;

  if (document.getElementById("r1").checked) {
    books = ["Men in the Sun", "Season of Migration to the North", "The Yacoubian Building"];
  } else if (document.getElementById("r2").checked) {
    books = ["Deep Work", "Clean Code", "Eloquent JavaScript"];
  } else if (document.getElementById("r3").checked) {
    books = ["Atomic Habits", "Atomic Habits", "Educated"];
  } else if (document.getElementById("r4").checked) {
    books = ["The Little Prince", "Charlotte's Web", "Harry Potter"];
  }

  if (books == undefined || (!quick && !medium && !hour)) {
    alert("Please answer both questions.");
  } else if (quick) {
    document.getElementById("match").innerHTML = "Your book: " + books[0];
  } else if (medium) {
    document.getElementById("match").innerHTML = "Your book: " + books[1];
  } else {
    document.getElementById("match").innerHTML = "Your book: " + books[2];
  }

  return false;
}

// Clear button (order page): empty all the messages
function clearMessages() {
  let spans = document.querySelectorAll("span");
  for (let i = 0; i < spans.length; i++) {
    spans[i].innerHTML = "";
  }
  document.getElementById("orderSummary").innerHTML = "";
}

// Contact page: check the 4 fields
function sendMessage() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let subject = document.getElementById("subject").value;
  let message = document.getElementById("message").value;

  // each one is true if the field is OK
  let a = check("nameError", name.length < 3, "Enter your name.");
  let b = check("emailError", !email.includes("@"), "Enter a valid email.");
  let c = check("subjectError", subject == "", "Choose a topic.");
  let d = check("messageError", message.length < 10, "Write at least 10 characters.");

  if (a && b && c && d) {
    document.getElementById("contactResult").innerHTML = "Thank you " + name + "!";
  } else {
    document.getElementById("contactResult").innerHTML = "";
  }
}

// Calculates the price of my order and shows it
function calculateOrderTotal() {
    if (document.getElementById("book").value == "" || document.getElementById("city").value == "") {
        document.getElementById("orderSummary").innerHTML = "Choose a city and a book first.";
    } else {
        document.getElementById("orderSummery").innerHTML = "Total: " + getTotal() + " JD";
    }
}

function writeReport() {
    let contact = "";
    if (document.getElementById("sms").checked) { contact += "sms "; }
    if (document.getElementById("whatsapp").checked) { contact += "whatsapp "; }
    if (document.getElementById("viaemail").checked) { contact += "email "; }

    let addons = "";
    if (document.getElementById("gift").checked) { addons += "gift "; }
    if (document.getElementById("bookmark").checked) { addons += "bookmark "; }
    if (document.getElementById("note").checked) { addons += "note "; }

    let delivery = "standard";
    if (document.getElementById("express").checked) { delivery = "express"; }

    let student = "no";
    if (document.getElementById("student").checked) { student = "yes"; }

    document.getElementById("report").value = `Name: ${document.getElementById("name").value}
    Email: ${document.getElementById("email").value}
    Mobile: ${document.getElementById("num").value}
    City: ${document.getElementById("city").value}
    Book: ${document.getElementById("book").value}
    Quantity: ${document.getElementById("qty").value}
    Delivery: ${delivery}
    Payment: ${document.getElementById("payment").value}
    Contact by: ${contact}
    Add-ons: ${addons}
    Student: ${student}
    Date: ${document.getElementById("date").value}
    Notes: ${document.getElementById("notes").value}
    Total: ${getTotal()} JD`;

//     let lines = [
//     "Name: " + get("name"),
//     "Email: " + get("email"),
//     "Mobile: " + get("num"),
//     "City: " + get("city"),
//     "Book: " + get("book"),
//     "Quantity: " + get("qty"),
//     "Delivery: " + delivery,
//     "Payment: " + get("payment"),
//     "Contact by: " + contact,
//     "Add-ons: " + addons,
//     "Student: " + student,
//     "Date: " + get("date"),
//     "Notes: " + get("notes"),
//     "Total: " + getTotal() + " JD"
//     ];

//     document.getElementById("report").value = lines.join("\n");
    }