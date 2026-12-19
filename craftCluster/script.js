/* ==========================================
   PIETRA BLOOM - APPLICATION SCRIPT
   ========================================== */

const products = [
    {
        id: 1,
        name: "Imperial Floral Marble Cup Table Top",
        category: "tabletop",
        price: 24999,
        image: "image/tabletop.png",
        tag: "Bespoke Inlay",
        material: "Makrana White Marble, Lapis Lazuli, Malachite",
        artisanHub: "Tajganj Cluster, Agra",
        description: "Pure white Makrana marble coffee table top intricately inlaid with Lapis Lazuli and Malachite in traditional Mughal floral patterns."
    },
    {
        id: 2,
        name: "Royal Pietra Dura Jewellery Box",
        category: "box",
        price: 4800,
        image: "image/jewellery box.png",
        tag: "Handcrafted",
        material: "White Marble, Jasper, Brass Hardware",
        artisanHub: "Gokulpura Workshop, Agra",
        description: "Hand-carved marble jewellery box featuring gemstone mosaic work, velvet-lined interior, and brass latch closure."
    },
    {
        id: 3,
        name: "Lotus Motif Marble Coaster Set (Set of 6)",
        category: "coaster",
        price: 1850,
        image: "image/coaster set.png",
        tag: "Utility Art",
        material: "Polished Marble, Mother of Pearl",
        artisanHub: "Tajganj Cluster, Agra",
        description: "Set of 6 polished marble coasters inlaid with semi-precious stone lotus motifs with protective felt backing."
    },
    {
        id: 4,
        name: "Mughal Garden Gemstone Pendant",
        category: "pendant",
        price: 950,
        image: "image/pendant.png",
        tag: "Wearable Art",
        material: "Marble Chip, Sterling Silver Base",
        artisanHub: "Nai ki Mandi, Agra",
        description: "Exquisite marble pendant framed in sterling silver with multi-colored gemstone mosaic inlay work."
    },
    {
        id: 5,
        name: "Taj Heritage Marble Visiting Card Holder",
        category: "holder",
        price: 1950,
        image: "image/card holder.png",
        tag: "Office Decor",
        material: "White Marble, Coral Inlay",
        artisanHub: "Tajganj Cluster, Agra",
        description: "Sleek carved white marble card holder adorned with delicate vine stone inlay for executive desks."
    },
    {
        id: 6,
        name: "Sovereign Marble Floral Vase",
        category: "vase",
        price: 7400,
        image: "image/vase.png",
        tag: "Masterpiece",
        material: "Makrana Marble, Onyx, Cornelian",
        artisanHub: "Gokulpura Hub, Agra",
        description: "Turned marble decorative urn vase embellished with elaborate floral pietra dura work by Agra master carvers."
    },
    {
        id: 7,
        name: "Octagonal Marble Tea Table Top",
        category: "tabletop",
        price: 18500,
        image: "image/octangle table top green.png",
        tag: "Cluster Special",
        material: "Makrana Marble, Semi-precious Stones",
        artisanHub: "Tajganj Cluster, Agra",
        description: "Octagonal center table top featuring geometric starburst stone inlay patterns sourced directly from Tajganj artisans."
    },
    {
        id: 8,
        name: "Inlaid Gemstone Keepsake Box",
        category: "box",
        price: 3200,
        image: "image/gemstone.png",
        tag: "Gift Edition",
        material: "Carved Marble, Jasper Inlay",
        artisanHub: "Nai ki Mandi, Agra",
        description: "Compact storage box carved from solid stone with lid inlay work of jasper and mother-of-pearl."
    }
];

let cart = [];

const productGrid = document.getElementById('productGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartToggleBtn = document.getElementById('cartToggleBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartCount = document.getElementById('cartCount');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');

const productModal = document.getElementById('productModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalBody = document.getElementById('modalBody');

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupEventListeners();
});

function renderProducts(items) {
    productGrid.innerHTML = '';
    
    if (items.length === 0) {
        productGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">No artifacts found in this category.</p>`;
        return;
    }

    items.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = (e) => {
            if (!e.target.classList.contains('add-to-cart-btn')) {
                openProductModal(product.id);
            }
        };

        card.innerHTML = `
            <div class="product-img-wrapper">
                <span class="product-tag">${product.tag}</span>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-details">
                <h4>${product.name}</h4>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Bag</button>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    modalBody.innerHTML = `
        <div class="modal-product-layout">
            <div class="modal-product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="modal-product-info">
                <span class="badge-sub">${product.tag}</span>
                <h2>${product.name}</h2>
                <div class="modal-price">₹${product.price.toLocaleString('en-IN')}</div>
                <p>${product.description}</p>
                
                <div class="modal-meta-specs">
                    <div><span>Stone Origin:</span> Makrana Pure Marble (Rajasthan/Agra Grade)</div>
                    <div><span>Inlay Minerals:</span> ${product.material}</div>
                    <div><span>Craft Cluster Hub:</span> ${product.artisanHub}</div>
                    <div><span>Authentication:</span> Direct Agra Cluster Certified</div>
                </div>

                <div class="modal-actions">
                    <button class="modal-add-btn" onclick="addToCart(${product.id}); closeProductModal();">Add Artifact to Bag</button>
                </div>
            </div>
        </div>
    `;

    productModal.classList.add('active');
}

function closeProductModal() {
    productModal.classList.remove('active');
}

function setupEventListeners() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            const filterValue = e.target.getAttribute('data-filter');
            if (filterValue === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === filterValue);
                renderProducts(filtered);
            }
        });
    });

    cartToggleBtn.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);

    closeModalBtn.addEventListener('click', closeProductModal);
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            closeProductModal();
        }
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your shopping bag is empty.');
            return;
        }
        alert('Thank you for supporting Agra Handicraft Artisans! Secure checkout gateway initialized.');
        cart = [];
        updateCartUI();
        toggleCart();
    });
}

function toggleCart() {
    cartDrawer.classList.toggle('open');
    cartOverlay.classList.toggle('active');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    
    cartToggleBtn.style.transform = 'scale(1.2)';
    setTimeout(() => cartToggleBtn.style.transform = 'scale(1)', 300);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-cart-msg">Your bag is currently empty.</p>`;
        cartCount.textContent = '0';
        cartTotalPrice.textContent = '₹0';
        return;
    }

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;

        const itemRow = document.createElement('div');
        itemRow.className = 'cart-item-row';
        itemRow.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h5>${item.name}</h5>
                <p>₹${item.price.toLocaleString('en-IN')} × ${item.quantity}</p>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-trash-can"></i></button>
        `;
        cartItemsContainer.appendChild(itemRow);
    });

    cartCount.textContent = totalItems;
    cartTotalPrice.textContent = `₹${totalPrice.toLocaleString('en-IN')}`;
}