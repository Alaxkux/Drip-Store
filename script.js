/* ===============================
   DRIP STORE - FULL CONSOLIDATED SCRIPT
   Built by Al-ameen Okusi
================================= */

/* ========= PRODUCT DATABASE (88+) ========= */
// Merged and deduplicated to prevent "Redeclaration of const" errors
const products = [
  // MEN (22)
  { id: 1, name: "Men Hoodie Black", price: 45, category: "men", badge: "SALE", img: "https://images.unsplash.com/photo-1520975958225-2c7d2bfc9c52?w=800&fit=crop&q=80" },
  { id: 2, name: "Men Street Jacket", price: 60, category: "men", badge: "HOT", img: "https://images.unsplash.com/photo-1521334884684-d80222895322?w=800&fit=crop&q=80" },
  { id: 3, name: "Men Classic Tee White", price: 20, category: "men", badge: "NEW", img: "https://images.unsplash.com/photo-1520975869018-4b89c3f3f58c?w=800&fit=crop&q=80" },
  { id: 4, name: "Men Cargo Pants", price: 55, category: "men", badge: "SALE", img: "https://images.unsplash.com/photo-1520975958225-2c7d2bfc9c52?w=800&fit=crop&q=80" },
  { id: 5, name: "Men Denim Jacket", price: 70, category: "men", badge: "HOT", img: "https://images.unsplash.com/photo-1520975869018-4b89c3f3f58c?w=800&fit=crop&q=80" },
  { id: 6, name: "Men Oversized Tee", price: 28, category: "men", badge: "NEW", img: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&fit=crop&q=80" },
  { id: 7, name: "Men Sweatpants Grey", price: 40, category: "men", badge: "SALE", img: "https://images.unsplash.com/photo-1520975958225-2c7d2bfc9c52?w=800&fit=crop&q=80" },
  { id: 8, name: "Men Polo Shirt", price: 30, category: "men", badge: "HOT", img: "https://images.unsplash.com/photo-1520975869018-4b89c3f3f58c?w=800&fit=crop&q=80" },
  { id: 9, name: "Men Leather Jacket", price: 110, category: "men", badge: "NEW", img: "https://images.unsplash.com/photo-1521334884684-d80222895322?w=800&fit=crop&q=80" },
  { id: 10, name: "Men Joggers Black", price: 42, category: "men", badge: "SALE", img: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&fit=crop&q=80" },
  { id: 11, name: "Men Knit Sweater", price: 52, category: "men", badge: "NEW", img: "https://images.unsplash.com/photo-1520975869018-4b89c3f3f58c?w=800&fit=crop&q=80" },
  { id: 12, name: "Men Shirt Blue", price: 35, category: "men", badge: "HOT", img: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&fit=crop&q=80" },
  { id: 13, name: "Men Track Jacket", price: 65, category: "men", badge: "SALE", img: "https://images.unsplash.com/photo-1521334884684-d80222895322?w=800&fit=crop&q=80" },
  { id: 14, name: "Men Graphic Tee", price: 25, category: "men", badge: "NEW", img: "https://images.unsplash.com/photo-1520975869018-4b89c3f3f58c?w=800&fit=crop&q=80" },
  { id: 15, name: "Men Blazer Classic", price: 90, category: "men", badge: "HOT", img: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&fit=crop&q=80" },
  { id: 16, name: "Men Shorts Summer", price: 24, category: "men", badge: "SALE", img: "https://images.unsplash.com/photo-1520975958225-2c7d2bfc9c52?w=800&fit=crop&q=80" },
  { id: 17, name: "Men Hoodie Grey", price: 48, category: "men", badge: "NEW", img: "https://images.unsplash.com/photo-1521334884684-d80222895322?w=800&fit=crop&q=80" },
  { id: 18, name: "Men Jeans Slim Fit", price: 58, category: "men", badge: "HOT", img: "https://images.unsplash.com/photo-1520975869018-4b89c3f3f58c?w=800&fit=crop&q=80" },
  { id: 19, name: "Men Coat Premium", price: 120, category: "men", badge: "NEW", img: "https://images.unsplash.com/photo-1521334884684-d80222895322?w=800&fit=crop&q=80" },
  { id: 20, name: "Men Turtleneck", price: 38, category: "men", badge: "SALE", img: "https://images.unsplash.com/photo-1520975869018-4b89c3f3f58c?w=800&fit=crop&q=80" },
  { id: 21, name: "Men Hoodie Brown", price: 49, category: "men", badge: "NEW", img: "https://images.unsplash.com/photo-1520975958225-2c7d2bfc9c52?w=800&fit=crop&q=80" },
  { id: 22, name: "Men Varsity Jacket", price: 85, category: "men", badge: "HOT", img: "https://images.unsplash.com/photo-1521334884684-d80222895322?w=800&fit=crop&q=80" },

  // WOMEN (22)
  { id: 23, name: "Women Crop Hoodie", price: 50, category: "women", badge: "NEW", img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&fit=crop&q=80" },
  { id: 24, name: "Women Summer Dress", price: 62, category: "women", badge: "HOT", img: "https://images.unsplash.com/photo-1520975681928-4e0c4d6b6d3a?w=800&fit=crop&q=80" },
  { id: 25, name: "Women Jacket Pink", price: 75, category: "women", badge: "SALE", img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&fit=crop&q=80" },
  { id: 26, name: "Women Jeans High Waist", price: 55, category: "women", badge: "NEW", img: "https://images.unsplash.com/photo-1520975681928-4e0c4d6b6d3a?w=800&fit=crop&q=80" },
  { id: 27, name: "Women Blazer Elegant", price: 95, category: "women", badge: "HOT", img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&fit=crop&q=80" },
  { id: 28, name: "Women Top White", price: 25, category: "women", badge: "SALE", img: "https://images.unsplash.com/photo-1520975681928-4e0c4d6b6d3a?w=800&fit=crop&q=80" },
  { id: 29, name: "Women Hoodie Grey", price: 45, category: "women", badge: "NEW", img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&fit=crop&q=80" },
  { id: 30, name: "Women Skirt Black", price: 35, category: "women", badge: "HOT", img: "https://images.unsplash.com/photo-1520975681928-4e0c4d6b6d3a?w=800&fit=crop&q=80" },
  { id: 31, name: "Women Sweater Cozy", price: 48, category: "women", badge: "NEW", img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&fit=crop&q=80" },
  { id: 32, name: "Women Baggy Pants", price: 52, category: "women", badge: "SALE", img: "https://images.unsplash.com/photo-1520975681928-4e0c4d6b6d3a?w=800&fit=crop&q=80" },
  { id: 33, name: "Women Cardigan", price: 44, category: "women", badge: "NEW", img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&fit=crop&q=80" },
  { id: 34, name: "Women Heels Premium", price: 88, category: "women", badge: "HOT", img: "https://images.unsplash.com/photo-1520975681928-4e0c4d6b6d3a?w=800&fit=crop&q=80" },
  { id: 35, name: "Women Sneakers", price: 72, category: "women", badge: "SALE", img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&fit=crop&q=80" },
  { id: 36, name: "Women Jacket Black", price: 78, category: "women", badge: "NEW", img: "https://images.unsplash.com/photo-1520975681928-4e0c4d6b6d3a?w=800&fit=crop&q=80" },
  { id: 37, name: "Women Dress Luxury", price: 120, category: "women", badge: "HOT", img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&fit=crop&q=80" },
  { id: 38, name: "Women Joggers", price: 40, category: "women", badge: "SALE", img: "https://images.unsplash.com/photo-1520975681928-4e0c4d6b6d3a?w=800&fit=crop&q=80" },
  { id: 39, name: "Women Crop Top", price: 22, category: "women", badge: "NEW", img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&fit=crop&q=80" },
  { id: 40, name: "Women Trousers", price: 58, category: "women", badge: "HOT", img: "https://images.unsplash.com/photo-1520975681928-4e0c4d6b6d3a?w=800&fit=crop&q=80" },
  { id: 41, name: "Women Hoodie Beige", price: 46, category: "women", badge: "SALE", img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&fit=crop&q=80" },
  { id: 42, name: "Women Jacket Denim", price: 70, category: "women", badge: "NEW", img: "https://images.unsplash.com/photo-1520975681928-4e0c4d6b6d3a?w=800&fit=crop&q=80" },
  { id: 43, name: "Women Top Elegant", price: 33, category: "women", badge: "HOT", img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&fit=crop&q=80" },
  { id: 44, name: "Women Bag Luxury", price: 95, category: "women", badge: "NEW", img: "https://images.unsplash.com/photo-1520975681928-4e0c4d6b6d3a?w=800&fit=crop&q=80" },

  // SHOES (22)
  { id: 45, name: "Sneaker White Drip", price: 90, category: "shoes", badge: "HOT", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&fit=crop&q=80" },
  { id: 46, name: "Sneaker Black Street", price: 85, category: "shoes", badge: "NEW", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&fit=crop&q=80" },
  { id: 47, name: "Running Shoes", price: 70, category: "shoes", badge: "SALE", img: "https://images.unsplash.com/photo-1528701800489-20be9c97d46a?w=800&fit=crop&q=80" },
  { id: 48, name: "Luxury Loafers", price: 120, category: "shoes", badge: "HOT", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&fit=crop&q=80" },
  { id: 49, name: "High Top Sneakers", price: 98, category: "shoes", badge: "NEW", img: "https://images.unsplash.com/photo-1528701800489-20be9c97d46a?w=800&fit=crop&q=80" },
  { id: 50, name: "Classic Leather Shoes", price: 110, category: "shoes", badge: "SALE", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&fit=crop&q=80" },
  { id: 51, name: "Sneaker Grey", price: 82, category: "shoes", badge: "NEW", img: "https://images.unsplash.com/photo-1528701800489-20be9c97d46a?w=800&fit=crop&q=80" },
  { id: 52, name: "Designer Sneakers", price: 140, category: "shoes", badge: "HOT", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&fit=crop&q=80" },
  { id: 53, name: "Sport Trainers", price: 75, category: "shoes", badge: "SALE", img: "https://images.unsplash.com/photo-1528701800489-20be9c97d46a?w=800&fit=crop&q=80" },
  { id: 54, name: "Casual Slip Ons", price: 55, category: "shoes", badge: "NEW", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&fit=crop&q=80" },
  { id: 55, name: "Luxury Boots", price: 150, category: "shoes", badge: "HOT", img: "https://images.unsplash.com/photo-1528701800489-20be9c97d46a?w=800&fit=crop&q=80" },
  { id: 56, name: "Sandals Premium", price: 45, category: "shoes", badge: "SALE", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&fit=crop&q=80" },
  { id: 57, name: "Sneaker Red", price: 92, category: "shoes", badge: "NEW", img: "https://images.unsplash.com/photo-1528701800489-20be9c97d46a?w=800&fit=crop&q=80" },
  { id: 58, name: "Office Shoes Classic", price: 100, category: "shoes", badge: "HOT", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&fit=crop&q=80" },
  { id: 59, name: "Sneaker Blue", price: 88, category: "shoes", badge: "SALE", img: "https://images.unsplash.com/photo-1528701800489-20be9c97d46a?w=800&fit=crop&q=80" },
  { id: 60, name: "Designer Loafers", price: 135, category: "shoes", badge: "NEW", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&fit=crop&q=80" },
  { id: 61, name: "Sneaker Brown", price: 80, category: "shoes", badge: "HOT", img: "https://images.unsplash.com/photo-1528701800489-20be9c97d46a?w=800&fit=crop&q=80" },
  { id: 62, name: "Luxury Sneakers Gold", price: 170, category: "shoes", badge: "NEW", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&fit=crop&q=80" },
  { id: 63, name: "Sneaker Green", price: 86, category: "shoes", badge: "SALE", img: "https://images.unsplash.com/photo-1528701800489-20be9c97d46a?w=800&fit=crop&q=80" },
  { id: 64, name: "Boots Street", price: 145, category: "shoes", badge: "HOT", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&fit=crop&q=80" },
  { id: 65, name: "Sneaker Yellow", price: 90, category: "shoes", badge: "NEW", img: "https://images.unsplash.com/photo-1528701800489-20be9c97d46a?w=800&fit=crop&q=80" },
  { id: 66, name: "Classic Boots Leather", price: 160, category: "shoes", badge: "HOT", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&fit=crop&q=80" },

  // ACCESSORIES (22)
  { id: 67, name: "Luxury Watch", price: 120, category: "accessories", badge: "HOT", img: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&fit=crop&q=80" },
  { id: 68, name: "Designer Sunglasses", price: 60, category: "accessories", badge: "NEW", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&fit=crop&q=80" },
  { id: 69, name: "Chain Necklace", price: 40, category: "accessories", badge: "SALE", img: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&fit=crop&q=80" },
  { id: 70, name: "Leather Belt", price: 30, category: "accessories", badge: "NEW", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&fit=crop&q=80" },
  { id: 71, name: "Drip Cap", price: 18, category: "accessories", badge: "HOT", img: "https://images.unsplash.com/photo-1520975958225-2c7d2bfc9c52?w=800&fit=crop&q=80" },
  { id: 72, name: "Luxury Wallet", price: 45, category: "accessories", badge: "SALE", img: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&fit=crop&q=80" },
  { id: 73, name: "Bracelet Premium", price: 28, category: "accessories", badge: "NEW", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&fit=crop&q=80" },
  { id: 74, name: "Handbag Mini", price: 65, category: "accessories", badge: "HOT", img: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&fit=crop&q=80" },
  { id: 75, name: "Earrings Gold", price: 22, category: "accessories", badge: "SALE", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&fit=crop&q=80" },
  { id: 76, name: "Luxury Perfume", price: 85, category: "accessories", badge: "NEW", img: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&fit=crop&q=80" },
  { id: 77, name: "Ring Silver", price: 20, category: "accessories", badge: "HOT", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&fit=crop&q=80" },
  { id: 78, name: "Travel Bag", price: 95, category: "accessories", badge: "SALE", img: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&fit=crop&q=80" },
  { id: 79, name: "Smart Watch", price: 130, category: "accessories", badge: "NEW", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&fit=crop&q=80" },
  { id: 80, name: "Luxury Backpack", price: 110, category: "accessories", badge: "HOT", img: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&fit=crop&q=80" },
  { id: 81, name: "Drip Beanie", price: 15, category: "accessories", badge: "SALE", img: "https://images.unsplash.com/photo-1520975958225-2c7d2bfc9c52?w=800&fit=crop&q=80" },
  { id: 82, name: "Bracelet Gold", price: 35, category: "accessories", badge: "NEW", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&fit=crop&q=80" },
  { id: 83, name: "Luxury Glasses", price: 70, category: "accessories", badge: "HOT", img: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&fit=crop&q=80" },
  { id: 84, name: "Pendant Necklace", price: 32, category: "accessories", badge: "SALE", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&fit=crop&q=80" },
  { id: 85, name: "Luxury Purse", price: 80, category: "accessories", badge: "NEW", img: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&fit=crop&q=80" },
  { id: 86, name: "Leather Gloves", price: 26, category: "accessories", badge: "HOT", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&fit=crop&q=80" },
  { id: 87, name: "Luxury Necklace", price: 55, category: "accessories", badge: "SALE", img: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&fit=crop&q=80" },
  { id: 88, name: "Designer Cap", price: 20, category: "accessories", badge: "NEW", img: "https://images.unsplash.com/photo-1520975958225-2c7d2bfc9c52?w=800&fit=crop&q=80" },
];

/* ========= STORAGE ========= */
const getLS = (key, fallback) => JSON.parse(localStorage.getItem(key)) || fallback;
const setLS = (key, value) => localStorage.setItem(key, JSON.stringify(value));

let cart = getLS("drip_cart", []);
let wishlist = getLS("drip_wishlist", []);

/* ========= COUNTS ========= */
function updateCounts() {
  const cartCount = document.getElementById("cartCount");
  const wishlistCount = document.getElementById("wishlistCount");

  if (cartCount) cartCount.innerText = cart.reduce((sum, item) => sum + item.qty, 0);
  if (wishlistCount) wishlistCount.innerText = wishlist.length;
}

/* ========= TOAST ========= */
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.innerText = msg;
  toast.style.display = "block";
  setTimeout(() => (toast.style.display = "none"), 2000);
}

/* ========= FEATURED PRODUCTS RENDER ========= */
function displayFeaturedProducts() {
  const track = document.getElementById("productsTrack");
  if (!track) return;

  const featured = products.slice(0, 12);

  track.innerHTML = featured
    .map(
      (p) => `
      <div class="product-card">
        <span class="badge-sale">${p.badge}</span>
        <button class="like-btn ${wishlist.includes(p.id) ? "liked" : ""}" onclick="toggleLike(${p.id})">❤</button>
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button class="btn btn-primary" onclick="openQuickView(${p.id})">Quick View</button>
      </div>
    `
    )
    .join("");
}

/* ========= LIKE BUTTON ========= */
function toggleLike(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((x) => x !== id);
    showToast("Removed from Wishlist 💔");
  } else {
    wishlist.push(id);
    showToast("Added to Wishlist ❤️");
  }
  setLS("drip_wishlist", wishlist);
  updateCounts();
  displayFeaturedProducts();
}

/* ========= CART ========= */
function addToCart(id, qty = 1) {
  const found = cart.find((item) => item.id === id);
  if (found) found.qty += qty;
  else cart.push({ id, qty });

  setLS("drip_cart", cart);
  updateCounts();
  showToast("Added to Cart 🛒");
}

/* ========= QUICK VIEW ========= */
let selectedProduct = null;
let qtyValue = 1;

function openQuickView(id) {
  selectedProduct = products.find((p) => p.id === id);
  if (!selectedProduct) return;

  document.getElementById("quickViewImg").src = selectedProduct.img;
  document.getElementById("quickViewTitle").innerText = selectedProduct.name;
  document.getElementById("quickViewPrice").innerText = "$" + selectedProduct.price;

  qtyValue = 1;
  document.getElementById("qtyValue").innerText = qtyValue;
  document.getElementById("quickViewModal").style.display = "flex";
}

function closeQuickView() {
  const modal = document.getElementById("quickViewModal");
  if (modal) modal.style.display = "none";
}

function changeQty(val) {
  qtyValue += val;
  if (qtyValue < 1) qtyValue = 1;
  document.getElementById("qtyValue").innerText = qtyValue;
}

function addQuickToCart() {
  if (!selectedProduct) return;
  addToCart(selectedProduct.id, qtyValue);
  closeQuickView();
}

function addQuickToWishlist() {
  if (!selectedProduct) return;
  toggleLike(selectedProduct.id);
}

/* ========= HERO CAROUSEL ========= */
let heroIndex = 0;

function moveHeroSlide(direction) {
  const track = document.getElementById("heroTrack");
  const slides = document.querySelectorAll(".carousel-slide");
  if (!track || slides.length === 0) return;

  heroIndex += direction;
  if (heroIndex < 0) heroIndex = slides.length - 1;
  if (heroIndex >= slides.length) heroIndex = 0;

  track.style.transform = `translateX(-${heroIndex * 100}%)`;
  updateHeroDots();
}

function createHeroDots() {
  const dotsContainer = document.getElementById("heroDots");
  const slides = document.querySelectorAll(".carousel-slide");
  if (!dotsContainer) return;

  dotsContainer.innerHTML = "";
  slides.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "carousel-dot" + (i === 0 ? " active" : "");
    dot.onclick = () => {
      heroIndex = i;
      document.getElementById("heroTrack").style.transform = `translateX(-${heroIndex * 100}%)`;
      updateHeroDots();
    };
    dotsContainer.appendChild(dot);
  });
}

function updateHeroDots() {
  const dots = document.querySelectorAll(".carousel-dot");
  dots.forEach((d, i) => d.classList.toggle("active", i === heroIndex));
}

/* ========= PRODUCTS SCROLL ========= */
function scrollProducts(direction) {
  const carousel = document.getElementById("productsTrack");
  if (!carousel) return;
  carousel.scrollLeft += direction === "left" ? -320 : 320;
}

/* ========= SEARCH ========= */
function openSearch() {
  const modal = document.getElementById("searchModal");
  if (!modal) return;
  modal.style.display = "flex";
  document.getElementById("searchInput").focus();
}

function closeSearch() {
  const modal = document.getElementById("searchModal");
  if (!modal) return;
  modal.style.display = "none";
}

function renderSearchResults(query) {
  const resultsBox = document.getElementById("searchResults");
  if (!resultsBox) return;

  const q = query.trim().toLowerCase();
  if (!q) {
    resultsBox.innerHTML = "";
    return;
  }

  const matches = products.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 12);

  if (matches.length === 0) {
    resultsBox.innerHTML = `<p style="color:#bdbdd6;">No products found 😢</p>`;
    return;
  }

  resultsBox.innerHTML = matches
    .map(
      (p) => `
      <div class="search-item" onclick="openQuickView(${p.id}); closeSearch();">
        <img src="${p.img}" alt="${p.name}">
        <div>
          <strong>${p.name}</strong>
          <p>$${p.price} • ${p.category.toUpperCase()}</p>
        </div>
      </div>
    `
    )
    .join("");
}

/* ========= MOBILE MENU ========= */
function toggleMobileMenu() {
  const nav = document.getElementById("navLinks");
  if (!nav) return;
  nav.classList.toggle("show");
}

/* ========= SCROLL TO TOP ========= */
function handleScrollTop() {
  const btn = document.getElementById("scrollToTop");
  if (!btn) return;

  if (window.scrollY > 400) btn.style.display = "grid";
  else btn.style.display = "none";
}

/* ========= INIT ========= */
document.addEventListener("DOMContentLoaded", () => {
  updateCounts();
  displayFeaturedProducts();
  createHeroDots();
  updateHeroDots();

  // Auto hero slide
  setInterval(() => moveHeroSlide(1), 6000);

  // Search modal events
  const searchBtn = document.getElementById("searchBtn");
  const searchClose = document.getElementById("searchClose");
  const searchInput = document.getElementById("searchInput");

  if (searchBtn) searchBtn.addEventListener("click", openSearch);
  if (searchClose) searchClose.addEventListener("click", closeSearch);
  if (searchInput) searchInput.addEventListener("input", (e) => renderSearchResults(e.target.value));

  // Mobile menu
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  if (mobileMenuToggle) mobileMenuToggle.addEventListener("click", toggleMobileMenu);

  // Scroll to top
  window.addEventListener("scroll", handleScrollTop);
  const scrollToTop = document.getElementById("scrollToTop");
  if (scrollToTop) scrollToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Contact form demo
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Message sent successfully ✅");
      contactForm.reset();
    });
  }
});