// Mobile menu toggle for small screens
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("nav-open");
    });
}

// Featured collection spotlight switcher on index.html
const featuredCollections = [
    {
        title: "Bridal & Festive Wear",
        range: "Typical Range: ₹500 – ₹10,000",
        description: "Rich fabrics and traditional styling for weddings, family functions, and festive occasions in Chandigarh.",
        image: "./images/bridal.webp",
        alt: "Bridal and festive ethnic wear at Bajaj Textiles"
    },
    {
        title: "Ready-Made & Unstitched Suits",
        range: "Typical Range: ₹500 – ₹10,000",
        description: "Everyday suits, festive designs, and unstitched sets available in Palika Bazar, Sector 19C.",
        image: "./images/unstitched.webp",
        alt: "Ready-made and unstitched suits at Bajaj Textiles"
    },
    {
        title: "Anarkali & Sharara",
        range: "Typical Range: ₹500 – ₹10,000",
        description: "Festive anarkalis and sharara outfits suited for celebrations, parties, and family events.",
        image: "./images/anarkali.webp",
        alt: "Anarkali and sharara collection at Bajaj Textiles"
    },
    {
        title: "Turbans & Rumala Sahib",
        range: "Typical Range: ₹500 – ₹10,000",
        description: "Traditional turbans and rumala sahib pieces available in store and on order.",
        image: "./images/turban.webp",
        alt: "Turbans and rumala sahib at Bajaj Textiles"
    }
];

let currentIndex = 0;
const nextSpotlightBtn = document.getElementById("next-spotlight");
const spotlightTitle = document.getElementById("spotlight-title");
const spotlightRange = document.getElementById("spotlight-range");
const spotlightDesc = document.getElementById("spotlight-desc");
const spotlightImg = document.getElementById("spotlight-img");

if (nextSpotlightBtn && spotlightTitle && spotlightRange && spotlightDesc && spotlightImg) {
    nextSpotlightBtn.addEventListener("click", function () {
        currentIndex = (currentIndex + 1) % featuredCollections.length;
        const item = featuredCollections[currentIndex];

        spotlightTitle.textContent = item.title;
        spotlightRange.textContent = item.range;
        spotlightDesc.textContent = item.description;
        spotlightImg.setAttribute("src", item.image);
        spotlightImg.setAttribute("alt", item.alt);
    });
}

// Suit order form check on contact.html
const orderForm = document.getElementById("order-form");
const formStatus = document.getElementById("form-status");
const clearFormBtn = document.getElementById("clear-form-btn");

if (orderForm && formStatus) {
    orderForm.addEventListener("submit", function (event) {
        const nameInput = document.getElementById("customer-name");
        const phoneInput = document.getElementById("customer-phone");
        const qtyInput = document.getElementById("suit-quantity");
        const permissionBox = document.getElementById("confirm-permission");
        const selectedType = document.querySelector('input[name="suitType"]:checked');

        const cleanName = nameInput.value.trim();
        const cleanPhone = phoneInput.value.trim();
        const qtyValue = parseInt(qtyInput.value, 10);

        if (cleanName.length < 2) {
            event.preventDefault();
            formStatus.textContent = "Please enter your full name (at least 2 characters).";
            return;
        }

        if (cleanPhone.length < 10) {
            event.preventDefault();
            formStatus.textContent = "Please enter a valid 10-digit phone or WhatsApp number.";
            return;
        }

        if (!selectedType) {
            event.preventDefault();
            formStatus.textContent = "Please select a suit or item type.";
            return;
        }

        if (isNaN(qtyValue) || qtyValue < 1) {
            event.preventDefault();
            formStatus.textContent = "Please enter a quantity of at least 1.";
            return;
        }

        if (!permissionBox.checked) {
            event.preventDefault();
            formStatus.textContent = "Please tick the confirmation checkbox before submitting.";
            return;
        }

        formStatus.textContent = "Order ready for " + cleanName + " (" + selectedType.value + ", Qty: " + qtyValue + "). Opening your email app or endpoint...";
    });
}

if (clearFormBtn && orderForm && formStatus) {
    clearFormBtn.addEventListener("click", function () {
        orderForm.reset();
        formStatus.textContent = "Form cleared.";
    });
}