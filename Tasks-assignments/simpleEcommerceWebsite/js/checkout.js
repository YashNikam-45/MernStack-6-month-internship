
function getOrders() {
    return JSON.parse(localStorage.getItem("orders")) || [];
}

document.addEventListener("DOMContentLoaded", function() {

    const checkoutForm = document.getElementById("checkoutForm");

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty, 0
    );

    const totalElement = document.getElementById("checkoutTotal");

    if (totalElement) {
        totalElement.textContent = "Total: ₹" + total;
    }

    if (checkoutForm) {

        checkoutForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const cart = JSON.parse(localStorage.getItem("cart")) || [];

            if (cart.length === 0) {
                document.getElementById("message").textContent =
                    "Your cart is empty.";
                return;
            }

            const orders = getOrders();

            const order = {

                id: Date.now(),

                name: document.getElementById("customerName").value,

                address: document.getElementById("address").value,

                phone: document.getElementById("phone").value,

                items: cart,

                total: total,

                date: new Date().toLocaleString()
            };

            orders.push(order);

            localStorage.setItem("orders", JSON.stringify(orders));

            localStorage.removeItem("cart");

            document.getElementById("message").innerHTML =
                `<div class="alert alert-success">
                    Order placed successfully!
                    <a href="orders.html">View Orders</a>
                </div>`;

            checkoutForm.reset();
        });
    }

    const ordersContainer = document.getElementById("orders");

    if (ordersContainer) {

        const orders = getOrders();

        if (orders.length === 0) {

            ordersContainer.innerHTML = "<p>No orders found.</p>";

        } else {

            ordersContainer.innerHTML = orders.slice().reverse().map(order => `

                <div class="card card-body mb-3">

                    <h5>Order #${order.id}</h5>

                    <p>${order.date}</p>

                    <p>Customer: ${order.name}</p>

                    <ul>
                        ${order.items.map(item =>
                            `<li>${item.name} x ${item.qty}</li>`
                        ).join("")}
                    </ul>

                    <strong>Total: ₹${order.total}</strong>

                </div>

            `).join("");
        }
    }
});