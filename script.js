
// ======================================
// I SCREAM - INTERACTIVE MENU
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    // MENU DATA

    const menuData = {

        pizza: {
            title: "Pizza Collection",
            items: [
                "Veg Classic",
                "Veg Premium",
                "Veg Special",
                "Single Topping Pizza",
                "Double Topping Pizza"
            ]
        },

        snacks: {
            title: "Snacks & Quick Bites",
            items: [
                "French Fries",
                "Peri Peri Fries",
                "Potato Wedges",
                "Veg Fingers",
                "Garlic Bread",
                "Stuffed Garlic Bread",
                "Paneer Pops",
                "Flaky Wrap Tacos",
                "Footlong Subs"
            ]
        },

        burgers: {
            title: "Burgers",
            items: ["Burgers"]
        },

        pasta: {
            title: "Pasta Collection",
            items: [
                "White Sauce Pasta",
                "Red Sauce Pasta",
                "Moroccan Pasta"
            ]
        },

        icecream: {
            title: "Ice Cream & Desserts",
            items: [
                "Handmade Tawa Ice Cream Rolls",
                "Special Ice Cream Scoops",
                "Biscuit Flavours",
                "Chocolate Flavours",
                "Crush Flavours",
                "Falooda"
            ]
        },

        beverages: {
            title: "Refreshing Beverages",
            items: [
                "Cold Coffee",
                "Milk Shakes",
                "Mocktails",
                "Fresh Fruit Juices",
                "Refreshing Coolers",
                "Lassi"
            ]
        }
    };


    // EXACT IMAGE MAPPING
    // Add an image only when it matches the food item.
    // Do not reuse unrelated images.

    const foodImages = {

        // Example:
        // "French Fries": "I_SCREAM_Images/Menu/french-fries.webp",
        // "Peri Peri Fries": "I_SCREAM_Images/Menu/peri-peri-fries.webp"

    };


    // ELEMENTS

    const categoryButtons =
        document.querySelectorAll(".menu-tab");

    const subcategoryContainer =
        document.getElementById("menuSubcategories");

    const menuGrid =
        document.getElementById("menuItemsGrid");

    const categoryTitle =
        document.getElementById("menuCategoryTitle");

    const itemCount =
        document.getElementById("menuItemCount");


    if (!menuGrid || !categoryTitle ||
        !itemCount || !subcategoryContainer) {
        console.error("Menu HTML elements are missing.");
        return;
    }


    let currentCategory = "pizza";
    let currentSubcategory = "All";


    // GET CURRENT ITEMS

    function getCurrentItems(category) {

        const data = menuData[category];

        if (!data) return [];

        return data.items;
    }


    // CREATE IMAGE OR PLACEHOLDER

    function createFoodImage(item) {

        const imagePath = foodImages[item];

        const imageContainer = document.createElement("div");

        imageContainer.className = "menu-card-image";

        if (imagePath) {

            const image = document.createElement("img");

            image.src = imagePath;
            image.alt = item;
            image.loading = "lazy";

            image.onerror = function () {
                imageContainer.innerHTML =
                    '<div class="menu-card-placeholder">Photo coming soon</div>';
            };

            imageContainer.appendChild(image);

        } else {

            imageContainer.innerHTML =
                '<div class="menu-card-placeholder">Photo coming soon</div>';

        }

        return imageContainer;
    }


    // DISPLAY FOOD CARDS

    function displayMenuItems(category) {

        const data = menuData[category];

        if (!data) return;

        const items = getCurrentItems(category);

        menuGrid.innerHTML = "";

        categoryTitle.textContent = data.title;

        itemCount.textContent =
            items.length + (items.length === 1 ? " Item" : " Items");


        items.forEach(function (item) {

            const card = document.createElement("article");

            card.className = "menu-card";

            const imageContainer = createFoodImage(item);

            const content = document.createElement("div");

            content.className = "menu-card-content";

            const categoryLabel = document.createElement("span");

            categoryLabel.className = "menu-card-category";
            categoryLabel.textContent = data.title;

            const itemName = document.createElement("h3");

            itemName.textContent = item;

            const footer = document.createElement("div");

            footer.className = "menu-card-footer";

            const price = document.createElement("span");

            price.className = "menu-price";
            price.textContent = "Price on enquiry";

            footer.appendChild(price);

            content.appendChild(categoryLabel);
            content.appendChild(itemName);
            content.appendChild(footer);

            card.appendChild(imageContainer);
            card.appendChild(content);

            menuGrid.appendChild(card);

        });

    }


    // DISPLAY SUBCATEGORY BUTTONS

    function displaySubcategories(category) {

        const data = menuData[category];

        if (!data) return;

        subcategoryContainer.innerHTML = "";

        const button = document.createElement("button");

        button.type = "button";
        button.className = "menu-subcategory active";
        button.textContent = "All";

        button.addEventListener("click", function () {

            currentSubcategory = "All";

            displaySubcategories(category);
            displayMenuItems(category);

        });

        subcategoryContainer.appendChild(button);

    }


    // CATEGORY SWITCHING

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const category = button.dataset.category;

            if (!menuData[category]) return;

            currentCategory = category;
            currentSubcategory = "All";

            categoryButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            displaySubcategories(category);
            displayMenuItems(category);

        });

    });


    // INITIAL DISPLAY

    categoryButtons.forEach(function (button) {

        button.classList.toggle(
            "active",
            button.dataset.category === currentCategory
        );

    });

    displaySubcategories(currentCategory);
    displayMenuItems(currentCategory);

});
