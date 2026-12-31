
function displayAdminProducts() {

    const container = document.getElementById("adminProducts");

    container.innerHTML = getProducts().map(product => `

        <div class="cart-row d-flex justify-content-between align-items-center">

            <span>
                ${product.name} - ₹${product.price}
            </span>

            <button class="btn btn-danger btn-sm"
                onclick="deleteProduct(${product.id})">
                Delete
            </button>

        </div>

    `).join("");
}

function deleteProduct(id) {

    const products = getProducts().filter(p => p.id !== id);

    saveProducts(products);

    displayAdminProducts();
}

document.addEventListener("DOMContentLoaded", function() {

    const productForm = document.getElementById("productForm");

    if (!productForm) return;

    displayAdminProducts();

    productForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const products = getProducts();

        const product = {

            id: Date.now(),

            name: document.getElementById("pname").value,

            price: Number(document.getElementById("price").value),

            category: document.getElementById("pcategory").value,

            image: document.getElementById("pimage").value ||
                "https://placehold.co/600x400?text=Product"
        };

        products.push(product);

        saveProducts(products);

        productForm.reset();

        displayAdminProducts();
    });
});