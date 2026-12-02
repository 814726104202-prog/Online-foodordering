let total = 0;
let cart = [];

function addToCart(name, price) {

    let item = cart.find(food => food.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    total += price;

    displayCart();
}

function displayCart() {

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach(function(item) {

        let li = document.createElement("li");

        li.textContent =
            item.name + " × " + item.quantity +
            " = ₹" + (item.price * item.quantity);

        cartItems.appendChild(li);

    });

    document.getElementById("total").textContent = total;
}

function placeOrder() {

    if (cart.length === 0) {

        alert("Please add food items to your cart!");

    } else {

        alert(
            "Order Placed Successfully!\n" +
            "Total Amount: ₹" + total
        );

        cart = [];
        total = 0;

        displayCart();
    }
}
