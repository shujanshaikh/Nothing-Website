// Enhanced JavaScript for improved user experience

// DOM Elements
const wrapper = document.querySelector(".sliderWrapper");
const menuItems = document.querySelectorAll(".menuItem");
const productButton = document.querySelector(".productButton");
const payment = document.querySelector(".payment");
const close = document.querySelector(".close");
const buyButtons = document.querySelectorAll(".buyButton");

// Product Data
const products = [
  {
    id: 1,
    title: "CMF Phone (1)",
    price: 249,
    description: "The CMF Phone (1) is powered by a MediaTek Dimensity 7300 chipset and a 6.67-inch FHD, 120Hz AMOLED display. There's a 50MP Sony camera on the back, accompanied by a second depth sensor for portraits, and a 16MP front-facing camera.",
    colors: [
      { code: "black", img: "./img/air.png" },
      { code: "white", img: "./img/air2.png" }
    ],
    category: "CMF by Nothing"
  },
  {
    id: 2,
    title: "Phone (2)",
    price: 399,
    description: "The Nothing Phone (2) features a 6.7-inch 120Hz LTPO display, Snapdragon 8+ Gen 1 processor, and a unique Glyph Interface.",
    colors: [
      { code: "black", img: "./img/jordan.png" },
      { code: "white", img: "./img/jordan2.png" }
    ],
    category: "Phone"
  },
  {
    id: 3,
    title: "Ear (2)",
    price: 129,
    description: "Nothing Ear (2) delivers exceptional sound quality with adaptive noise cancellation and a sleek, transparent design.",
    colors: [
      { code: "transparent", img: "./img/blazer.png" },
      { code: "black", img: "./img/blazer2.png" }
    ],
    category: "Earbuds"
  },
  {
    id: 4,
    title: "45W Power Bank",
    price: 79,
    description: "Compact 45W GaN power bank with fast charging capabilities and multiple output ports.",
    colors: [
      { code: "black", img: "./img/crater.png" },
      { code: "white", img: "./img/crater2.png" }
    ],
    category: "Power"
  },
  {
    id: 5,
    title: "USB-C Cable",
    price: 29,
    description: "Premium USB-C to USB-C cable with 100W fast charging support and durable braided construction.",
    colors: [
      { code: "black", img: "./img/hippie.png" },
      { code: "gray", img: "./img/hippie2.png" }
    ],
    category: "Cable"
  }
];

// State Management
let currentProductIndex = 0;
let currentColorIndex = 0;

// Initialize
function init() {
  updateProductDisplay(currentProductIndex);
  setupEventListeners();
  setupSliderAutoplay();
}

// Update Product Display
function updateProductDisplay(index) {
  currentProductIndex = index;
  const product = products[index];
  
  // Update product details
  const currentProductImg = document.querySelector(".productImg");
  const currentProductTitle = document.querySelector(".productTitle");
  const currentProductPrice = document.querySelector(".productPrice");
  const currentProductDesc = document.querySelector(".productDesc");
  
  currentProductTitle.textContent = product.title;
  currentProductPrice.textContent = "$" + product.price;
  currentProductDesc.textContent = product.description;
  currentProductImg.src = product.colors[currentColorIndex].img;
  
  // Update slider items
  const sliderItems = document.querySelectorAll(".sliderItem");
  sliderItems.forEach((item, i) => {
    if (i === index) {
      item.style.opacity = "1";
      item.style.transform = "translateX(0)";
    } else {
      item.style.opacity = "0.5";
      item.style.transform = "translateX(0)";
    }
  });
  
  // Update menu items
  menuItems.forEach((item, i) => {
    if (i === index) {
      item.style.fontWeight = "700";
      item.style.color = "#369e62";
      item.style.transform = "translateY(-2px)";
    } else {
      item.style.fontWeight = "500";
      item.style.color = "white";
      item.style.transform = "translateY(0)";
    }
  });
}

// Setup Event Listeners
function setupEventListeners() {
  // Menu item clicks
  menuItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      wrapper.style.transform = `translateX(${-100 * index}vw)`;
      updateProductDisplay(index);
    });
  });
  
  // Buy buttons
  buyButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      wrapper.style.transform = `translateX(0)`;
      updateProductDisplay(0);
      openPayment();
    });
  });
  
  // Product button
  if (productButton) {
    productButton.addEventListener("click", openPayment);
  }
  
  // Close button
  if (close) {
    close.addEventListener("click", closePayment);
  }
  
  // Escape key to close payment
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closePayment();
    }
  });
  
  // Click outside payment to close
  payment.addEventListener("click", (e) => {
    if (e.target === payment) {
      closePayment();
    }
  });
  
  // Form validation
  setupFormValidation();
  
  // Color selection
  setupColorSelection();
}

