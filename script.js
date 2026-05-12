// ==========================
// ADD TO CART
// ==========================

let cartButtons =
document.querySelectorAll(".product-card button");

cartButtons.forEach(function(button){

    button.addEventListener("click", function(){

        let productCard =
        button.parentElement;

        let productName =
        productCard.querySelector("h3").innerText;

        let productPrice =
        productCard.querySelector("p").innerText;

        let productImage =
        productCard.querySelector("img").src;

        // Product Object
        let product = {

            name: productName,
            price: productPrice,
            image: productImage

        };

        // Existing Cart
        let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

        // Add Product
        cart.push(product);

        // Save
        localStorage.setItem("cart",
        JSON.stringify(cart));

        alert("Item Added To Cart");

    });

});


// ==========================
// DISPLAY CART ITEMS
// ==========================

let cartContainer =
document.querySelector(".cart-items");

if(cartContainer){

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    if(cart.length === 0){

        cartContainer.innerHTML =
        "<h2>Your Cart Is Empty</h2>";

    }
    else{

        cart.forEach(function(product, index){

            cartContainer.innerHTML += `

            <div class="cart-item">

                <img src="${product.image}">

                <div class="cart-details">

                    <h3>${product.name}</h3>

                    <p>${product.price}</p>

                </div>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>

            `;

        });

    }

}


// ==========================
// REMOVE ITEM
// ==========================

function removeItem(index){

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart",
    JSON.stringify(cart));

    location.reload();

}