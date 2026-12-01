// ======================================
// DOM Elements
// ======================================

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const savingsEl = document.getElementById("savings");

const transactionList = document.getElementById("transaction-list");

// ======================================
// Dashboard
// ======================================

function updateDashboard() {

    const income = transactions
        .filter(item => item.type === "income")
        .reduce((sum, item) => sum + item.amount, 0);

    const expense = transactions
        .filter(item => item.type === "expense")
        .reduce((sum, item) => sum + item.amount, 0);

    const balance = income - expense;

    balanceEl.textContent = formatCurrency(balance);
    incomeEl.textContent = formatCurrency(income);
    expenseEl.textContent = formatCurrency(expense);
    savingsEl.textContent = formatCurrency(balance);

}

// ======================================
// Empty State
// ======================================

function renderEmptyState() {

    transactionList.innerHTML = `

        <div class="empty-state">

            <i class="fa-solid fa-wallet"></i>

            <h3>No Transactions Yet</h3>

            <p>Add your first transaction to get started.</p>

        </div>

    `;

}

// ======================================
// Render Transactions
// ======================================

function renderTransactions(data = transactions) {

    if (data.length === 0) {

        renderEmptyState();

    } else {

        transactionList.innerHTML = "";


        data.forEach(transaction => {

            
    const card = document.createElement("div");

card.className = `transaction-card ${transaction.type}`;

const details = document.createElement("div");

const title = document.createElement("h3");
title.textContent = transaction.title;

const category = document.createElement("p");
category.textContent = transaction.category;

const date = document.createElement("small");
date.textContent = formatDate(transaction.date);

details.append(title, category, date);

const right = document.createElement("div");
right.className = "transaction-right";

const amount = document.createElement("h3");
amount.textContent =
    `${transaction.type === "income" ? "+" : "-"} ${formatCurrency(transaction.amount)}`;

const actions = document.createElement("div");
actions.className = "transaction-actions";

const editButton = document.createElement("button");
editButton.className = "edit-btn";
editButton.dataset.id = transaction.id;
editButton.setAttribute("aria-label", "Edit transaction");

const editIcon = document.createElement("i");
editIcon.className = "fa-solid fa-pen";
editButton.appendChild(editIcon);

const deleteButton = document.createElement("button");
deleteButton.className = "delete-btn";
deleteButton.dataset.id = transaction.id;
deleteButton.setAttribute("aria-label", "Delete transaction");

const deleteIcon = document.createElement("i");
deleteIcon.className = "fa-solid fa-trash";
deleteButton.appendChild(deleteIcon);

actions.append(editButton, deleteButton);
right.append(amount, actions);

card.append(details, right);

transactionList.appendChild(card);
               
            });

    }


    // ======================================
    // Update ALL Dashboard Data
    // ======================================

    updateDashboard();

    adjustFinancialAmounts();

    updateMonthlyAnalytics();

    renderChart();

    renderCategoryChart();

}






// ======================================
// Monthly Analytics
// ======================================

function updateMonthlyAnalytics() {

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const monthlyTransactions = transactions.filter(transaction => {

        const date = new Date(transaction.date);

        return (
            date.getMonth() === currentMonth &&
            date.getFullYear() === currentYear
        );

    });
        


    const income = monthlyTransactions
        .filter(transaction => transaction.type === "income")
        .reduce((sum, transaction) => sum + transaction.amount, 0);

    const expense = monthlyTransactions
        .filter(transaction => transaction.type === "expense")
        .reduce((sum, transaction) => sum + transaction.amount, 0);

    document.getElementById("month-income").textContent =
        formatCurrency(income);

    document.getElementById("month-expense").textContent =
        formatCurrency(expense);

    document.getElementById("month-savings").textContent =
        formatCurrency(income - expense);

    document.getElementById("month-count").textContent =
        monthlyTransactions.length;

}









// ======================================
// Close Modal When Clicking Outside
// ======================================

const modals = document.querySelectorAll(".modal");

modals.forEach(modal => {

    modal.addEventListener("click", function (e) {

        if (e.target === modal) {

            modal.classList.remove("active");

        }

    });

});


// ======================================
// Close Modal With Escape Key
// ======================================

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        const activeModal =
            document.querySelector(".modal.active");

        if (activeModal) {

            activeModal.classList.remove("active");

        }

    }

});