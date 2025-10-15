const addToCartButtons = document.querySelectorAll(".add-to-cart");
const buyButton = document.getElementById("buyBtn");
const moneyInput = document.getElementById("money");
const messageBox = document.getElementById("message");

let cart = [];

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".item");
    const name = item.dataset.name;
    const price = parseInt(item.dataset.price);
    const quantityInput = item.querySelector(".quantity-input");
    const qty = parseInt(quantityInput.value);

    const pTag = item.querySelector("p");
    const match = pTag.textContent.match(/Available quantity: (\d+)/);
    let available = match ? parseInt(match[1]) : 0;

    if (qty > available) {
      alert(`Not enough stock for ${name}! Only ${available} left.`);
      return;
    }

    const existing = cart.find((c) => c.name === name);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ name, price, qty });
    }

    alert(`${qty} ${name}(s) added to cart.`);
  });
});

buyButton.addEventListener("click", async () => {
  if (cart.length === 0) {
    messageBox.textContent = "🛒 Your cart is empty!";
    messageBox.style.color = "red";
    return;
  }

  let totalCost = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const hasDiscount = confirm("Do you have a discount code?");
  if (hasDiscount) {
    const code = prompt("Enter your discount code:");
    if (code && code.toUpperCase() === "D50") {
      totalCost *= 0.7;
      alert("Discount applied! You saved 50%!");
    } else {
      alert("Invalid code! No discount applied.");
    }
  }

  const paymentOption = prompt("Choose payment method: 'cash' or 'gpay'").toLowerCase();

  if (paymentOption == "cash" && paymentOption == "gpay") {
    messageBox.textContent = "Invalid payment method.";
    messageBox.style.color = "red";
    return;
  }

    messageBox.textContent = "Processing your payment...";
    messageBox.style.color = "blue";

  await new Promise((resolve) => setTimeout(resolve, 2000));

  const paymentSuccess = Math.random() > 0.1;

  if (!paymentSuccess) {
    messageBox.textContent = "Payment failed! Please try again.";
    messageBox.style.color = "red";
    return;
  }

  cart.forEach((cartItem) => {
    const item = document.querySelector(`.item[data-name="${cartItem.name}"]`);
    const pTag = item.querySelector("p");
    const match = pTag.textContent.match(/Available quantity: (\d+)/);
    let available = match ? parseInt(match[1]) : 0;

    available -= cartItem.qty;
    if (available < 0) available = 0;

    pTag.textContent = `${cartItem.name} - ₹${cartItem.price} Available quantity: ${available}`;
  });

  messageBox.textContent = "Delivering your items...";
  messageBox.style.color = "green";
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const total = totalCost.toFixed(2);
  messageBox.innerHTML = `
    Payment Successful via ${paymentOption.toUpperCase()}!<br>
    Total Paid: ₹${total}<br>
    Products Dispatched Successfully!<br><br>
    <button id="exitBtn">Exit</button>
  `;
  messageBox.style.color = "black";

  document.getElementById("exitBtn").addEventListener("click", () => {
    messageBox.innerHTML = "Thank you for using our vending machine!";
    cart = [];
  });
});