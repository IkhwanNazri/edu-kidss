lucide.createIcons();
// <!-- Tambahkan kode ini di bagian bawah halaman index.html sebelum tag </body> -->

document.addEventListener("DOMContentLoaded", function () {
  // Dapatkan semua tombol "Tambah ke Troli"
  const addToCartButtons = document.querySelectorAll(
    "button:not(.add-recommendation)"
  );

  // Inisialisasi cart di localStorage jika belum ada
  if (!localStorage.getItem("cart")) {
    localStorage.setItem("cart", JSON.stringify([]));
  }

  // Tambahkan event listener untuk setiap tombol
  addToCartButtons.forEach((button) => {
    if (button.textContent.includes("Tambah ke Troli")) {
      button.addEventListener("click", function () {
        // Dapatkan informasi produk dari elemen terdekat
        const productCard = this.closest("div");
        const productName = productCard.querySelector("h3").textContent;
        const priceText = productCard.querySelector(
          ".bg-purple-100.text-purple-600"
        ).textContent;
        const price = parseFloat(priceText.replace("RM", ""));

        // Dapatkan gambar produk
        const productImage = productCard.querySelector("img").src;

        // Buat ID unik berdasarkan nama produk
        const productId = productName.replace(/\s+/g, "-").toLowerCase();

        // Dapatkan cart dari localStorage
        const cart = JSON.parse(localStorage.getItem("cart"));

        // Cek apakah produk sudah ada di cart
        const existingProductIndex = cart.findIndex(
          (item) => item.id === productId
        );

        if (existingProductIndex !== -1) {
          // Jika produk sudah ada, tambah kuantitas
          cart[existingProductIndex].quantity += 1;
        } else {
          // Jika produk belum ada, tambahkan ke cart
          cart.push({
            id: productId,
            name: productName,
            price: price,
            image: productImage,
            quantity: 1,
          });
        }

        // Simpan kembali ke localStorage
        localStorage.setItem("cart", JSON.stringify(cart));

        // Tampilkan notifikasi
        alert("Produk telah ditambahkan ke troli!");

        // Opsional: Redirect ke halaman cart
        // window.location.href = 'cart.html';
      });
    }
  });
});
