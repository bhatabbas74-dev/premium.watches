let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({name, price});
    total += price;
    displayCart();
}

function displayCart() {
    let cartList = document.getElementById("cart");
    cartList.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.name + " - " + item.price + " PKR";
        cartList.appendChild(li);
    });

    document.getElementById("total").innerText = "Total: " + total + " PKR";
}

function placeOrder() {
    if(cart.length === 0){
        alert("Cart is empty!");
        return;
    }

    alert("Order Placed Successfully! We will contact you soon.");

    cart = [];
    total = 0;
    displayCart();
}