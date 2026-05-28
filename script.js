/* 
========================================================================
   MANSCAPE CLOTHING - INTERACTIVE JAVASCRIPT
   College Project: Streetwear E-Commerce Landing Page
   Aesthetic: Grey Acid-Wash & Streetwear Orange (#ff5500)
========================================================================
*/

// 1. PRODUCT DATABASE (Reference local image files inside the "assets" folder)
// You can replace these images by putting your own files in the "assets" folder with the same filenames!
const PRODUCTS = [
    {
        id: 1,
        title: "Vintage 'Peanuts' Acid Wash Set",
        price: 3999,
        originalPrice: 4999,
        category: "shirts",
        images: {
            front: "assets/beige-textured-oversized-jacquard-shirt-img-8.webp", // Grey shirt + denim jeans set image
            back: "assets/beige-textured-oversized-jacquard-shirt-img-8.webp"
        },
        description: "A premium heavyweight grey denim shirt featuring vintage embroidered text detailing. Comes as a coordinated set with relaxed-fit stonewashed blue denim jeans. Heavyweight 14oz denim built for durability and relaxed drape.",
        badge: "sale",
        isNew: false,
        isSale: true
    },
    {
        id: 2,
        title: "Gothic Cross Embroidered Tee",
        price: 1999,
        category: "shirts",
        images: {
            front: "assets/shirt 2.jpg", // Black gothic tee front
            back: "assets/shirt 2.jpg"   // Black gothic tee back
        },
        description: "Urban streetwear black oversized t-shirt. Features detailed black-on-black gothic cross embroidery around the neckline and a bold triple-cross embroidered motif on the back. Made from 280GSM heavy combed cotton.",
        badge: "new",
        isNew: true,
        isSale: false,
        hasToggleView: true // Enable interactive Front/Back view toggle on cards
    },
    {
        id: 3,
        title: "Urban Brand Essentials Cap",
        price: 999,
        category: "accessories",
        images: {
            front: "assets/cap.avif", // Baseball caps visual
            back: "assets/cap.avif"
        },
        description: "Classic 6-panel structured baseball cap featuring high-density raised embroidery. Premium adjustable metal clasp strap at the rear. Perfect accessory to complement any heavy streetwear fit.",
        badge: "new",
        isNew: true,
        isSale: false
    },
    {
        id: 4,
        title: "Classic Acid Wash Hoodie",
        price: 2999,
        category: "hoodies",
        images: {
            front: "assets/hoodie.avif", // Replace with your own hoodie image!
            back: "assets/hoodie.avif"
        },
        description: "Ultra-heavyweight 450GSM loopback cotton hoodie. Custom garment-dyed acid wash texture makes each piece completely unique. Features double-lined hood, dropped shoulders, and a kangaroo pocket.",
        badge: "",
        isNew: false,
        isSale: false
    },
    {
        id: 5,
        title: "Tactical Cargo Pants",
        price: 2499,
        originalPrice: 3299,
        category: "bottoms",
        images: {
            front: "assets/pant.avif", // Replace with your own bottoms image!
            back: "assets/pant.avif"
        },
        description: "Streetwear cargo trousers crafted from durable ripstop cotton. Multiple utility pockets with matte black snaps. Toggle adjustments at ankles allow you to wear them straight-leg or cinched.",
        badge: "sale",
        isNew: false,
        isSale: true
    },
    {
        id: 6,
        title: "Chunky Platform Sneakers",
        price: 4999,
        category: "footwear",
        images: {
            front: "assets/shoe.jpg", // Replace with your own shoes image!
            back: "assets/shoe.jpg"
        },
        description: "High-top platform canvas sneakers featuring hand-distressed detailing and custom double-layered sole. Contrasting orange stitch details and industrial lace hardware.",
        badge: "new",
        isNew: true,
        isSale: false
    },
    {
        id: 7,
        title: "Acid Wash Canvas Backpack",
        price: 1999,
        category: "bags",
        images: {
            front: "assets/bag.webp", // Replace with your own bags image!
            back: "assets/bag.webp"
        },
        description: "Rugged canvas tactical backpack featuring acid wash pattern. Heavy metal hardware buckles, secondary utility straps, padded laptop sleeve, and water-resistant interior coating.",
        badge: "",
        isNew: false,
        isSale: false
    },
    {
        id: 8,
        title: "Industrial Chain Link Necklace",
        price: 1299,
        category: "jewelry",
        images: {
            front: "assets/jewel.webp", // Replace with your own jewelry image!
            back: "assets/jewel.webp"
        },
        description: "Solid 316L stainless steel heavy Cuban link necklace. Hand-polished details with a custom industrial carabiner clasp engraved with 'MANSCAPE' lettering.",
        badge: "new",
        isNew: true,
        isSale: false
    }
];

