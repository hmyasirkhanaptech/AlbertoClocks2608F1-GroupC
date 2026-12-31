// Visitor Counter

let visitors = localStorage.getItem("websiteVisitors");

if (visitors === null) {
    visitors = 0;
}

visitors++;

localStorage.setItem("websiteVisitors", visitors);

document.getElementById("visitorCount").innerText =
    visitors.toLocaleString();


// category button filter

document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll(".category-btn");
    const cards = document.querySelectorAll(".watch-card");

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = this.getAttribute("data-filter");

            // Filter cards
            cards.forEach(function (card) {

                const cardCategory = card.getAttribute("data-category");

                if (selectedCategory === "all" ||
                    selectedCategory === cardCategory) {

                    card.classList.remove("d-none");

                } else {

                    card.classList.add("d-none");

                }

            });

            // Active button
            buttons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            this.classList.add("active");

        });

    });

});




let products = [
    // man category
    {
        category: "men",
        img: "../Images/man's watch-1.jpg",
        name: "Men Watch",
        desc: "Elegant Men's Collection",
        price: "12,500"
    },
    {
        category: "men",
        img: "../Images/man's watch-2.jpg",
        name: "Black Leather ",
        desc: "A timeless leather watch for a classy personality.  ",
        price: "18,000"
    },
    {
        category: "men",
        img: "../Images/man's watch-3.jpg",
        name: "Ocean Prestige",
        desc: "Perfect for Formal and casual Wear",
        price: "35,000"
    },
    {
        category: "men",
        img: "../Images/man's watch-4.jpg",
        name: "Golden White",
        desc: "Experience luxury with an elegant golden and white dial.",
        price: "21,500"
    },
    {
        category: "men",
        img: "../Images/man's watch-5.jpg",
        name: "Royal Black",
        desc: "Upgrade your style with a premium black and rose gold watch.",
        price: "24,999"
    },
    {
        category: "men",
        img: "../Images/man's watch-6.jpg",
        name: "Emerald Gold",
        desc: "Stand out with a luxurious green and golden design.",
        price: "45,000"
    },
    {
        category: "men",
        img: "../Images/man's watch-7.jpg",
        name: " Alberto Classic ",
        desc: "Make your personality stylish with this classic blue dial watch.",
        price: "37,499"
    },
    // women category
    {
        category: "women",
        img: "../Images/woman watch-1.jpg",
        name: "Elegant Rose Gold",
        desc: "A beautiful rose gold watch for an elegant personality.",
        price: "15,000"
    },
    {
        category: "women",
        img: "../Images/woman watch-2.jpg",
        name: "Emerald Blossom",
        desc: "Elegance in every Little Detail.",
        price: "35,000"
    },
    {
        category: "women",
        img: "../Images/woman watch-3.jpg",
        name: "Cocoa Elegance",
        desc: "Timeless Beauty, Classic Style.",
        price: "17,000"
    },
    {
        category: "women",
        img: "../Images/woman watch-4.jpg",
        name: "Royal Emerald",
        desc: "A Touch of Royal Luxury.",
        price: "28,000"
    },
    {
        category: "women",
        img: "../Images/woman watch-5.jpg",
        name: "Sapphire Grace",
        desc: "Shine with Grace and Confidence",
        price: "27,000"
    },
    {
        category: "women",
        img: "../Images/woman watch-6.jpg",
        name: "Diamond Rose",
        desc: "Shine beautifully with a crystal-inspired design.",
        price: "22,000"
    },
    // luxury category
    {
        category: "luxury",
        img: "../Images/luxury watch-1.jpg",
        name: "Luxury Silver Watch",
        desc: "Premium Collection",
        price: "25,000"

    },
    {
        category: "luxury",
        img: "../Images/luxury watch-2.jpg",
        name: "Royal Watch",
        desc: "Experience timeless luxury and elegance.",
        price: "55,000"
    },
    {
        category: "luxury",
        img: "../Images/luxury watch-3.jpg",
        name: "Diamond Black Watch",
        desc: "A perfect choice for a premium lifestyle.",
        price: "45,500"
    },
    {
        category: "luxury",
        img: "../Images/luxury watch-4.jpg",
        name: "Midnight Noir",
        desc: "Discover Timeless sophistication with the Midnight Noir Luxury Watch.",
        price: "38,000"
    },
    {
        category: "luxury",
        img: "../Images/luxury watch-5.jpg",
        name: "Royal Mocha",
        desc: "Experience timeless elegance with the Royal Mocha Luxury Watch. ",
        price: "32,000"
    },
    {
        category: "luxury",
        img: "../Images/luxury watch-6.jpg",
        name: "Golden Royal",
        desc: "Make your personality attractive with royal style.",
        price: "40,000"
    },
    {
        category: "luxury",
        img: "../Images/luxury watch-7.jpg",
        name: "Premium Diamond",
        desc: "Luxury and sophistication in every detail.",
        price: "42,000"
    },
    // vintage Category
    {
        category: "vintage",
        img: "../Images/vintage watch-1.jpg",
        name: "Classic Heritage Watch",
        desc: "A Timeless vintage design that reflects classic elegance and traditional craftsmanship.",
        price: "22,000"
    },
    {
        category: "vintage",
        img: "../Images/vintage watch-2.jpg",
        name: "Golden Vintage Watch",
        desc: "Royal Golden Style",
        price: "28,000"
    },
    {
        category: "vintage",
        img: "../Images/vintage watch-3.jpg",
        name: "Retro Classic Watch",
        desc: "A stylish retro timepirce featuring a classic shape and elegant vintage appeal.",
        price: "18,000"
    },
    {
        category: "vintage",
        img: "../Images/vintage watch-4.jpg",
        name: "Antique Silver Watch",
        desc: "Elegant Vintage Look",
        price: "25,000"
    },
    {
        category: "vintage",
        img: "../Images/vintage watch-5.jpg",
        name: "Luxury Vintage Watch",
        desc: "Premium Classic Collection",
        price: "35,000"
    },
    {
        category: "vintage",
        img: "../Images/vintage watch-6.jpg",
        name: "Vintage Mechanical Watch",
        desc: "Old Money Style",
        price: "30,000"
    },
    // smart category
    {
        category: "smart",
        img: "../Images/smart watch-1.jpg",
        name: "Everyday Smart Watch",
        desc: "Make your personality stylish with Alberto watches.",
        price: "89,000"
    },
    {
        category: "smart",
        img: "../Images/smart watch-2.jpg",
        name: "Fitness Smart Watch",
        desc: "Health & Fitness Tracking",
        price: "76,000"
    },
    {
        category: "smart",
        img: "../Images/smart watch-3.jpg",
        name: "Round Digital Smart Watch",
        desc: "A Modern Digital smartwatch.",
        price: "55,500"
    },
    {
        category: "smart",
        img: "../Images/smart watch-4.jpg",
        name: "Black Sport Smart Watch",
        desc: "Premium Smart Design",
        price: "70,500"
    },
    {
        category: "smart",
        img: "../Images/smart watch-5.jpg",
        name: "Blustooth Calling Smart Watch",
        desc: "Active Lifestyle",
        price: "67,000"
    },
    {
        category: "smart",
        img: "../Images/smart watch-6.jpg",
        name: "Slim Fitness Band",
        desc: "Modern Technology",
        price: "78,000"
    },

    // clocks category

    {
        category: "clocks",
        img: "../Images/clock-1.jpg",
        name: "Classic Wall Clock",
        desc: "Elegant Classic Wall Clock",
        price: "5,500"
    },
    {
        category: "clocks",
        img: "../Images/clock-2.jpg",
        name: "Luxury Golden Clock",
        desc: "Premium Golden Collection",
        price: "8,500"
    },
    {
        category: "clocks",
        img: "../Images/clock-3.jpg",
        name: "Modern Digital Clock",
        desc: "Smart Digital Design",
        price: "4,500"
    },
    {
        category: "clocks",
        img: "../Images/clock-4.jpg",
        name: "Vintage Wooden Clock",
        desc: "Beautiful Vintage Collection",
        price: "7,500"
    },
    {
        category: "clocks",
        img: "../Images/clock-5.jpg",
        name: "Minimalist Table Clock",
        desc: "Simple & Elegant Design",
        price: "3,500"
    },
    {
        category: "clocks",
        img: "../Images/clock-6.jpg",
        name: "Royal Pendulum Clock",
        desc: "Royal Luxury Collection",
        price: "12,500"
    },
    {
        category: "clocks",
        img: "../Images/clock-7.jpg",
        name: "Designer Alarm Clock",
        desc: "Modern Alarm Clock",
        price: "2,500"
    }

];

