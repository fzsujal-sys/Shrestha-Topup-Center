
const packages = [
  { name: "115 Diamonds", price: 100 },
  { name: "240 Diamonds", price: 210 },
  { name: "480 Diamonds", price: 390 },
  { name: "610 Diamonds", price: 500 },
  { name: "850 Diamonds", price: 700 },
  { name: "1090 Diamonds", price: 900 },
  { name: "1240 Diamonds", price: 995 },
  { name: "1850 Diamonds", price: 1480 },
  { name: "2530 Diamonds", price: 1900 },
  { name: "5060 Diamonds", price: 4200 },
  { name: "10120 Diamonds", price: 8200 },
  { name: "20240 Diamonds", price: 18550 },
  { name: "Monthly Membership", price: 1080 },
  { name: "Weekly Membership", price: 220 },
  { name: "Weekly Lite", price: 70 }
];

let selectedPackage = null;
let selectedPayment = null;

const productsList = document.getElementById("productsList");
const selectedPackageDisplay = document.getElementById("selectedPackage");
const orderForm = document.getElementById("orderForm");
const message = document.getElementById("message");

// PAYMENT QR DETAILSeSewa: {
   const paymentQRs = {
  eSewa: {
    image: "WhatsApp Image 2026-11-27 at 17.22.08.jpeg",
    title: "Pay with eSewa"
  },
  Khalti: {
    image: "WhatsApp Image 2026-11-27 at 17.22.09.jpeg",
    title: "Pay with Khalti"
  }
};

// DISPLAY PRODUCTS
packages.forEach((item) => {
  const card = document.createElement("div");
  card.className = "product-card";

  const heading = document.createElement("h3");
  heading.textContent = item.name;

  const price = document.createElement("p");
  price.textContent = "Rs. " + item.price;

  const button = document.createElement("button");
  button.textContent = "SELECT PACKAGE";

  button.addEventListener("click", () => {
    selectedPackage = item;

    selectedPackageDisplay.textContent =
      item.name + " - Rs. " + item.price;

    document.querySelectorAll(".product-card button")
      .forEach(btn => btn.textContent = "SELECT PACKAGE");

    button.textContent = "SELECTED ✓";

    message.textContent = "";

    document.getElementById("order").scrollIntoView({
      behavior: "smooth"
    });
  });

  card.append(heading, price, button);
  productsList.appendChild(card);
});

// PAYMENT SELECTION AND QR DISPLAY
document.querySelectorAll(".payment-btn").forEach(button => {
  button.addEventListener("click", () => {

    selectedPayment = button.dataset.payment;

    document.querySelectorAll(".payment-btn")
      .forEach(btn => btn.classList.remove("selected"));

    button.classList.add("selected");

    const qr = paymentQRs[selectedPayment];

    document.getElementById("qrTitle").textContent = qr.title;
    document.getElementById("qrImage").src = qr.image;
    document.getElementById("qrAccount").textContent = "Sujal Shrestha";

    document.getElementById("qrPayment").hidden = false;

    message.textContent =
      selectedPayment + " QR selected.";

  });
});

// ORDER FORM
orderForm.addEventListener("submit", (event) => {

  event.preventDefault();

  const uid = document.getElementById("uid").value.trim();
  const nickname = document.getElementById("nickname").value.trim();

  if (!/^\d{5,20}$/.test(uid)) {
    message.textContent = "Please enter a valid Player UID.";
    return;
  }

  if (!selectedPackage) {
    message.textContent = "Please select a package.";
    return;
  }

  if (!selectedPayment) {
    message.textContent = "Please select a payment method.";
    return;
  }

  message.textContent =
    "ORDER PREVIEW | " +
    selectedPackage.name +
    " | UID: " + uid +
    " | Player: " + (nickname || "Not provided") +
