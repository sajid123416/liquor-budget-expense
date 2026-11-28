
/* LIQUOR BUDGET & EXPENSE - APP FUNCTIONALITY */

// 1. SCREEN NAVIGATION
const screens = document.querySelectorAll(".screen");
const navButtons = document.querySelectorAll(".bottom-nav button");

function showScreen(screenId) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const selectedScreen = document.getElementById(screenId);

    if (selectedScreen) {
        selectedScreen.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

// Bottom navigation
navButtons.forEach(button => {
    button.addEventListener("click", () => {
        showScreen(button.dataset.target);
    });
});

// Profile button
document.getElementById("profileBtn")?.addEventListener("click", () => {
    showScreen("profile");
});

// Login button
const loginButton = document.querySelector("#login .primary-btn");

loginButton?.addEventListener("click", () => {
    const ageCheck = document.getElementById("ageCheck");

    if (!ageCheck.checked) {
        alert("Please confirm that you meet the legal drinking age in your location.");
        return;
    }

    alert("Welcome to Liquor Budget & Expense!");
    showScreen("home");
});


// 2. MONTHLY AND ANNUAL BUDGET
const monthlySlider = document.getElementById("monthlyBudget");

function updateBudget() {
    if (!monthlySlider) return;

    const monthly = Number(monthlySlider.value);
    const annual = monthly * 12;

    document.getElementById("monthlyValue").textContent =
        "₹" + monthly.toLocaleString("en-IN");

    document.getElementById("annualValue").textContent =
        "₹" + annual.toLocaleString("en-IN");
}

monthlySlider?.addEventListener("input", updateBudget);


// 3. COST CALCULATOR
const calculateButton = document.getElementById("calculateBtn");

calculateButton?.addEventListener("click", () => {
    const price = Number(document.getElementById("price").value);
    const quantity = Number(document.getElementById("quantity").value);
    const result = document.getElementById("totalCost");

    if (price <= 0 || quantity <= 0 ||
        !Number.isFinite(price) || !Number.isFinite(quantity)) {
        result.textContent = "Please enter valid price and quantity.";
        return;
    }

    const total = price * quantity;

    result.textContent =
        "Total: ₹" + total.toLocaleString("en-IN");
});


// 4. GROUP COST SHARING
const splitButton = document.getElementById("splitBtn");

splitButton?.addEventListener("click", () => {
    const total = Number(document.getElementById("groupTotal").value);
    const members = Number(document.getElementById("members").value);
    const result = document.getElementById("splitResult");

    if (total <= 0 || members <= 0 ||
        !Number.isFinite(total) ||
        !Number.isFinite(members) ||
        !Number.isInteger(members)) {
        result.textContent = "Enter a valid amount and whole number of members.";
        return;
    }

    const share = total / members;

    result.textContent =
        "Per Person: ₹" + share.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
});


// 5. INITIALIZE APPLICATION
updateBudget();

showScreen("login");

console.log("Liquor Budget & Expense application loaded successfully!");