for (const product of products) {

    document.getElementById("products").innerHTML += `
       
                    <div class="col-lg-3 col-md-6 col-sm-12 watch-card "data-category="${product.category}" >

                    <div class="product-card ">

                        <img src="${product.img}" alt="${product.name}">
                        <div class="product-info">
                            <h5>${product.name}</h5>
                            <p>${product.desc}</p>
                            <h6>Rs. ${product.price}</h6>
                            <button class="buy-btn">View Details</button>
                        </div>
                    </div>

                </div>
    `;

}

// brand section



// BRAND PRODUCTS ARRAY

let brandProducts = [

    // ROLEX
    {
        brand: "rolex",
        img: "../Images/rolex-1.jpg",
        name: "Rolex Classic Watch",
        desc: "Timeless Elegance and Royal Design",
        price: 125000
    },
    {
        brand: "rolex",
        img: "../Images/rolex-3.jpg",
        name: "Rolex Golden Watch",
        desc: "Luxury Golden Collection",
        price: 145000
    },
    {
        brand: "rolex",
        img: "../Images/rolex-2.jpg",
        name: "Rolex Silver Watch",
        desc: "Premium Silver Collection",
        price: 135000
    },
    {
        brand: "rolex",
        img: "../Images/rolex-4.jpg",
        name: "Rolex Premium Watch",
        desc: "Premium Collection",
        price: 145000
    },
    {
        brand: "rolex",
        img: "../Images/rolex-5.jpg",
        name: "Rolex luxury Watch",
        desc: "Luxury  Collection",
        price: 145000
    },

    // MICHAEL KORS
    {
        brand: "michael-kors",
        img: "../Images/michael-kors-1.jpg",
        name: "Michael Kors Rose Gold",
        desc: "Elegant Women's Collection",
        price: 35000
    },
    {
        brand: "michael-kors",
        img: "../Images/michael-kors-2.jpg",
        name: "Michael Kors Golden",
        desc: "Modern Luxury Design",
        price: 42000
    },
    {
        brand: "michael-kors",
        img: "../Images/michael-kors-3.jpg",
        name: "Michael Kors Silver",
        desc: "Classic and Stylish Look",
        price: 38000
    },

    // CITIZEN
    {
        brand: "citizen",
        img: "../Images/citizen-1.jpg",
        name: "Citizen Eco-Drive Classic",
        desc: "Advanced Solar Technology",
        price: 55000
    },
    {
        brand: "citizen",
        img: "../Images/citizen-2.jpg",
        name: "Citizen Eco-Drive Silver",
        desc: "Elegant Everyday Watch",
        price: 48000
    },
    {
        brand: "citizen",
        img: "../Images/citizen-3.jpg",
        name: "Citizen Eco-Drive Black",
        desc: "Premium Modern Design",
        price: 62000
    },

    // BULOVA
    {
        brand: "bulova",
        img: "../Images/bulova-1.jpg",
        name: "Bulova Classic Watch",
        desc: "Classic Luxury Collection",
        price: 45000
    },
    {
        brand: "bulova",
        img: "../Images/bulova-2.jpg",
        name: "Bulova Golden Watch",
        desc: "Royal Golden Design",
        price: 52000
    },
    {
        brand: "bulova",
        img: "../Images/bulova-3.jpg",
        name: "Bulova Silver Watch",
        desc: "Premium Elegant Collection",
        price: 49000
    }

];


