
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        console.log(entry)
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
        else {
            entry.target.classList.remove('show');
        }
    });
});


const hiddenElements = document.querySelectorAll('.container');
hiddenElements.forEach((el) => observer.observe(el));





function showHamBar(){
    const hambar = document.querySelector('.hambar');
    hambar.style.display = 'flex';
}

function hideHamBar(){
    const hambar = document.querySelector('.hambar');
    hambar.style.display = 'none';
}

function location1(){
    const iframe = document.querySelector('.map iframe');
    iframe.src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.1523195203954!2d106.85822707589762!3d-6.110184659926181!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a1fd3f57fad8b%3A0x77ef00d231baef!2sStrike.Sport.Fishing!5e0!3m2!1sen!2sid!4v1719478091781!5m2!1sen!2sid";
}

function location2(){
    const iframe = document.querySelector('.map iframe');
    iframe.src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.044731514562!2d106.59372847589925!3d-6.257838161269778!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fd028ee39c9f%3A0x33b22ee2c047e076!2sBonang%20Spot%20Fishing!5e0!3m2!1sen!2sid!4v1719488088436!5m2!1sen!2sid";
}

function location3(){
    const iframe = document.querySelector('.map iframe');
    iframe.src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.1322134893353!2d106.60982137590058!3d-6.376928562379292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69e31adb34f147%3A0xd98e6082d210e83f!2sCichlid%20Fishing%20Spot!5e0!3m2!1sen!2sid!4v1719489360942!5m2!1sen!2sid";
}

function location4(){
    const iframe = document.querySelector('.map iframe');
    iframe.src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.1718297934476!2d106.9046192758976!3d-6.107551859902554!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a1f8be2e89107%3A0x46d27666e7b03844!2sDermaga%20Kresek!5e0!3m2!1sen!2sid!4v1719489448660!5m2!1sen!2sid";
}






let toastBox = document.getElementById('toast-box');



function showToast(){
    let toast = document.createElement('div');
    toast.classList.add('toast');
    toast.innerHTML = '<span class="material-symbols-outlined" id="check">task_alt</span> Successfully added item to cart';
    toastBox.appendChild(toast);


    setTimeout(() => {
        toast.classList.add('toast-remove'); 
        toast.addEventListener('animationend', () => {
            toast.remove(); 
        });
    }, 2000);


}




let iconCart = document.querySelector('.material-symbols-outlined');
let body = document.querySelector('body');
let closer = document.querySelector('.close');
let listProductHTML = document.querySelector('.products');

let cartQuantity = document.getElementById('quantity-cart');


let listCartHTML = document.querySelector('.list-cart');

let listCheckoutHTML = document.querySelector('.list-checkout');


// let checkouts = [];


let checkoutButton = document.querySelector('.checkout');
let listProduct = [];
let carts = [];


let bodyCheckout = document.querySelector('.body-checkout');
let iconX = document.getElementById('x-icon');


checkoutButton.addEventListener('click', () => {
    bodyCheckout.style.display = 'flex';
    body.classList.toggle('showCart')
})


iconX.addEventListener('click', () => {
    bodyCheckout.style.display = 'none';
})


iconCart.addEventListener('click', () => {
    body.classList.toggle('showCart')
})


closer.addEventListener('click', () => {
    body.classList.toggle('showCart')
})


function successPay(){
    bodyCheckout.style.display = 'none';
    alert('Thank You For Your Purchase!');
}

function cancel(){
    bodyCheckout.style.display = 'none';
}

const addDatatoHTML = () => {
    listProductHTML.innerHTML = '';
    if(listProduct.length > 0){
        listProduct.forEach(product => {
            let newProduct = document.createElement('div');
            newProduct.classList.add('product');
            newProduct.dataset.id = product.id;
            newProduct.innerHTML = `
                
                <div class="top-product">
                    <img src="${product.image}" alt="">
                    <h2>${product.name}</h2>
                    <p>$${product.price}</p>
                </div>
               
                <div class="bottom-product">
                    <button class="add-to-cart" onclick="showToast()">Add to Cart</button>
                </div>
            `;
            listProductHTML.appendChild(newProduct);

        })
    }
}


listProductHTML.addEventListener('click', (event)=>{
    let clickPosititon = event.target;
    if(clickPosititon.classList.contains('add-to-cart')){
        let product_id = clickPosititon.parentElement.parentElement.dataset.id;
        addToCart(product_id);
    }
})

// idx = posisi item di cart 





