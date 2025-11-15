let cart = [];
function addToCart(product) {
    cart.push(product);
    alert(product.name + " added to cart!");
    renderCart();
}
function renderCart() {
    const container = document.getElementById('cart-items');
    if (!container) return;
    container.innerHTML = '';
    cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.innerHTML = item.name + " - $" + item.price + 
        ' <button onclick="removeItem(' + index + ')">Remove</button>';
        container.appendChild(div);
    });
}
function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
}
function checkout() {
    if(cart.length === 0) alert("Cart is empty!");
    else alert("Checkout demo: Total $" + cart.reduce((a,b)=>a+b.price,0));
}
