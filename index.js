// Cart Count Logic
let cartCount = 0;
const cartBtnDesktop = document.getElementById('cartCount');
const cartBtnMobile = document.getElementById('cartCountMobile');
const addButtons = document.querySelectorAll('.add-cart-btn');

addButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    if (cartBtnDesktop) cartBtnDesktop.textContent = cartCount;
    if (cartBtnMobile) cartBtnMobile.textContent = cartCount;
    alert("Item Added to Cart ✔");
  });
});

// Newsletter Form Validation
const subscribeForm = document.getElementById('subscribeForm');
const emailInput = document.getElementById('email');
const msg = document.getElementById('msg');

subscribeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const emailVal = emailInput.value.trim();

  if (!validateEmail(emailVal)) {
    msg.textContent = "❌ Please enter a valid email";
    msg.style.color = "red";
  } else {
    msg.textContent = "🎉 Subscription Successful!";
    msg.style.color = "green";
    subscribeForm.reset();
  }

  setTimeout(() => msg.textContent = '', 3000);
});

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
