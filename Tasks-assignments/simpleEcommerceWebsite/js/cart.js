
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = document.getElementById("cartCount");

    if (count) {
        count.textContent = getCart().reduce(
            (sum, item) => sum + item.qty, 0
        );
    }
}

function displayCart() {

    const cartItems = document.getElementById("cartItems");

    if (!cartItems) return;

    const cart = getCart();

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {

        cartItems.innerHTML = cart.map(item => `
            <div class="cart-row d-flex justify-content-between align-items-center flex-wrap gap-2">

                <div>
                    <h5>${item.name}</h5>
                    <p>₹${item.price} each</p>
                </div>

                <div>
                    <button class="btn btn-secondary btn-sm"
                        onclick="changeQuantity(${item.id}, -1)">-</button>

                    ${item.qty}

                    <button class="btn btn-secondary btn-sm"
                        onclick="changeQuantity(${item.id}, 1)">+</button>

                    <button class="btn btn-danger btn-sm"
                        onclick="removeItem(${item.id})">Remove</button>
                </div>

                <strong>₹${item.price * item.qty}</strong>

            </div>
        `).join("");
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty, 0
    );

    const totalElement = document.getElementById("total");

    if (totalElement) {
        totalElement.textContent = "Total: ₹" + total;
    }
}

function changeQuantity(id, amount) {

    const cart = getCart();

    const item = cart.find(p => p.id === id);

    if (item) {
        item.qty += amount;
    }

    saveCart(cart.filter(p => p.qty > 0));

    displayCart();
}

function removeItem(id) {

    const cart = getCart().filter(p => p.id !== id);

    saveCart(cart);

    displayCart();
}

document.addEventListener("DOMContentLoaded", function() {
    displayCart();
    updateCartCount();
});