// Setup Slider Autoplay
function setupSliderAutoplay() {
  let currentIndex = 0;
  const totalItems = products.length;
  
  setInterval(() => {
    currentIndex = (currentIndex + 1) % totalItems;
    wrapper.style.transform = `translateX(${-100 * currentIndex}vw)`;
    updateProductDisplay(currentIndex);
  }, 8000);
}

// Setup Form Validation
function setupFormValidation() {
  const paymentForm = document.querySelector(".payment");
  const payInputs = paymentForm.querySelectorAll(".payInput");
  const payButton = paymentForm.querySelector(".payButton");
  
  payInputs.forEach(input => {
    input.addEventListener("input", () => {
      validateForm();
    });
  });
  
  function validateForm() {
    const name = document.querySelector("input[placeholder='John Doe']").value.trim();
    const phone = document.querySelector("input[placeholder='+1 234 567 8900']").value.trim();
    const address = document.querySelector("input[placeholder='123 Main Street, City, Country']").value.trim();
    const card = document.querySelector("input[placeholder='Card Number']").value.trim();
    const month = document.querySelector("input[placeholder='MM']").value.trim();
    const year = document.querySelector("input[placeholder='YYYY']").value.trim();
    const cvv = document.querySelector("input[placeholder='CVV']").value.trim();
    
    const isFormValid = name && phone && address && card && month && year && cvv;
    
    if (isFormValid) {
      payButton.style.background = "linear-gradient(135deg, #2d8a54, #247a48)";
      payButton.disabled = false;
    } else {
      payButton.style.background = "#ccc";
      payButton.disabled = true;
    }
  }
}

// Setup Color Selection
function setupColorSelection() {
  const colors = document.querySelectorAll(".color");
  colors.forEach((color, index) => {
    color.addEventListener("click", () => {
      selectColor(color);
    });
  });
}

// Color Selection Function
function selectColor(element) {
  const colors = document.querySelectorAll(".color");
  colors.forEach(color => color.style.border = "3px solid #e0e0e0");
  element.style.border = "3px solid #369e62";
  
  const colorCode = element.getAttribute("data-color");
  const currentProductImg = document.querySelector(".productImg");
  const product = products[currentProductIndex];
  
  // Find the color index
  const colorIndex = product.colors.findIndex(c => {
    if (colorCode === "#000000") return c.code === "black";
    if (colorCode === "#ffffff") return c.code === "white";
    return false;
  });
  
  if (colorIndex !== -1) {
    currentColorIndex = colorIndex;
    currentProductImg.src = product.colors[colorIndex].img;
    
    // Animate color change
    currentProductImg.style.transform = "scale(1.05)";
    setTimeout(() => {
      currentProductImg.style.transform = "scale(1)";
    }, 200);
  }
}

// Payment Functions
function openPayment() {
  payment.classList.add("active");
  document.body.style.overflow = "hidden";
  
  // Focus on first input
  const firstInput = payment.querySelector(".payInput");
  if (firstInput) {
    setTimeout(() => firstInput.focus(), 300);
  }
}

function closePayment() {
  payment.classList.remove("active");
  document.body.style.overflow = "auto";
}

function processPayment() {
  const name = document.querySelector("input[placeholder='John Doe']").value.trim();
  const email = document.querySelector(".fInput").value.trim();
  
  if (!name || !email) {
    alert("Please fill in all required fields.");
    return;
  }
  
  // Simulate payment processing
  const payButton = document.querySelector(".payButton");
  const originalText = payButton.textContent;
  
  payButton.textContent = "Processing...";
  payButton.disabled = true;
  payButton.style.background = "#ccc";
  
  setTimeout(() => {
    alert("🎉 Order placed successfully! Thank you for your purchase.");
    closePayment();
    
    // Reset form
    document.querySelector("input[placeholder='John Doe']").value = "";
    document.querySelector("input[placeholder='+1 234 567 8900']").value = "";
    document.querySelector("input[placeholder='123 Main Street, City, Country']").value = "";
    document.querySelector("input[placeholder='Card Number']").value = "";
    document.querySelector("input[placeholder='MM']").value = "";
    document.querySelector("input[placeholder='YYYY']").value = "";
    document.querySelector("input[placeholder='CVV']").value = "";
    
    payButton.textContent = originalText;
    payButton.disabled = false;
    payButton.style.background = "linear-gradient(135deg, #369e62, #2d8a54)";
  }, 2000);
}

// Newsletter Subscription
document.querySelector(".fButton").addEventListener("click", (e) => {
  e.preventDefault();
  const emailInput = document.querySelector(".fInput");
  const email = emailInput.value.trim();
  
  if (!email) {
    alert("Please enter your email address.");
    return;
  }
  
  if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }
  
  alert("Thank you for subscribing to our newsletter!");
  emailInput.value = "";
});

// Smooth Scrolling for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Initialize Application
document.addEventListener('DOMContentLoaded', init);