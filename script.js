// Mock Data
const products = [
    {
        id: 1,
        name: "Kanchipuram Silk Saree",
        category: "Silk",
        price: 15000,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1974&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Banarasi Red Wedding Saree",
        category: "Silk",
        price: 22000,
        image: "https://images.unsplash.com/photo-1610189012906-47833a9254cc?q=80&w=1974&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Lightweight Cotton Saree",
        category: "Cotton",
        price: 2500,
        image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=1974&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Royal Georgette Print",
        category: "Georgette",
        price: 4500,
        image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=1974&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Designer Party Wear",
        category: "Designer",
        price: 8500,
        image: "https://images.unsplash.com/photo-1621644827110-333e1430045c?q=80&w=1974&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "Mysore Silk Delight",
        category: "Silk",
        price: 12000,
        image: "https://images.unsplash.com/photo-1583391733975-f558fb6f5358?q=80&w=1974&auto=format&fit=crop"
    }
];

// State
let cart = [];
let isLoggedIn = false;
let userDetails = { username: '' };

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Inject mock products
    renderProducts('all');
});

// Render Products
function renderProducts(filter) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = '';

    // Update active filter button
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    // Find button that triggered this or default all
    // Simplified trigger logic for button styling
    const activeBtn = Array.from(buttons).find(b => b.textContent.includes(filter)) || buttons[0];
    if (filter !== 'all') {
        // Manual loop to highlight correct button based on text
        buttons.forEach(b => {
            if (b.textContent.trim() === filter) b.classList.add('active');
        });
    } else {
        buttons[0].classList.add('active');
    }

    const filtered = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <span class="product-cat">${product.category}</span>
                <span class="product-price">₹${product.price.toLocaleString()}</span>
                <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterProducts(category) {
    renderProducts(category);
}

// Navigation
function showSection(sectionId) {
    document.querySelectorAll('main > section').forEach(s => s.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    window.scrollTo(0, 0);
}

// Cart Logic
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCartUI();
    // Open cart to show user
    document.getElementById('cartSidebar').classList.add('open');
    document.getElementById('cartOverlay').classList.add('open');
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function adjustQty(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) removeFromCart(id);
        else updateCartUI();
    }
}

function updateCartUI() {
    const container = document.getElementById('cartItems');
    const countBadge = document.getElementById('cartCount');
    const totalEl = document.getElementById('cartTotal');

    // Count
    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
    countBadge.textContent = totalItems;

    // Items
    container.innerHTML = '';
    let totalAmount = 0;

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
    } else {
        cart.forEach(item => {
            totalAmount += item.price * item.qty;
            const div = document.createElement('div');
            div.classList.add('cart-item');
            div.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <span class="item-price">₹${(item.price * item.qty).toLocaleString()}</span>
                    <div class="item-controls">
                        <button class="qty-btn" onclick="adjustQty(${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="adjustQty(${item.id}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            `;
            container.appendChild(div);
        });
    }

    totalEl.textContent = '₹' + totalAmount.toLocaleString();
}

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('open');
    document.getElementById('cartOverlay').classList.toggle('open');
}

// Auth Logic
function openLoginModal() {
    if (isLoggedIn) {
        // Logout
        isLoggedIn = false;
        document.getElementById('userLabel').textContent = 'Login';
        alert('Logged out successfully');
    } else {
        document.getElementById('loginModal').classList.add('open');
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('open');
}

function handleLogin(e) {
    e.preventDefault();
    const user = document.getElementById('username').value;
    // Mock login success
    isLoggedIn = true;
    userDetails.username = user;
    document.getElementById('userLabel').textContent = user;
    closeModal('loginModal');
    // alert('Welcome ' + user);
}

// Checkout & PDF
function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    if (!isLoggedIn) {
        alert('Please login to checkout');
        openLoginModal();
        return;
    }

    // Populate summary in checkout modal
    const summaryList = document.getElementById('orderSummaryList');
    summaryList.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.justifyContent = 'space-between';
        row.style.marginBottom = '5px';
        row.style.fontSize = '0.9rem';
        row.innerHTML = `
            <span>${item.name} x${item.qty}</span>
            <span>₹${(item.price * item.qty).toLocaleString()}</span>
        `;
        summaryList.appendChild(row);
        total += item.price * item.qty;
    });

    document.getElementById('modalTotal').textContent = '₹' + total.toLocaleString();

    closeModal('cartSidebar'); // Close sidebar
    document.getElementById('checkoutModal').classList.add('open');
}

async function generateBill(e) {
    e.preventDefault();

    const name = document.getElementById('billingName').value;
    const phone = document.getElementById('billingPhone').value;
    const address = document.getElementById('billingAddress').value;

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Branding
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(139, 0, 0); // Deep Red
    doc.text("Royal Weaves", 105, 20, null, null, "center");

    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("INVOICE", 105, 30, null, null, "center");

    // Customer Details
    doc.setFontSize(10);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 15, 45);
    doc.text(`Customer Name: ${name}`, 15, 52);
    doc.text(`Phone: ${phone}`, 15, 59);
    doc.text(`Address: ${address}`, 15, 66);

    // Table Header
    let yPos = 80;
    doc.setDrawColor(200);
    doc.line(15, yPos, 195, yPos);
    yPos += 7;
    doc.setFont("helvetica", "bold");
    doc.text("Item", 15, yPos);
    doc.text("Qty", 120, yPos);
    doc.text("Price", 150, yPos);
    doc.text("Total", 175, yPos);
    yPos += 3;
    doc.line(15, yPos, 195, yPos);

    // Items
    yPos += 10;
    doc.setFont("helvetica", "normal");
    let grandTotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        grandTotal += itemTotal;

        doc.text(item.name.substring(0, 40), 15, yPos);
        doc.text(item.qty.toString(), 125, yPos);
        doc.text(item.price.toString(), 150, yPos);
        doc.text(itemTotal.toString(), 175, yPos);

        yPos += 10;
    });

    // Total
    yPos += 5;
    doc.line(15, yPos, 195, yPos);
    yPos += 10;
    doc.setFont("helvetica", "bold");
    doc.text(`Grand Total: Rs. ${grandTotal.toLocaleString()}`, 140, yPos);

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(100);
    doc.text("Thank you for shopping with Royal Weaves!", 105, 280, null, null, "center");

    // Save
    doc.save("RoyalWeaves_Bill.pdf");

    alert('Order Placed Successfully! Bill Downloaded.');

    // Reset
    cart = [];
    updateCartUI();
    closeModal('checkoutModal');
    document.getElementById('checkoutForm').reset();
    document.getElementById('cartOverlay').classList.remove('open');
    showSection('home');
}
