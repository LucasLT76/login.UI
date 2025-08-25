document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  const success = document.querySelector(".success");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email && password) {
      success.classList.add("show");   // show popup
      form.reset();

      setTimeout(() => {
        success.classList.remove("show"); // hide after 3s
      }, 3000);
    } else {
      alert("Please enter email and password!");
    }
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const emailInput = document.getElementById("email");
  const emailIcon = document.querySelector(".email-icon");

  const passwordInput = document.getElementById("password");
  const lockIcon = document.querySelector(".lock-icon");
  const toggleEye = document.querySelector(".toggle-eye");

  // Hide email icon when typing
//   emailInput.addEventListener("input", () => {
//     emailIcon.style.opacity = emailInput.value ? "0" : "1";
//   });

  // Hide lock icon when typing
  passwordInput.addEventListener("input", () => {
    lockIcon.style.opacity = passwordInput.value ? "0" : "1";
  });

  // Toggle password visibility
  toggleEye.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";

    // Swap SVG path (eye open/closed)
    toggleEye.innerHTML = isPassword
      ? `<path fill="currentColor" d="M12 4.5C7 4.5 2.73 7.61 1 
         12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 
         11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 
         12c-2.48 0-4.5-2.02-4.5-4.5S9.52 
         7.5 12 7.5 16.5 9.52 16.5 12 14.48 
         16.5 12 16.5z"/>`
      : `<path fill="currentColor" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"/>`;
  });
});

