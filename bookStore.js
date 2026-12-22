// External JS file 

function calculateBookTotal(priceText, qtyText) {
  var price = parseFloat(priceText);
  var qty = parseInt(qtyText, 10);

  if (isNaN(price) || isNaN(qty) || price <= 0 || qty <= 0) {
    return "Please enter valid price and quantity.";
  }

  var subtotal = price * qty;
  return "Subtotal: $" + subtotal.toFixed(2);
}

function updateOrderSummary() {
  var priceInput = document.getElementById("bookPrice");
  var qtyInput = document.getElementById("bookQty");
  var summaryEl = document.getElementById("orderSummary");

  if (!priceInput || !qtyInput || !summaryEl) {
    return;
  }

  summaryEl.innerHTML = calculateBookTotal(priceInput.value, qtyInput.value);
}

function confirmClearCart() {
  var cartItems = ["Clean Code", "Eloquent JavaScript"]; // Example array

  if (cartItems.length === 0) {
    alert("Cart is already empty.");
    return;
  }

  var ok = confirm("Remove items: " + cartItems.join(", ") + "?");
  if (ok) {
    var cartEl = document.getElementById("cartStatus");
    if (cartEl) {
      cartEl.innerHTML = "Cart cleared.";
    }
  }
}