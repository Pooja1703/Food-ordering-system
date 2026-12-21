
const API_URL = "https://raw.githubusercontent.com/saksham-accio/f2_contest_3/main/food.json";

let menuItems = [];
let cart = [];
let selectedCategory = "All";

const vegetarianItems = [
    "Cheeseburger",
    "Pizza",
    "Tacos",
    "Grilled Cheese Sandwich",
    "Burrito",
    "Smoothie",
    "Apple Pie",
    "Chocolate Cake",
    "Pancakes",
    "Cupcake",
    "Crepes",
    "Curry"
];

const foodImages = {
    "Cheeseburger": "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600",
    "Pizza": "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
    "Tacos": "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600",
    "Grilled Cheese Sandwich": "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
    "Burrito": "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600",
    "Smoothie": "https://images.unsplash.com/photo-1502741224143-90386d7f8c82?w=600",
    "Apple Pie": "https://images.unsplash.com/photo-1621743478914-cc8a86d7e7b5?w=600",
    "Chocolate Cake": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
    "Pancakes": "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600",
    "Cupcake": "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600",
    "Crepes": "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600",
    "Curry": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600"
};

const foodNames = {
    "Cheeseburger": "Veg Cheeseburger",
    "Pizza": "Vegetable Pizza",
    "Tacos": "Veggie Tacos",
    "Grilled Cheese Sandwich": "Grilled Cheese Sandwich",
    "Burrito": "Veggie Burrito",
    "Smoothie": "Fresh Fruit Smoothie",
    "Apple Pie": "Apple Pie",
    "Chocolate Cake": "Chocolate Cake",
    "Pancakes": "Pancakes",
    "Cupcake": "Cupcake",
    "Crepes": "Sweet Crepes",
    
    "Curry": "Vegetable Curry"
};

const foodEmojis = {
    "Cheeseburger": "🍔",
    "Pizza": "🍕",
    "Tacos": "🌮",
    "Grilled Cheese Sandwich": "🥪",
    "Burrito": "🌯",
    "Smoothie": "🥤",
    "Apple Pie": "🥧",
    "Chocolate Cake": "🍰",
    "Pancakes": "🥞",
    "Cupcake": "🧁",
    "Crepes": "🥞",
    "Curry": "🍛"
};

function getCategory(name) {
    const desserts = [
        "Ice Cream",
        "Apple Pie",
        "Chocolate Cake",
        "Pancakes",
        "Cupcake",
        "Crepes"
    ];

    const snacks = [
        "Tacos",
        "Grilled Cheese Sandwich",
        "Falafel"
    ];

    const drinks = ["Smoothie"];

    if (desserts.includes(name)) return "Desserts";
    if (snacks.includes(name)) return "Snacks";
    if (drinks.includes(name)) return "Drinks";

    return "Main Course";
}

async function getMenu() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Menu could not be loaded");
        }

        const data = await response.json();

        menuItems = data.filter(item =>
            vegetarianItems.includes(item.name)
        );

        displayMenu(menuItems);

    } catch (error) {
        foodGrid.innerHTML =
            "<p class='loading'>Unable to load menu. Please try again.</p>";

        document.getElementById("foodCount").textContent =
            "Menu unavailable";

        console.error(error);
    }
}

function displayMenu(items) {
    foodGrid.innerHTML = "";

    document.getElementById("foodCount").textContent =
        `${items.length} vegetarian dishes`;

    if (items.length === 0) {
        foodGrid.innerHTML =
            "<p class='loading'>No dishes found.</p>";
        return;
    }

    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "food-card";

        const image = foodImages[item.name];
        const emoji = foodEmojis[item.name] || "🥗";
        const name = foodNames[item.name] || item.name;

        card.innerHTML = `
            <div class="food-image">
                <img src="${image}" alt="${name}"
                    onerror="this.style.display='none'; this.nextElementSibling.style.display='block'">
                <span class="food-emoji" style="display:none">${emoji}</span>
            </div>

            <div class="food-info">
                <h3>${name}</h3>
                <p>· Fresh & Delicious</p>

                <div class="food-bottom">
                    <span class="food-price">
                        $${Number(item.price).toFixed(2)}
                    </span>
                    <button class="add-btn">+ Add</button>
                </div>
            </div>
        `;

        card.querySelector(".add-btn").addEventListener("click", () => {
            cart.push(item);
            updateCart();
        });

        foodGrid.appendChild(card);
    });
}