// DISPLAY BRAND PRODUCTS

function displayBrandProducts(selectedBrand = "all") {

    const brandContainer = document.getElementById("brandProducts");

    brandContainer.innerHTML = "";

    const filteredProducts = brandProducts.filter(function (product) {

        if (selectedBrand === "all") {
            return true;
        }

        return product.brand === selectedBrand;

    });

    filteredProducts.forEach(function (product) {

        brandContainer.innerHTML += `

            <div class="col-lg-3 col-md-6 col-sm-12 mb-4">

                <div class="product-card" data-brand="${product.brand}">

                    <img src="${product.img}" alt="${product.name}">

                    <div class="product-info">

                        <h5>${product.name}</h5>

                        <p>${product.desc}</p>

                        <h6>Rs. ${product.price.toLocaleString()}</h6>

                        <button type="button" class="buy-btn brand-view-btn">
                            View Details
                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}


// BRAND BUTTON FILTER

document.querySelectorAll(".brand-btn").forEach(function (btn) {

    btn.addEventListener("click", function () {

        const selectedBrand = this.dataset.brandFilter;

        document.querySelectorAll(".brand-btn").forEach(function (button) {
            button.classList.remove("active");
        });

        this.classList.add("active");

        displayBrandProducts(selectedBrand);

    });

});


// SHOW ALL BRANDS ON PAGE LOAD

displayBrandProducts("all");


// popup section

const productModal = new bootstrap.Modal(
    document.getElementById("productModal")
);


document.addEventListener("click", function (e) {

    const card = e.target.closest(".product-card");

    if (!card) return;

    const img = card.querySelector("img");
    const name = card.querySelector("h5");
    const desc = card.querySelector("p");
    const price = card.querySelector("h6");


    document.getElementById("popupImage").src = img.src;

    document.getElementById("popupName").textContent =
        name.textContent;

    document.getElementById("popupDesc").textContent =
        desc.textContent;

    document.getElementById("popupPrice").textContent =
        price.textContent;

    document.getElementById("popupBrand").textContent =
        card.dataset.brand || "Alberto Watches";

    // Open Popup

    productModal.show();

});



let cart = JSON.parse(localStorage.getItem("myCart")) || [];


document.getElementById("popupCart")
    .addEventListener("click", function () {

        const name = document.getElementById("popupName").textContent;

        const image = document.getElementById("popupImage").src;

        const priceText = document.getElementById("popupPrice").textContent;

        const brand = document.getElementById("popupBrand").textContent;

        const price = Number(
            priceText.replace(/[^0-9.]/g, "")
        );


        const existingProduct = cart.find(item =>
            item.name === name
        );

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({

                name: name,
                image: image,
                brand: brand,
                price: price,
                quantity: 1

            });

        }

        saveCart();

        alert("Product Added To Cart!");

        productModal.hide();

    });



function saveCart() {

    localStorage.setItem(
        "myCart",
        JSON.stringify(cart)
    );

    updateCartCount();

    displayCart();

}



function updateCartCount() {

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById("cartCount")
        .textContent = totalQuantity;

}

// cart 


function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p class='text-center'>Your cart is empty!</p>";

    }

    cart.forEach((item, index) => {


        let price = Number(String(item.price).replace(/[^0-9.]/g, ""));
        let quantity = Number(item.quantity) || 1;

        let subtotal = price * quantity;

        total += subtotal;

        cartItems.innerHTML += `

            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">

                    <h6>${item.name}</h6>

                    <p>Rs. ${price.toLocaleString("en-PK")}</p>

                    <button class="quantity-btn"
                        onclick="changeQuantity(${index}, -1)">
                        -
                    </button>

                    <span>${quantity}</span>

                    <button class="quantity-btn"
                        onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                    <p>Subtotal: Rs. ${subtotal.toLocaleString("en-PK")}</p>

                </div>

                <button class="remove-cart"
                    onclick="removeCart(${index})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </div>

        `;

    });

    document.getElementById("cartTotal").textContent =
        total.toLocaleString("en-PK");

}



function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    saveCart();

}


function removeCart(index) {

    cart.splice(index, 1);

    saveCart();

}


updateCartCount();

displayCart();





// GALLERY FILTER

const filterButtons = document.querySelectorAll(".gallery-filter button");

const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Active Button
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        let filterValue = this.getAttribute("data-filter");

        // Filter Images
        galleryItems.forEach(item => {

            let category = item.getAttribute("data-category");

            if (filterValue === "all" || filterValue === category) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

    });

});






// IMAGE POPUP

function openGallery(button) {

    let image = button.closest(".gallery-box").querySelector("img");

    document.getElementById("modalImage").src = image.src;

    let modal = new bootstrap.Modal(
        document.getElementById("galleryModal")
    );

    modal.show();

}





// store location
function findStore() {

    let city = document.getElementById("storeCity").value.trim();

    if (city === "") {
        alert("Please enter your city!");
        return;
    }

    let mapURL =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent("Alberto Watch store in " + city);

    window.open(mapURL, "_blank");

}




// Current Date
function updateDateTime() {

    const now = new Date();

    const date = now.toLocaleDateString("en-PK", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    const time = now.toLocaleTimeString("en-PK", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    document.getElementById("currentDate").textContent = date;

    document.getElementById("currentTime").textContent = time;
}


updateDateTime();
setInterval(updateDateTime, 1000);

function getUserLocation() {

    const locationText = document.getElementById("userLocation");

    if ("geolocation" in navigator) {

        navigator.geolocation.getCurrentPosition(

            function (position) {

                const lat = position.coords.latitude;
                const lon = position.coords.longitude;


                fetch(
                    `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`
                )
                    .then(response => response.json())
                    .then(data => {

                        const address = data.address;

                        const city =
                            address.city ||
                            address.town ||
                            address.village ||
                            address.county ||
                            "Unknown City";

                        const country = address.country || "";

                        locationText.textContent =
                            city + ", " + country;

                    })
                    .catch(() => {
                        locationText.textContent = "Location unavailable";
                    });

            },

            function () {
                locationText.textContent = "Location permission denied";
            }

        );

    } else {
        locationText.textContent = "Location not supported";
    }
}


