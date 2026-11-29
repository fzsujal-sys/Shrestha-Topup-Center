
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

let selectedPackage = null;
let selectedPayment = null;

const productsList = document.getElementById("productsList");
const selectedPackageText = document.getElementById("selectedPackage");
const qrPayment = document.getElementById("qrPayment");
const qrTitle = document.getElementById("qrTitle");
const qrImage = document.getElementById("qrImage");
const qrAccount = document.getElementById("qrAccount");
const message = document.getElementById("message");

// Display diamond packages
packages.forEach((item) => {
  const card = document.createElement("div");
  card.className = "product-card";

  const heading = document.createElement("h3");
  heading.textContent = item.name;

  const price = document.createElement("p");
  price.textContent = "Rs. " + item.price;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Select Package";

  button.addEventListener("click", () => {
    selectedPackage = item;

    selectedPackageText.textContent =
      item.name + " - Rs. " + item.price;

    message.textContent = "";
  });

  card.append(heading, price, button);
  productsList.appendChild(card);
});

// Select payment method
document.querySelectorAll("[data-payment]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedPayment = button.dataset.payment;

    const payment = paymentQRs[selectedPayment];
    if (!payment) return;

    qrTitle.textContent = payment.title;
    qrImage.hidden = false;
    qrAccount.textContent = "Sujal Shrestha";
    qrImage.src = payment.image;
    qrPayment.hidden = false;

    message.textContent = "";
  });
});

// Handle missing QR images
qrImage.addEventListener("error", () => {
  qrImage.hidden = true;
  qrAccount.textContent = "QR image not found. Check the filename.";
});

qrImage.addEventListener("load", () => {
  qrImage.hidden = false;
});

// Order form
document.getElementById("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const uid = document.getElementById("uid").value.trim();
  const nickname = document.getElementById("nickname").value.trim();

  if (!selectedPackage) {
    message.textContent = "Please select a diamond package.";
    return;
  }

  if (!/^\d{5,20}$/.test(uid)) {
    message.textContent = "Please enter a valid-looking Player UID.";
    return;
  }

  if (!selectedPayment) {
    message.textContent = "Please select eSewa or Khalti.";
    return;
  }

  message.textContent =
    "ORDER PREVIEW\n\n" +
    "Package: " + selectedPackage.name + "\n" +
    "Amount: Rs. " + selectedPackage.price + "\n" +
    "Player UID: " + uid + "\n" +
    "Player Name: " + (nickname || "Not provided") + "\n" +
    "Payment: " + selectedPayment + "\n\n" +
    "This is only an order preview. Payment is not verified and diamonds have not been delivered.";
});