const addToCart = (product_id) =>{

    let idx = carts.findIndex((value) => value.productid == product_id); 
    // kalo cart kosong
    if(carts.length<=0){
        carts = [{
            productid: product_id,
            quantity: 1
        }]
    }
    // kalo barang yang mau ditambahin blm ada
    else if(idx < 0) {
        carts.push({
            productid: product_id,
            quantity: 1
        });
    }
    // kalo barangnya ud ada
    else {
        carts[idx].quantity += 1;
    }
    console.log(carts);
    addCartToHTML();
    addToCheckoutHTML();
}




const addCartToHTML = () => {
    listCartHTML.innerHTML = '';
    let total = 0;
    if(carts.length > 0){
        carts.forEach(cart => {
            total += cart.quantity;
            let newCart = document.createElement('div');
 
            newCart.classList.add('item');

            newCart.dataset.id = cart.productid;

            let idx = listProduct.findIndex((value) => value.id == cart.productid);
            let info = listProduct[idx];
            newCart.innerHTML = `
                <div class="image">
                    <img src="${info.image}">
                </div>

                <div class="name">
                    ${info.name}
                </div>

                <div class="totalPrice">
                    $${info.price * cart.quantity}
                </div>

                <div class="quantity">
                    <span class="minus">-</span>
                    <span>${cart.quantity}</span>
                    <span class="plus">+</span>
                </div>
            `;

            listCartHTML.appendChild(newCart)
        })
    }

    cartQuantity.innerHTML = total;

}

let showPrices = document.querySelector('.total-prices');
let showDelivery = document.querySelector('.delivery-option');
let showPayment = document.querySelector('.payment-option');
let buttonPay = document.querySelector('.button-pay');
let buttonCancel = document.querySelector('.button-cancel');
let showSatis = document.querySelector('.satis-option');


const addToCheckoutHTML = () => {
    listCheckoutHTML.innerHTML = '';
    let total_prices = 0;
    if(carts.length > 0){
        carts.forEach(cart => {
           
            let newCheckout = document.createElement('div');
 
            newCheckout.classList.add('cart-checkout');

            newCheckout.dataset.id = cart.productid;

            let idx = listProduct.findIndex((value) => value.id == cart.productid);
            let info = listProduct[idx]; 
            total_prices = total_prices + (info.price * cart.quantity);
            newCheckout.innerHTML = `
                <div class="image">
                    <img src="${info.image}">
                </div>

                <div class="name">
                    ${info.name}
                </div>

                <div class="quantity">
                <span>${cart.quantity}</span>
                </div> 

                <div class="totalPrice">
                $${info.price * cart.quantity}
                </div>
            `;
            
            listCheckoutHTML.appendChild(newCheckout)
        })
    }
    showPrices.innerHTML = `Total Prices : <span id="price_tag">$${total_prices}</span> `;
    showDelivery.innerHTML = `<h3>Delivery</h3>
                            <img src="../Asset/express.png">`      ;
    showPayment.innerHTML = `<h3>Payment</h3>
                            <img src="../Asset/cod-logo.png">`;


    showSatis.innerHTML = `
            <h3>Satisfaction</h3>
            <img src="../Asset/satisfaction.png">
            `;                 
    buttonPay.innerHTML = `<button id="pay-now" onclick="successPay()">Order Now</button>`;
    buttonCancel.innerHTML = `<button id="cancel" onclick="cancel()">Cancel</button>`;
}



// pas klick + -
listCartHTML.addEventListener('click', (event) => {
    let clickPosititon = event.target;

    if(clickPosititon.classList.contains('plus') || clickPosititon.classList.contains('minus')){
       

        
        let product_id = clickPosititon.parentElement.parentElement.dataset.id;
        // console.log(product_id);
        let type = 'minus';
        if(clickPosititon.classList.contains('plus')){
            type = 'plus';
        }
        changeQuantity(product_id,type);
    }
})

const changeQuantity = (product_id,type) =>{
    let idx = carts.findIndex((value) => value.productid == product_id);
    if(idx >= 0){
        switch(type){
            case 'plus':
                carts[idx].quantity += 1;
                break;
            default:
                let valuechange = carts[idx].quantity - 1;
                if(valuechange > 0){
                    carts[idx].quantity = valuechange;
                }
                else{
                    carts.splice(idx,1);
                }
                break;
        }
    }
    addCartToHTML();
}









const initApp = () => {
    fetch('../JS/marketproducts.json')
    .then(response => response.json())
    .then(data => {
        listProduct = data;
        // console.log(listProduct);
        addDatatoHTML();
    })
}

initApp()


