

// ======================================
// Mobile Menu
// ======================================

const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("active");

    menuBtn.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});




// ======================================
// Settings Navigation
// ======================================

const settingsLink =
    document.getElementById("settings-link");

const settingsSection =
    document.getElementById("settings");

settingsLink.addEventListener("click", function (e) {

    e.preventDefault();

    // Show Settings
    settingsSection.classList.add("active");

    // Scroll to Settings
    settingsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});





// ======================================
// Hide Settings Navigation
// ======================================

const dashboardLink =
    document.querySelector('a[href="#dashboard"]');

const transactionsLink =
    document.querySelector('a[href="#transactions"]');

const statisticsLink =
    document.querySelector('a[href="#statistics"]');


dashboardLink.addEventListener("click", () => {

    settingsSection.classList.remove("active");

});


transactionsLink.addEventListener("click", () => {

    settingsSection.classList.remove("active");

});


statisticsLink.addEventListener("click", () => {

    settingsSection.classList.remove("active");

});



// ======================================
// Active Navigation Link
// ======================================

const navLinks =
    document.querySelectorAll(".nav-links a");


navLinks.forEach(link => {

    link.addEventListener("click", () => {

        // Remove active class from all links
        navLinks.forEach(navLink => {

            navLink.classList.remove("active");

        });

        // Add active class to clicked link
        link.classList.add("active");

        // Close mobile menu
        nav.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

    });

});



// ======================================
// Theme Controls
// ======================================

const themeBtn =
    document.getElementById("theme-btn");

const appearanceBtn =
    document.getElementById("appearance-btn");


// ======================================
// Update Theme
// ======================================

function updateTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle(
        "dark",
        isDark
    );

    // Header button icon
    const themeIcon =
        themeBtn.querySelector("i");

    if (isDark) {

        themeIcon.className =
            "fa-solid fa-sun";

    } else {

        themeIcon.className =
            "fa-solid fa-moon";

    }


    // Settings Appearance button
    if (isDark) {

        appearanceBtn.innerHTML = `
            <i class="fa-solid fa-sun"></i>
            Light Mode
        `;

    } else {

        appearanceBtn.innerHTML = `
            <i class="fa-solid fa-moon"></i>
            Dark Mode
        `;

    }

    // Save preference
    localStorage.setItem(
        "theme",
        theme
    );

}


// ======================================
// Load Saved Theme
// ======================================

const savedTheme =
    localStorage.getItem("theme");

updateTheme(
    savedTheme === "dark"
        ? "dark"
        : "light"
);


// ======================================
// Toggle Theme
// ======================================

function toggleTheme() {

    const newTheme =
        document.body.classList.contains("dark")
            ? "light"
            : "dark";

    updateTheme(newTheme);

}


// ======================================
// Theme Events
// ======================================

themeBtn.addEventListener(
    "click",
    toggleTheme
);

appearanceBtn.addEventListener(
    "click",
    toggleTheme
);


// ======================================
// Currency Settings
// ======================================

const currencySelect =
    document.getElementById("currency-select");


// Load saved currency
const savedCurrency =
    localStorage.getItem("currency") || "NGN";

currencySelect.value = savedCurrency;


// Change currency
currencySelect.addEventListener("change", () => {

    localStorage.setItem(
        "currency",
        currencySelect.value
    );

   // Refresh displayed amounts while keeping active filters
    applyFilters();

    renderBudgets();

    updateStatistics();

});


// ======================================
// Clear All Transactions
// ======================================

const clearTransactionsBtn =
    document.getElementById("clear-transactions-btn");

const clearTransactionsModal =
    document.getElementById("clear-transactions-modal");

const cancelClearTransactions =
    document.getElementById("cancel-clear-transactions");

const confirmClearTransactions =
    document.getElementById("confirm-clear-transactions");


// Open modal
clearTransactionsBtn.addEventListener("click", () => {

    clearTransactionsModal.classList.add("active");

});


// Cancel
cancelClearTransactions.addEventListener("click", () => {

    clearTransactionsModal.classList.remove("active");

});


// Confirm clear all
confirmClearTransactions.addEventListener("click", () => {

    transactions = [];

    saveTransactions(transactions);

    // Refresh transactions
    renderTransactions();

    // Refresh budgets
    renderBudgets();

    // Refresh statistics
    updateStatistics();

    clearTransactionsModal.classList.remove("active");

    showToast(
        "All transactions have been cleared.",
        "success"
    );

});


// ======================================
// Application State
// ======================================

let transactions = loadTransactions();

let editingId = null;

// ======================================
// Save State
// ======================================

function updateStorage() {
    saveTransactions(transactions);
}

// ======================================
// Form
// ======================================

const form = document.getElementById("transaction-form"); 
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const type = document.getElementById("type").value;
    const date = document.getElementById("date").value;

  const numericAmount = Number(amount);

  if (
      !title ||
      !amount ||
      !date ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
  ) {
      showToast(
          "Please enter valid transaction details.",
          "warning"
      );
      return;
  }

