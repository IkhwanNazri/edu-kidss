// Simpan data troli dalam localStorage
lucide.createIcons();
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartTotal = 0;
let cartCount = 0;

// Fungsi untuk menginisialisasi troli
function initializeCart() {
  // Dapatkan elemen-elemen UI
  const cartCountBadge = document.querySelector(".bg-purple-600.rounded-full");
  const quantityInputs = document.querySelectorAll(".quantity-input");
  const minusButtons = document.querySelectorAll(".quantity-btn:first-child");
  const plusButtons = document.querySelectorAll(".quantity-btn:last-child");
  const removeButtons = document
    .querySelectorAll('[data-lucide="trash-2"]')
    .forEach((btn) => btn.closest("button"));
  const subtotalElement = document.querySelector(
    ".space-y-4 div:first-child span:last-child"
  );
  const discountElement = document.querySelector(
    ".space-y-4 div:nth-child(2) span:last-child"
  );
  const taxElement = document.querySelector(
    ".space-y-4 div:nth-child(3) span:last-child"
  );
  const totalElement = document.querySelector(
    ".text-lg.font-bold.text-purple-900 span:last-child"
  );

  // Tambahkan event listener untuk tombol-tombol
  minusButtons.forEach((button, index) => {
    button.addEventListener("click", () => decreaseQuantity(index));
  });

  plusButtons.forEach((button, index) => {
    button.addEventListener("click", () => increaseQuantity(index));
  });

  if (removeButtons) {
    removeButtons.forEach((button, index) => {
      button.addEventListener("click", () => removeItem(index));
    });
  }

  // Kira jumlah item dalam troli
  updateCartCount();

  // Kira jumlah harga
  calculateCartTotal();
}

// Fungsi untuk menambah kuantiti produk
function increaseQuantity(index) {
  // Dapatkan elemen input kuantiti
  const quantityInput = document.querySelectorAll(".quantity-input")[index];

  // Dapatkan nilai semasa dan tambah 1
  let currentValue = parseInt(quantityInput.value);
  currentValue += 1;

  // Kemaskini nilai pada input
  quantityInput.value = currentValue;

  // Kemaskini data troli
  if (cart[index]) {
    cart[index].quantity = currentValue;
    saveCart();
  }

  // Kira semula jumlah harga
  calculateCartTotal();

  // Kemaskini jumlah item dalam troli
  updateCartCount();

  // Animasi untuk menunjukkan perubahan
  animateElement(quantityInput);
}

// Fungsi untuk mengurangkan kuantiti produk
function decreaseQuantity(index) {
  // Dapatkan elemen input kuantiti
  const quantityInput = document.querySelectorAll(".quantity-input")[index];

  // Dapatkan nilai semasa
  let currentValue = parseInt(quantityInput.value);

  // Pastikan nilai tidak kurang dari 1
  if (currentValue > 1) {
    currentValue -= 1;

    // Kemaskini nilai pada input
    quantityInput.value = currentValue;

    // Kemaskini data troli
    if (cart[index]) {
      cart[index].quantity = currentValue;
      saveCart();
    }

    // Kira semula jumlah harga
    calculateCartTotal();

    // Kemaskini jumlah item dalam troli
    updateCartCount();

    // Animasi untuk menunjukkan perubahan
    animateElement(quantityInput);
  }
}

// Fungsi untuk membuang item dari troli
function removeItem(index) {
  // Dapatkan elemen item troli
  const cartItem = document.querySelectorAll(".p-6.border-b, .p-6.flex")[index];

  // Animasi sebelum membuang
  cartItem.style.transition = "all 0.3s ease";
  cartItem.style.opacity = "0";
  cartItem.style.transform = "translateX(20px)";

  // Buang item selepas animasi selesai
  setTimeout(() => {
    // Buang dari array troli
    if (cart[index]) {
      cart.splice(index, 1);
      saveCart();
    }

    // Buang dari DOM
    cartItem.remove();

    // Kira semula jumlah harga
    calculateCartTotal();

    // Kemaskini jumlah item dalam troli
    updateCartCount();

    // Tunjukkan mesej troli kosong jika tiada item
    checkEmptyCart();
  }, 300);
}

// Fungsi untuk menambah produk baru ke troli
function addToCart(productId, productName, productPrice, productImage) {
  // Semak sama ada produk sudah ada dalam troli
  const existingItemIndex = cart.findIndex((item) => item.id === productId);

  if (existingItemIndex !== -1) {
    // Jika produk sudah ada, tambah kuantiti
    cart[existingItemIndex].quantity += 1;
  } else {
    // Jika produk belum ada, tambah produk baru
    cart.push({
      id: productId,
      name: productName,
      price: productPrice,
      image: productImage,
      quantity: 1,
    });
  }

  // Simpan troli dalam localStorage
  saveCart();

  // Kemaskini jumlah item dalam troli
  updateCartCount();

  // Tunjukkan notifikasi
  showNotification(`${productName} telah ditambah ke troli!`);

  // Kira semula jumlah harga jika dalam halaman troli
  if (window.location.href.includes("cart")) {
    calculateCartTotal();
    // Reload halaman untuk menunjukkan item baru
    // Dalam aplikasi sebenar, anda mungkin mahu menambah item secara dinamik tanpa reload
    location.reload();
  }
}

