document.addEventListener("DOMContentLoaded", function() {
document.getElementById("home").addEventListener("click",function(){
    document.getElementById("home-sec").scrollIntoView({behavior:"smooth"})
})

document.getElementById("scrollToSection1").addEventListener("click",function(){
    document.getElementById("section1").scrollIntoView({behavior:"smooth"});
});

document.getElementById("scrollToSection2").addEventListener("click",function(){
    document.getElementById("section2").scrollIntoView({behavior:"smooth"});
});

document.getElementById("scrollToSection3").addEventListener("click",function(){
    document.getElementById("section3").scrollIntoView({behavior:"smooth"});
});

// let count = 0;
// document.querySelectorAll(".btn").forEach(button =>{
//     button.addEventListener("click",function(){
//         count++;
//         document.getElementById("cartCount").textContent=count;
//     });
// });



document.getElementById("scrollToSection1").addEventListener("click", function(event) {
    event.preventDefault();  // Stop auto-refresh
    console.log("Button clicked without refresh!");
});

document.getElementById("scrollToSection2").addEventListener("click", function(event) {
    event.preventDefault();  // Stop auto-refresh
    console.log("Button clicked without refresh!");
});

document.getElementById("scrollToSection3").addEventListener("click", function(event) {
    event.preventDefault();  // Stop auto-refresh
    console.log("Button clicked without refresh!");
});

document.getElementById("home").addEventListener("click", function(event) {
    event.preventDefault();  // Stop auto-refresh
    console.log("Button clicked without refresh!");
});

// document.getElementById("addToCart").addEventListener("click", function(event) {
//     event.preventDefault();  // Stop auto-refresh
//     console.log("Button clicked without refresh!");
// });

document.getElementById("loginPage").addEventListener("click", function(event) {
    event.preventDefault();  // Stop auto-refresh
    console.log("Button clicked without refresh!");
});

document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", function(event) {
        event.preventDefault();  // Stop auto-refresh
        console.log("Button Clicked Without Refresh");
    });
});



const cartIcon = document.querySelector("#cart-icon");
const cart = document.querySelector(".side-cart");
const cartClose = document.querySelector("#cart-close");

cartIcon.addEventListener("click", () => cart.classList.add("active"));
cartClose.addEventListener("click", () => cart.classList.remove("active"));








    
const addCartButtons = document.querySelectorAll(".add-cart");
addCartButtons.forEach(button =>{
    button.addEventListener("click",event =>{
        const productBox = event.target.closest(".product-box");
        addToCart(productBox);
        
    });
});
const cartContent = document.querySelector(".cart-content");
const addToCart = productBox =>{
    const productImgSrc = productBox.querySelector("img").src;
    const productTitle = productBox.querySelector(".product-title").textContent;
    const productPrice = productBox.querySelector(".price").textContent;

    const cartItems = cartContent.querySelectorAll(".cart-product-title");
    for (let item of cartItems){
        if(item.textContent === productTitle){
            alert`This item is already added to cart `;
            return;
        }
    }

    const cartBox = document.createElement("div");
    cartBox.classList.add("cart-box");
    cartBox.innerHTML = `
         <img class="cart-img" src="${productImgSrc}" alt="">
              <div class="cart-details">
                  <h2 class="cart-product-title">${productTitle}</h2>
                  <span class="cart-price">${productPrice}</span>
                  <div class="cart-quantity">
                      <button id="decrement">-</button>
                      <span class="number">1</span>
                      <button id="increment">+</button>
                  </div>
              </div>
              <i class="fa-solid fa-trash cart-remove"></i>
    
    `;
    cartContent.appendChild(cartBox);

    cartBox.querySelector(".cart-remove").addEventListener("click",()=>{
        cartBox.remove();

        updateCartCount(-1);

        updateTotalPrice();
    });

    cartBox.querySelector(".cart-quantity").addEventListener("click",event=>{
        const numberElement = cartBox.querySelector(".number");
        const decrementButton = cartBox.querySelector("#decrement");
        let quantity = numberElement.textContent;

        if(event.target.id === "decrement" && quantity > 1){
            quantity--;
            if(quantity === 1){
                decrementButton.style.color = "#999";
            }
        }else if(event.target.id === "increment"){
            quantity++;
            decrementButton.style.color = "#333";
        }

        numberElement.textContent = quantity;

        updateTotalPrice();
        
    });

    updateCartCount(1);

    updateTotalPrice();
    
};

const updateTotalPrice = ()=>{
    const totalPriceElement = document.querySelector(".total-price");
    const cartBoxes = cartContent.querySelectorAll(".cart-box");
    let total = 0;
    cartBoxes.forEach(cartBox=>{
        const priceElement = cartBox.querySelector(".cart-price");
        const quantityElement = cartBox.querySelector(".number");
        const price = priceElement.textContent.replace("$","");
        const quantity = quantityElement.textContent;
        total += price * quantity;
    });
    totalPriceElement.textContent = `$${total}`;
};

let cartItemCount = 0;
const updateCartCount = change =>{
    const cartItemCountBadge = document.querySelector(".cart-item-count");
    cartItemCount += change;
    if(cartItemCount > 0){
        cartItemCountBadge.style.visibility = "visible";
        cartItemCountBadge.textContent = cartItemCount;
    }else{
            cartItemCountBadge.style.visibility = "hidden";
            cartItemCountBadge.textContent = ""; 
        }
    
}
















































});