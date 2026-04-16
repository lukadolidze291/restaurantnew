
function isAuth() {
    return Cookies.get("user");
}

function goToAuth() {
    if (isAuth()) {
        window.location.href = "profile.html";
    } else {
        window.location.href = "account.html";
    }
}


function updateAuthBtn() {
    const btn = document.getElementById("authBtn");
    if (!btn) return;

    const token = isAuth();
    if (token) {
        fetch("https://api.everrest.educata.dev/auth", {
            method: "GET",
            headers: {
                accept: "application/json",
                Authorization: `Bearer ${token}`
            }
        })
        .then(r => r.json())
        .then(data => {
            if (data.firstName) {
                btn.innerHTML = `<span class="user-avatar">${data.firstName[0]}${data.lastName[0]}</span> ${data.firstName} ${data.lastName}`;
            } else {
                btn.textContent = "👤 Profile";
            }
            btn.classList.add("logged-in");
        })
        .catch(() => { btn.textContent = "👤 Profile"; });
    } else {
        btn.textContent = "🔑 Login / Register";
        btn.classList.remove("logged-in");
    }
}

updateAuthBtn();


let section = document.querySelector("section");
let ul = document.getElementById("categoryList");

fetch("https://restaurant.stepprojects.ge/api/Categories/GetAll")
    .then(r => r.json())
    .then(data => data.forEach(item =>
        ul.innerHTML += `<li onclick="changeCategory(${item.id})">${item.name}</li>`
    ));

function changeCategory(id) {
    section.innerHTML = "";
    fetch(`https://restaurant.stepprojects.ge/api/Categories/GetCategory/${id}`)
        .then(r => r.json())
        .then(data => data.products.forEach(item => section.innerHTML += card(item)));
}


function allProducts() {
    section.innerHTML = "";
    fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
        .then(r => r.json())
        .then(data => data.forEach(item => section.innerHTML += card(item)));
}

allProducts();

function card(item) {
    return `<div class="card">
        <img src="${item.image}" alt="">
        <h2>${item.name}</h2>
        <p>Price: ${item.price}₾</p>
        <button onclick="addToCart(${item.id}, ${item.price})">ADD TO CART</button>
        <button onclick="gotoDetails(${item.id})">View More</button>
    </div>`;
}

function gotoDetails(id) {
    sessionStorage.setItem("foodId", id);
    window.location.href = "details.html";
}


function addToCart(id, fasi) {
    if (!isAuth()) {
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
                })
                .then(r => r.text())
                .then(() => alert(`Quantity updated: ${napovni.quantity}`));
            } else {
                fetch("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
                    method: "POST",
                    headers: { accept: "text/plain", "Content-Type": "application/json" },
                    body: JSON.stringify(info)
                })
                .then(r => r.json())
                .then(() => alert("Product added to cart!"));
            }
        });
}


let spiceSlider = document.querySelector("#sicxare");
if (spiceSlider) {
    spiceSlider.addEventListener("input", () => {
        let v = spiceSlider.value;
        document.getElementById("spiceValue").textContent = v == -1 ? "All" : v;
    });
}

function filter() {
    let veg   = document.querySelector("#vegetarian").checked;
    let nuts  = document.querySelector("#nuts").checked;
    let spice = document.querySelector("#sicxare").value;

    let vegValue   = veg   ? true : "";
    let nutsValue  = nuts  ? true : "";
    let spiceValue = spice == -1 ? "" : spice;

    fetch(`https://restaurant.stepprojects.ge/api/Products/GetFiltered?vegeterian=${vegValue}&nuts=${nutsValue}&spiciness=${spiceValue}`)
        .then(r => r.json())
        .then(data => {
            section.innerHTML = "";
            data.forEach(item => section.innerHTML += card(item));
        });
}
