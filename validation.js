// Function to validate all fields in the order form before submission
function validateForm() {
  // Assume the form is valid at the start
  let isValid = true;

  // Clear previous error messages before checking again
  document.getElementById("nameError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("bookError").innerHTML = "";
  document.getElementById("qtyError").innerHTML = "";
  document.getElementById("paymentError").innerHTML = "";
  document.getElementById("extrasError").innerHTML = "";

  // Check if the full name field is empty
  let name = document.getElementById("customerName").value.trim();
  if (name === "") {
    document.getElementById("nameError").innerHTML = "Please enter your full name.";
    isValid = false;
  }

  // Check if the email is not empty and contains '@'
  let email = document.getElementById("email").value.trim();
  if (email === "" || !email.includes("@")) {
    document.getElementById("emailError").innerHTML = "Please enter a valid email address.";
    isValid = false;
  }

  // Check if the user selected a book from the dropdown menu
  let book = document.getElementById("book").value;
  if (book === "") {
    document.getElementById("bookError").innerHTML = "Please select a book.";
    isValid = false;
  }

  // Check if the quantity is a number between 1 and 20
  let qty = document.getElementById("quantity").value;
  if (qty === "" || qty < 1 || qty > 20) {
    document.getElementById("qtyError").innerHTML = "Quantity must be between 1 and 20.";
    isValid = false;
  }

  // Check if one payment method (radio button) is selected
  let paymentSelected = document.querySelector('input[name="payment"]:checked');
  if (!paymentSelected) {
    document.getElementById("paymentError").innerHTML = "Please select a payment method.";
    isValid = false;
  }

  // Check if at least one extra option (checkbox) is selected
  let extrasSelected = document.querySelectorAll('input[name="extras"]:checked');
  if (extrasSelected.length === 0) {
    document.getElementById("extrasError").innerHTML = "Please select at least one option.";
    isValid = false;
  }

  // Show success message if all inputs are valid
  if (isValid) {
    alert("Form validated successfully!");
  }

  // Return false to stop submission if there are any errors
  return isValid;
}