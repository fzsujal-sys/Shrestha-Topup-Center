
// SHRESTHA TOPUP CENTER ADMIN
// Authentication will be connected to Supabase next.

const loginForm = document.getElementById("adminLogin");
const loginMessage = document.getElementById("loginMessage");

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    loginMessage.textContent =
      "Login is not connected yet. Please wait for secure authentication setup.";
  });
}