// 2. STATE MANAGEMENT
let cart = [];
let currentFilter = "all";
let selectedProductForModal = null;
let selectedSize = "M";

// 3. ELEMENT SELECTORS
const productGrid = document.getElementById("product-grid");
const categoryButtons = document.querySelectorAll(".category-btn");
const cartBadge = document.getElementById("cart-badge");
const cartDrawerOverlay = document.getElementById("cart-drawer-overlay");
const cartCloseBtn = document.getElementById("cart-close-btn");
const openCartBtn = document.getElementById("open-cart-btn");
const cartItemsContainer = document.getElementById("cart-items-container");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTotal = document.getElementById("cart-total");

// Modal Selectors
const modalOverlay = document.getElementById("modal-overlay");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalImg = document.getElementById("modal-img");
const modalTag = document.getElementById("modal-tag");
const modalTitle = document.getElementById("modal-title");
const modalPrice = document.getElementById("modal-price");
const modalDesc = document.getElementById("modal-desc");
const modalAddBtn = document.getElementById("modal-add-btn");
const sizeBtns = document.querySelectorAll(".size-btn");

// Header scroll visual state modifier
window.addEventListener("scroll", () => {
    const header = document.querySelector(".main-header");
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// 4. PRODUCT RENDERING LOGIC
function renderProducts() {
    productGrid.innerHTML = ""; // Clear grid
    
    // Filter arrays based on filter selection
    const filteredProducts = currentFilter === "all" 
        ? PRODUCTS 
        : PRODUCTS.filter(p => p.category === currentFilter);
        
    filteredProducts.forEach(product => {
        // Construct Badge HTML
        let badgeHtml = "";
        if (product.badge === "new") {
            badgeHtml = `<span class="product-badge badge-new">New Drop</span>`;
        } else if (product.badge === "sale") {
            badgeHtml = `<span class="product-badge badge-sale">On Sale</span>`;
        }
        
        // Construct Price HTML
        let priceHtml = `<span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>`;
        if (product.originalPrice) {
            priceHtml = `
                <span class="product-price">
                    <span class="original-price">₹${product.originalPrice.toLocaleString('en-IN')}</span>
                    ₹${product.price.toLocaleString('en-IN')}
                </span>
            `;
        }
        
        // Toggle view button (Front/Back) only for items with multiple images
        let toggleViewHtml = "";
        if (product.hasToggleView) {
            toggleViewHtml = `
                <div class="card-toggle-view" id="toggle-view-${product.id}">
                    <button class="toggle-btn active" onclick="toggleProductCardView(event, ${product.id}, 'front')">Front</button>
                    <button class="toggle-btn" onclick="toggleProductCardView(event, ${product.id}, 'back')">Back</button>
                </div>
            `;
        }
        
        // Create product card element
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div class="product-stripe"></div>
            ${badgeHtml}
            <button class="quick-view-btn" onclick="openQuickView(${product.id})" aria-label="Quick View">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                </svg>
            </button>
            <div class="product-image-container">
                <img src="${product.images.front}" alt="${product.title}" id="product-img-${product.id}">
                ${toggleViewHtml}
            </div>
            <div class="product-details">
                <div>
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-title">${product.title}</h3>
                </div>
                <div class="product-price-row">
                    ${priceHtml}
                    <button class="add-to-cart-btn" onclick="quickAddToCart(event, ${product.id})">
                        Add +
                    </button>
                </div>
            </div>
        `;
        
        productGrid.appendChild(card);
    });
}

// 5. IMAGES VIEW TOGGLER (Toggle Front/Back view of selected items)
window.toggleProductCardView = function(event, productId, view) {
    event.stopPropagation(); // Prevent card quickview click trigger
    
    const imgEl = document.getElementById(`product-img-${productId}`);
    const toggleContainer = document.getElementById(`toggle-view-${productId}`);
    const product = PRODUCTS.find(p => p.id === productId);
    
    if (imgEl && product && toggleContainer) {
        // Toggle source path between front/back
        imgEl.src = view === 'front' ? product.images.front : product.images.back;
        
        // Highlight active button layout
        const buttons = toggleContainer.querySelectorAll(".toggle-btn");
        buttons.forEach(btn => {
            if (btn.innerText.toLowerCase() === view) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });
    }
}

// 6. CATEGORY FILTER SELECT ATTACHMENT
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        // Clear active styles
        categoryButtons.forEach(btn => btn.classList.remove("active"));
        // Set clicked active
        button.classList.add("active");
        
        currentFilter = button.getAttribute("data-category");
        renderProducts();
    });
});

// 7. CART SYSTEM LOGIC
function updateCartUI() {
    // 1. Update Cart Badge Count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    
    // Quick bounce animation on update
    cartBadge.style.transform = "scale(1.3)";
    setTimeout(() => {
        cartBadge.style.transform = "scale(1)";
    }, 200);

    // 2. Render items in drawer list
    cartItemsContainer.innerHTML = "";
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty-message">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <p>Your shopping cart is empty.</p>
            </div>
        `;
        cartSubtotal.textContent = "₹0";
        cartTotal.textContent = "₹0";
        return;
    }

    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const cartItemDiv = document.createElement("div");
        cartItemDiv.className = "cart-item";
        cartItemDiv.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.title}</h4>
                <div class="cart-item-meta">Size: ${item.size}</div>
                <div class="cart-item-qty-row">
                    <div class="qty-selector">
                        <button class="qty-btn" onclick="adjustQuantity(${item.id}, '${item.size}', -1)">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="adjustQuantity(${item.id}, '${item.size}', 1)">+</button>
                    </div>
                    <span class="cart-item-price">₹${itemTotal.toLocaleString('en-IN')}</span>
                </div>
            </div>
            <button class="cart-item-remove-btn" onclick="removeFromCart(${item.id}, '${item.size}')" aria-label="Remove item">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                </svg>
            </button>
        `;
        
        cartItemsContainer.appendChild(cartItemDiv);
    });

    cartSubtotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    cartTotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
}

window.quickAddToCart = function(event, productId) {
    event.stopPropagation();
    addToCart(productId, "M"); // Add size Medium by default on grid clicks
}

window.addToCart = function(productId, size) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    // Check duplicates matching both ID and chosen size
    const existingIndex = cart.findIndex(item => item.id === productId && item.size === size);
    
    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.images.front,
            size: size,
            quantity: 1
        });
    }
    
    updateCartUI();
    openCartDrawer();
}

window.removeFromCart = function(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    updateCartUI();
}

window.adjustQuantity = function(productId, size, change) {
    const itemIndex = cart.findIndex(item => item.id === productId && item.size === size);
    if (itemIndex > -1) {
        cart[itemIndex].quantity += change;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        updateCartUI();
    }
}

// 8. DRAWER SLIDE CONTROLS
function openCartDrawer() {
    cartDrawerOverlay.classList.add("active");
    document.body.style.overflow = "hidden"; // Block page scrolling
}

function closeCartDrawer() {
    cartDrawerOverlay.classList.remove("active");
    document.body.style.overflow = ""; // Enable page scrolling
}

openCartBtn.addEventListener("click", openCartDrawer);
cartCloseBtn.addEventListener("click", closeCartDrawer);
cartDrawerOverlay.addEventListener("click", (e) => {
    if (e.target === cartDrawerOverlay) closeCartDrawer();
});

// 9. QUICK VIEW MODAL LOGIC
window.openQuickView = function(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    selectedProductForModal = product;
    selectedSize = "M"; // Reset selection size default
    
    // Set Modal Data
    modalImg.src = product.images.front;
    modalImg.alt = product.title;
    modalTag.textContent = product.category;
    modalTitle.textContent = product.title;
    modalPrice.textContent = `₹${product.price.toLocaleString('en-IN')}`;
    modalDesc.textContent = product.description;
    
    // Set default Medium size styling active
    sizeBtns.forEach(btn => {
        if (btn.getAttribute("data-size") === "M") {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
    
    // Set Click add-to-bag action
    modalAddBtn.onclick = () => {
        addToCart(selectedProductForModal.id, selectedSize);
        closeQuickView();
    };
    
    // Render Modal
    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeQuickView() {
    modalOverlay.classList.remove("active");
    if (!cartDrawerOverlay.classList.contains("active")) {
        document.body.style.overflow = "";
    }
}

modalCloseBtn.addEventListener("click", closeQuickView);
modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeQuickView();
});

// Size selection attachment inside modal
sizeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        sizeBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedSize = btn.getAttribute("data-size");
    });
});

// 10. INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    updateCartUI();
});
