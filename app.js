const products = [
  {
    title: "CMF by Nothing",
    price: 249,
    image: "air.png",
    description: "The CMF Phone (1) pairs a 6.67-inch, 120 Hz AMOLED display with a MediaTek Dimensity 7300 chipset and a 50 MP Sony rear camera.",
  },
  {
    title: "Phone (2)",
    price: 149,
    image: "jordan.png",
    description: "A smartphone with a transparent design and the Glyph Interface for light-based notifications.",
  },
  {
    title: "Ear (2)",
    price: 109,
    image: "blazer.png",
    description: "Wireless earbuds with active noise cancellation and a transparent charging case.",
  },
  {
    title: "Power (45W)",
    price: 129,
    image: "crater.png",
    description: "A 45 W charging accessory for compatible devices.",
  },
  {
    title: "Cable (c-c)",
    price: 99,
    image: "hippie.png",
    description: "A USB-C to USB-C cable for charging and connecting compatible devices.",
  },
];

const menuItems = document.querySelectorAll(".menuItem");
const sliderImage = document.querySelector(".sliderImg");
const productImage = document.querySelector(".productImg");
const dialog = document.querySelector(".payment");
const priceFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function selectProduct(index) {
  const product = products[index];
  const price = priceFormat.format(product.price);

  menuItems.forEach((item) => {
    item.setAttribute("aria-pressed", Number(item.dataset.product) === index);
  });

  document.querySelector(".slideNumber").textContent = `${String(index + 1).padStart(2, "0")} / ${String(products.length).padStart(2, "0")}`;
  document.querySelector(".sliderTitle").textContent = product.title;
  document.querySelector(".productTitle").textContent = product.title;
  document.querySelector(".productPrice").textContent = price;
  document.querySelector(".productDesc").textContent = product.description;
  document.querySelector("#checkoutTitle").textContent = product.title;
  document.querySelector(".checkoutPrice").textContent = price;

  for (const image of [sliderImage, productImage]) {
    image.src = `./img/${product.image}`;
    image.alt = product.title;
  }
}

for (const control of document.querySelectorAll("[data-product]")) {
  control.addEventListener("click", () => selectProduct(Number(control.dataset.product)));
}

document.querySelector(".productButton").addEventListener("click", () => dialog.showModal());