// Fungsi untuk mengira jumlah harga
function calculateCartTotal() {
  // Kira subtotal
  let subtotal = 0;
  cart.forEach((item) => {
    subtotal += item.price * item.quantity;
  });

  // Kira diskaun (10%)
  const discount = subtotal * 0.1;

  // Kira cukai (6%)
  const tax = (subtotal - discount) * 0.06;

  // Kira jumlah keseluruhan
  const total = subtotal - discount + tax;

  // Kemaskini UI jika elemen wujud
  const subtotalElement = document.querySelector(
    ".space-y-4 div:first-child span:last-child"
  );
  const discountElement = document.querySelector(
    ".space-y-4 div:nth-child(2) span:last-child"
  );
  const taxElement = document.querySelector(
    ".space-y-4 div:nth-child(3) span:last-child"
  );
  const totalElement = document.querySelector(
    ".text-lg.font-bold.text-purple-900 span:last-child"
  );

  if (subtotalElement) subtotalElement.textContent = `RM${subtotal.toFixed(2)}`;
  if (discountElement)
    discountElement.textContent = `-RM${discount.toFixed(2)}`;
  if (taxElement) taxElement.textContent = `RM${tax.toFixed(2)}`;
  if (totalElement) {
    totalElement.textContent = `RM${total.toFixed(2)}`;
    animateElement(totalElement);
  }

  // Simpan jumlah untuk kegunaan lain
  cartTotal = total;
}

// Fungsi untuk mengira jumlah item dalam troli
function updateCartCount() {
  let count = 0;
  cart.forEach((item) => {
    count += item.quantity;
  });

  // Kemaskini badge pada ikon troli
  const cartCountBadge = document.querySelector(".bg-purple-600.rounded-full");
  if (cartCountBadge) {
    cartCountBadge.textContent = count;
    animateElement(cartCountBadge);
  }

  // Simpan jumlah untuk kegunaan lain
  cartCount = count;
}

// Fungsi untuk menyemak sama ada troli kosong
function checkEmptyCart() {
  const cartItems = document.querySelectorAll(".p-6.border-b, .p-6.flex");
  const emptyCartMessage = document.querySelector(".p-8.text-center");

  if (cartItems.length === 0 && emptyCartMessage) {
    // Tunjukkan mesej troli kosong
    emptyCartMessage.classList.remove("hidden");
  }
}

// Fungsi untuk menunjukkan notifikasi
function showNotification(message) {
  // Semak sama ada elemen notifikasi sudah wujud
  let notification = document.getElementById("cart-notification");

  // Jika belum wujud, cipta elemen baru
  if (!notification) {
    notification = document.createElement("div");
    notification.id = "cart-notification";
    notification.className =
      "fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 transform translate-y-[-20px] opacity-0 transition-all duration-300";
    document.body.appendChild(notification);
  }

  // Tetapkan mesej
  notification.textContent = message;

  // Tunjukkan notifikasi
  setTimeout(() => {
    notification.style.transform = "translateY(0)";
    notification.style.opacity = "1";
  }, 100);

  // Sembunyikan notifikasi selepas 3 saat
  setTimeout(() => {
    notification.style.transform = "translateY(-20px)";
    notification.style.opacity = "0";
  }, 3000);
}

// Fungsi untuk animasi elemen
function animateElement(element) {
  // Simpan kelas asal
  const originalClasses = element.className;

  // Tambah kelas animasi
  element.classList.add("animate-pulse-scale");

  // Buang kelas animasi selepas animasi selesai
  setTimeout(() => {
    element.className = originalClasses;
  }, 1000);
}

// Fungsi untuk menyimpan troli dalam localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Tambahkan event listener untuk butang "Tambah ke Troli" pada halaman produk
function setupAddToCartButtons() {
  const addToCartButtons = document.querySelectorAll(
    ".w-full.bg-gradient-to-r"
  );

  addToCartButtons.forEach((button, index) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();

      // Dapatkan maklumat produk dari elemen terdekat
      const productCard = button.closest(".bg-gradient-to-br");
      const productName = productCard.querySelector("h3").textContent;
      const productPrice = parseFloat(
        productCard
          .querySelector(".bg-purple-100.text-purple-600")
          .textContent.replace("RM", "")
      );
      const productImage = productCard.querySelector("img").src;
      const productId = `product-${index + 1}`;

      // Tambah ke troli
      addToCart(productId, productName, productPrice, productImage);
    });
  });
}

// Tambahkan event listener untuk butang "Tambah" pada bahagian "Anda Mungkin Juga Suka"
function setupRecommendationButtons() {
  const recommendationButtons = document.querySelectorAll(
    ".bg-purple-100.hover\\:bg-purple-200"
  );

  recommendationButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      // Dapatkan maklumat produk dari elemen terdekat
      const productCard = button.closest(".bg-white.rounded-2xl");
      const productName = productCard.querySelector("h3").textContent;
      const productPrice = parseFloat(
        productCard
          .querySelector(".font-bold.text-purple-600")
          .textContent.replace("RM", "")
      );
      const productImage = productCard.querySelector("img").src;
      const productId = `recommendation-${index + 1}`;

      // Tambah ke troli
      addToCart(productId, productName, productPrice, productImage);
    });
  });
}

// Fungsi untuk menginisialisasi semua fungsi troli
function initializeCartFunctions() {
  // Inisialisasi troli
  initializeCart();

  // Setup butang "Tambah ke Troli" pada halaman produk
  if (window.location.href.includes("index")) {
    setupAddToCartButtons();
  }

  // Setup butang "Tambah" pada bahagian "Anda Mungkin Juga Suka"
  setupRecommendationButtons();

  // Semak sama ada troli kosong
  checkEmptyCart();
}

// Jalankan fungsi inisialisasi apabila dokumen telah dimuat
document.addEventListener("DOMContentLoaded", initializeCartFunctions);
