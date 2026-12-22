
let cartItems = 0;
let total = 0;

function addToCart(name, price) {
    cartItems++;
    total += price;

    document.getElementById("cart").innerText =
        `Cart: ${cartItems} items | Total: ₹${total}`;

    alert(name + " added to cart!");
}

document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("message").innerText =
        "Your booking request has been received!";

    this.reset();
});