if (editingId) {

    const updatedTransaction = {

        id: editingId,

        title,

        amount: Number(amount),

        category,

        type,

        date

    };

    updateTransaction(updatedTransaction);

    showToast(
        "Transaction updated successfully!"
    );

    editingId = null;

    submitBtn.innerHTML = `
        <i class="fa-solid fa-plus"></i>
        Add Transaction
    `;

} else {

    const transaction = createTransaction(

        title,
        amount,
        category,
        type,
        date

    );

    addTransaction(transaction);

    showToast(
         "Transaction added successfully!"
    );

}

form.reset();

document.getElementById("date").valueAsDate = new Date();

});

// ======================================
// Delete Event
// ======================================

document.addEventListener("click", function (e) {

    const btn = e.target.closest(".delete-btn");

    if (!btn) return;

    deleteTransaction(btn.dataset.id);

});


// ======================================
// Edit Event
// ======================================

document.addEventListener("click", function(e){

    const btn = e.target.closest(".edit-btn");

    if(!btn) return;

    startEditing(btn.dataset.id);

});

// ======================================
// Initialize
// ======================================

renderTransactions();


document.getElementById("date").valueAsDate = new Date();


function startEditing(id){

    const transaction = transactions.find(item => item.id == id);

    if(!transaction) return;

    document.getElementById("title").value = transaction.title;

    document.getElementById("amount").value = transaction.amount;

    document.getElementById("category").value = transaction.category;

    document.getElementById("type").value = transaction.type;

    document.getElementById("date").value = transaction.date;

    editingId = id;

    submitBtn.innerHTML = `
        <i class="fa-solid fa-pen"></i>
        Update Transaction
    `;

document.querySelector(".transaction-form").scrollIntoView({
    behavior: "smooth",
    block: "start"
});

}








// ======================================
// Combined Transaction Filters
// ======================================

const searchInput =
    document.getElementById("search");

const filterType =
    document.getElementById("filter-type");

const dateFilter =
    document.getElementById("date-filter");

const sortTransactions =
    document.getElementById("sort-transactions");



function applyFilters() {

    const keyword =
        searchInput.value
            .trim()
            .toLowerCase();

    const selectedType =
        filterType.value;

    const selectedPeriod =
        dateFilter.value;

    const today = new Date();

    const filteredTransactions =
        transactions.filter(transaction => {

            // Search
            const matchesSearch =

                transaction.title
                    .toLowerCase()
                    .includes(keyword) ||

                transaction.category
                    .toLowerCase()
                    .includes(keyword);


            // Transaction Type
            const matchesType =

                selectedType === "all" ||

                transaction.type === selectedType;


            // Date
            const transactionDate =
                new Date(transaction.date);

            let matchesDate = true;


            // This Week
            if (selectedPeriod === "week") {

                const startOfWeek =
                    new Date(today);

                startOfWeek.setDate(
                    today.getDate() -
                    today.getDay()
                );

                startOfWeek.setHours(
                    0, 0, 0, 0
                );

                matchesDate =
                    transactionDate >= startOfWeek;

            }


            // This Month
            else if (
                selectedPeriod === "month"
            ) {

                matchesDate =

                    transactionDate.getMonth() ===
                        today.getMonth() &&

                    transactionDate.getFullYear() ===
                        today.getFullYear();

            }


            // Last Month
            else if (
                selectedPeriod === "last-month"
            ) {

                const lastMonthDate =
                    new Date(
                        today.getFullYear(),
                        today.getMonth() - 1
                    );

                matchesDate =

                    transactionDate.getMonth() ===
                        lastMonthDate.getMonth() &&

                    transactionDate.getFullYear() ===
                        lastMonthDate.getFullYear();

            }


            // This Year
            else if (
                selectedPeriod === "year"
            ) {

                matchesDate =

                    transactionDate.getFullYear() ===
                    today.getFullYear();

            }





            return (

                matchesSearch &&
                matchesType &&
                matchesDate

            );

        });





// ======================================
// Sort Transactions
// ======================================

const selectedSort =
    sortTransactions.value;

filteredTransactions.sort((a, b) => {

   if (selectedSort === "newest") {

       return b.date.localeCompare(a.date);

   }

  if (selectedSort === "oldest") {

       return a.date.localeCompare(b.date);

  }

    if (selectedSort === "highest") {

        return b.amount - a.amount;

    }

    if (selectedSort === "lowest") {

        return a.amount - b.amount;

    }

    if (selectedSort === "az") {

        return a.title.localeCompare(b.title);

    }

    return 0;

});


    renderTransactions(filteredTransactions);

}


// ======================================
// Filter Events
// ======================================

searchInput.addEventListener(
    "input",
    applyFilters
);

filterType.addEventListener(
    "change",
    applyFilters
);

dateFilter.addEventListener(
    "change",
    applyFilters
);





sortTransactions.addEventListener(
    "change",
    applyFilters
);