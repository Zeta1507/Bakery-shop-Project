// =====================
//  CART.JS — Shared cart logic for Delicious Bakery
// =====================

function getCart() {
    return JSON.parse(localStorage.getItem('bakery_cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('bakery_cart', JSON.stringify(cart));
    updateCartBadge();
}

function addToCart(name, price, img) {
    let cart = getCart();
    let existing = cart.find(i => i.name === name);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name, price: Number(price), img, qty: 1 });
    }
    saveCart(cart);
    showToast(`"${name}" added to cart!`);
}

function updateCartBadge() {
    let cart = getCart();
    let total = cart.reduce((sum, i) => sum + i.qty, 0);
    let badge = document.getElementById('cart-badge');
    if (badge) {
        badge.textContent = total;
        badge.style.display = total > 0 ? 'flex' : 'none';
    }
}

function showToast(msg) {
    let existing = document.getElementById('cart-toast');
    if (existing) existing.remove();
    let toast = document.createElement('div');
    toast.id = 'cart-toast';
    toast.textContent = msg;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #b65a3a;
        color: white;
        padding: 14px 22px;
        border-radius: 12px;
        font-size: 15px;
        font-family: Arial, sans-serif;
        box-shadow: 0 6px 20px rgba(0,0,0,0.25);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

// ---- MODAL ----
function openModal(name, price, img) {
    let modal = document.getElementById('product-modal');
    if (!modal) return;
    document.getElementById('modal-img').src = img;
    document.getElementById('modal-name').textContent = name;
    document.getElementById('modal-price').textContent = '₹' + price;
    document.getElementById('modal-qty').value = 1;
    modal.dataset.name = name;
    modal.dataset.price = price;
    modal.dataset.img = img;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    let modal = document.getElementById('product-modal');
    if (modal) modal.style.display = 'none';
    document.body.style.overflow = '';
}

function modalAddToCart() {
    let modal = document.getElementById('product-modal');
    let qty = parseInt(document.getElementById('modal-qty').value) || 1;
    let name = modal.dataset.name;
    let price = Number(modal.dataset.price);
    let img = modal.dataset.img;

    let cart = getCart();
    let existing = cart.find(i => i.name === name);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ name, price, img, qty });
    }
    saveCart(cart);
    showToast(`"${name}" x${qty} added to cart!`);
    closeModal();
}

// Init badge on page load
document.addEventListener('DOMContentLoaded', updateCartBadge);

// Close modal on outside click
document.addEventListener('click', function(e) {
    let modal = document.getElementById('product-modal');
    if (modal && e.target === modal) closeModal();
});
