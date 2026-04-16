function isAuth(){
    return Cookies.get("user")
}



let ul = document.querySelector("#list")


function allBasket() {
    ul.innerHTML = ""

    fetch("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
        .then(res => res.json())
        .then(data => {

            
            data.forEach(item => {
                ul.innerHTML += list(item)
            })

          
            let total = data
                .map(item => item.price * item.quantity)
                .reduce((x, y) => x + y, 0)

            document.getElementById("total").textContent = total
        })
}





function decrease(q, id, price) {
    if(q <= 1) return

    q--

    fetch("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
        method: "PUT",
        headers: {
            accept: "*/*",
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            quantity: q,
            price: price,
            productId: id
        })
    }).then(() => allBasket())
}



function removeItem(id) {
    fetch(`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/${id}`, {
        method: "DELETE"
    }).then(() => allBasket())
}



allBasket()

function list(item) {
    return `<li>
            <img src="${item.product.image}" alt="">
            <h4>${item.product.name}</h4>
           <h4>
    <button onclick="increase(${item.quantity}, ${item.product.id}, ${item.price})">+</button>
    ${item.quantity}
    <button onclick="decrease(${item.quantity}, ${item.product.id}, ${item.price})">-</button>
</h4>

<button onclick="removeItem(${item.product.id})">X</button>
            <h4>${item.price} ლარი</h4>
            <h4>${item.price * item.quantity} ლარი</h4>
            
        </li>`
}


function increase(raodenoba, id, fasi) {
    raodenoba++
    let info = {
        quantity: raodenoba,
        price: fasi,
        productId: id
    }

    fetch("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
        method: "PUT",
        headers: {
            accept: "*/*",
            "Content-Type": "application/json"
        },
        body: JSON.stringify(info)
    }).then(pasuxi => pasuxi.text())
        .then(data => allBasket())
}





