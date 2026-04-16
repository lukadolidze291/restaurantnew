let foodId    = sessionStorage.getItem("foodId");
let container = document.getElementById("details");

fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
.then(res => res.json())
.then(data => {
    let product = data.find(item => item.id == foodId);
    if (!product) { container.innerHTML = "<p>Product not found.</p>"; return; }

    container.innerHTML = `
        <div class="box">
            <img src="${product.image}" alt="">
            <div class="info">
                <div>
                    <h2>${product.name}</h2>
                    <p>${product.description || "Authentic Italian flavor 🍝"}</p>
                    <p class="price">${product.price}₾</p>
                </div>
                <button class="btn" onclick="addToCart(${product.id}, ${product.price})">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
});

function addToCart(id, fasi) {
    const token = Cookies.get("user");
    if (!token) {
        if (confirm("You need to login to add items to cart.\nGo to Login / Register?")) {
           window.location.href = "account.html";
        }
        return;
    }

    let info = { quantity: 1, price: fasi, productId: id };

    fetch("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
        .then(r => r.json())
        .then(data => {
            let napovni = data.find(cartItem => cartItem.product.id == id);
            if (napovni) {
                napovni.quantity++;
                fetch("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
                    method: "PUT",
                    headers: { accept: "*/*", "Content-Type": "application/json" },
                    body: JSON.stringify({ quantity: napovni.quantity, price: fasi, productId: id })
                }).then(() => alert(`Quantity updated: ${napovni.quantity}`));
            } else {
                fetch("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
                    method: "POST",
                    headers: { accept: "text/plain", "Content-Type": "application/json" },
                    body: JSON.stringify(info)
                }).then(() => alert("Product added to cart!"));
            }
        });
}
