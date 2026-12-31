
const defaultProducts = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        category: "Electronics",
        image: "https://placehold.co/600x400?text=Headphones"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2199,
        category: "Electronics",
        image: "https://placehold.co/600x400?text=Smart+Watch"
    },
    {
        id: 3,
        name: "T-Shirt",
        price: 599,
        category: "Fashion",
        image: "https://placehold.co/600x400?text=T-Shirt"
    },
    {
        id: 4,
        name: "Backpack",
        price: 999,
        category: "Fashion",
        image: "https://placehold.co/600x400?text=Backpack"
    },
    {
        id: 5,
        name: "Desk Lamp",
        price: 799,
        category: "Home",
        image: "https://placehold.co/600x400?text=Desk+Lamp"
    }
];

function getProducts() {
    return JSON.parse(localStorage.getItem("products"))
        || defaultProducts;
}

function saveProducts(products) {
    localStorage.setItem("products", JSON.stringify(products));
}

function money(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
}

function displayProducts(container, products) {
    container.innerHTML = "";

    if (products.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    products.forEach(product => {
        container.innerHTML += `
            <div class="col-md-4">
                <div class="card product-card shadow-sm">

                    <img src="${product.image}"
                        class="card-img-top product-img"
                        alt="${product.name}">

                    <div class="card-body">

                        <h5>${product.name}</h5>

                        <p>${product.category}</p>

                        <p class="price">
                            ${money(product.price)}
                        </p>

                        <button class="btn btn-primary"
                            onclick="addToCart(${product.id})">
                            Add to Cart
                        </button>

                    </div>
                </div>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = getProducts().find(p => p.id === id);

    if (!product) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const item = cart.find(p => p.id === id);

    if (item) {
        item.qty++;
    } else {
        cart.push({...product, qty: 1});
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart!");
}

document.addEventListener("DOMContentLoaded", function() {

    const productList = document.getElementById("productList");

    if (productList) {

        function filterProducts() {

            const search = document.getElementById("search")
                .value.toLowerCase();

            const category = document.getElementById("category").value;

            const filtered = getProducts().filter(product => {

                return product.name.toLowerCase().includes(search)
                    && (category === "All" ||
                    product.category === category);
            });

            displayProducts(productList, filtered);
        }

        document.getElementById("search")
            .addEventListener("input", filterProducts);

        document.getElementById("category")
            .addEventListener("change", filterProducts);

        filterProducts();
    }

    const featured = document.getElementById("featuredProducts");

    if (featured) {
        displayProducts(featured, getProducts().slice(0, 3));
    }
});