function updateCart() {
    orderButton.textContent = `Place Order (${cart.length})`;

    orderStatus.textContent =
        `${cart.length} vegetarian item(s) added to your cart.`;
}

searchInput.addEventListener("input", filterMenu);

function filterMenu() {
    const searchValue = searchInput.value.toLowerCase();

    const filteredItems = menuItems.filter(item => {
        const name = foodNames[item.name].toLowerCase();

        const matchesSearch = name.includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            getCategory(item.name) === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayMenu(filteredItems);
}

document.querySelectorAll(".category").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".category.active")
            .classList.remove("active");

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterMenu();
    });
});

function TakeOrder() {
    return new Promise(resolve => {
        setTimeout(() => {
            const availableItems = [...menuItems];
            const orderItems = [];

            for (let i = 0; i < 3; i++) {
                const randomIndex = Math.floor(
                    Math.random() * availableItems.length
                );

                orderItems.push(
                    availableItems.splice(randomIndex, 1)[0]
                );
            }

            const order = {
                items: orderItems,
                order_status: false,
                paid: false
            };

            resolve(order);

        }, 2500);
    });
}

function orderPrep(order) {
    return new Promise(resolve => {
        setTimeout(() => {
            order.order_status = true;
            resolve(order);
        }, 1500);
    });
}

function payOrder(order) {
    return new Promise(resolve => {
        setTimeout(() => {
            order.paid = true;
            resolve(order);
        }, 1000);
    });
}

function thankyouFnc() {
    orderStatus.innerHTML = `
        <h3>🎉 Thank You for Ordering!</h3>
        <p>Your vegetarian food is being served with love!</p>
    `;

    alert("Thank you for ordering from Crave House! 💚");
}

orderButton.addEventListener("click", async () => {
    if (menuItems.length < 3) {
        orderStatus.textContent =
            "Please wait for the menu to load.";
        return;
    }

    if (cart.length === 0) {
        orderStatus.textContent =
            "Please add some food items before placing your order.";
        return;
    }

    orderButton.disabled = true;
    orderButton.textContent = "Processing...";

    try {
        orderStatus.textContent =
            "🛒 Taking your vegetarian order...";

        const order = await TakeOrder();

        orderStatus.innerHTML = `
            <h3>🛒 Order Received!</h3>
            <p>${order.items.map(item =>
                foodNames[item.name]
            ).join(", ")}</p>
            <p>👨‍🍳 Chef is preparing your food...</p>
        `;

        await orderPrep(order);

        orderStatus.textContent =
            "👨‍🍳 Your order is being prepared!";

        await payOrder(order);

        orderStatus.textContent =
            "💳 Payment successful!";

        cart = [];
        updateCart();

        thankyouFnc();

    } catch (error) {
        orderStatus.textContent = error.message;

    } finally {
        orderButton.disabled = false;
        orderButton.textContent =
            `Place Order (${cart.length})`;
    }
});

function openAuth(type) {
    document.getElementById("authTitle").textContent = type;
    document.getElementById("authMessage").textContent = "";
    document.getElementById("authModal").classList.add("show");
}

function closeAuth() {
    document.getElementById("authModal").classList.remove("show");
}

function submitAuth() {
    const email = document.getElementById("authEmail").value;
    const password = document.getElementById("authPassword").value;
    const name = document.getElementById("authName").value;

    const type = document.getElementById("authTitle").textContent;

    if (!email || !password || (type === "Signup" && !name)) {
        document.getElementById("authMessage").textContent =
            "Please fill in all required fields.";
        return;
    }

    document.getElementById("authMessage").textContent =
        `${type} successful! Welcome to Crave House!`;

    setTimeout(closeAuth, 1200);
}

getMenu();
