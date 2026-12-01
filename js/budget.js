// ======================================
// Budget State
// ======================================

let budgets = loadBudgets();

// ======================================
// Save Budget
// ======================================

function addBudget(category, amount) {

    const numericAmount = Number(amount);

    if (
        !category ||
        !Number.isFinite(numericAmount) ||
        numericAmount <= 0
    ) {

        showToast(
            "Please enter a valid budget category and amount.",
            "warning"
        );

        return;

    }

    const existing = budgets.find(
        budget => budget.category === category
    );

    if (existing) {

        existing.amount = numericAmount;

    } else {

        budgets.push({
            category,
            amount: numericAmount
        });

    }

    saveBudgets(budgets);

    renderBudgets();

}





// ======================================
// Budget Form
// ======================================

const budgetForm = document.getElementById("budget-form");

budgetForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const category =
        document.getElementById("budget-category").value;

    const amount =
        document.getElementById("budget-amount").value;

    addBudget(category, amount);

    budgetForm.reset();

});



function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}



// ======================================
// Render Budgets
// ======================================

function renderBudgets() {

    const budgetList =
        document.getElementById("budget-list");

    const allTransactions = loadTransactions();

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    budgetList.innerHTML = "";

    budgets.forEach(budget => {

        const spent = allTransactions
            .filter(transaction => {

                const date =
                    new Date(transaction.date);

                return (
                    transaction.type === "expense" &&
                    transaction.category === budget.category &&
                    date.getMonth() === currentMonth &&
                    date.getFullYear() === currentYear
                );

            })
            .reduce(
                (total, transaction) =>
                    total + transaction.amount,
                0
            );

        const remaining =
            budget.amount - spent;

        const percentage =
            (spent / budget.amount) * 100;

        const progressPercentage =
            Math.min(percentage, 100);

        let statusClass = "success";

        if (percentage >= 90) {

            statusClass = "danger";

        } else if (percentage >= 70) {

            statusClass = "warning";

        }

        budgetList.innerHTML += `

            <div class="analytics-card budget-card">

                <h3>${escapeHTML(budget.category)}</h3>

                <p>
                    <strong>Budget:</strong>
                    ${formatCurrency(budget.amount)}
                </p>

                <p>
                    <strong>Spent:</strong>
                    ${formatCurrency(spent)}
                </p>

                <p>
                    <strong>Remaining:</strong>
                    ${formatCurrency(remaining)}
                </p>

                <div class="budget-progress">

                    <div
                        class="budget-progress-fill ${statusClass}"
                        style="width: ${progressPercentage}%;">
                    </div>

                </div>

                <p class="budget-percent">

                    ${percentage.toFixed(0)}% used

                </p>

                ${
                    remaining < 0
                        ? `
                            <p class="budget-exceeded">
                                ⚠ Budget Exceeded
                            </p>
                        `
                        : ""
                }

                <div class="budget-actions">

                    <button
                        class="edit-budget-btn"
                        data-category="${escapeHTML(budget.category)}"

                        <i class="fa-solid fa-pen"></i>
                        Edit

                    </button>

                    <button
                        class="delete-budget-btn"
                        data-category="${escapeHTML(budget.category)}"

                        <i class="fa-solid fa-trash"></i>
                        Delete

                    </button>

                </div>

            </div>

        `;

    });

}

renderBudgets();







// ======================================
// Edit Budget Modal
// ======================================

const editBudgetModal =
    document.getElementById("edit-budget-modal");

const cancelEditBudgetBtn =
    document.getElementById("cancel-edit-budget");

const confirmEditBudgetBtn =
    document.getElementById("confirm-edit-budget");

const editBudgetCategory =
    document.getElementById("edit-budget-category");

const editBudgetAmount =
    document.getElementById("edit-budget-amount");

let budgetToEdit = null;


// Open Edit Budget Modal
document.addEventListener("click", function (e) {

    const btn = e.target.closest(".edit-budget-btn");

    if (!btn) return;

    const category = btn.dataset.category;

    const budget = budgets.find(
        budget => budget.category === category
    );

    if (!budget) return;

    budgetToEdit = category;

    editBudgetCategory.textContent =
        `Editing ${category} budget`;

    editBudgetAmount.value = budget.amount;

    editBudgetModal.classList.add("active");

});


// Confirm Edit
confirmEditBudgetBtn.addEventListener("click", function () {

    if (!budgetToEdit) return;

    const newAmount =
        Number(editBudgetAmount.value);

    if (!newAmount || newAmount <= 0) {

        showToast(
            "Please enter a valid budget amount.",
            "warning"
        );

        return;

    }

    const budget = budgets.find(
        budget => budget.category === budgetToEdit
    );

    if (!budget) return;

    budget.amount = newAmount;

    saveBudgets(budgets);

    renderBudgets();

    editBudgetModal.classList.remove("active");

    budgetToEdit = null;

    showToast(
        "Budget updated successfully!"
    );

});


// Cancel Edit
cancelEditBudgetBtn.addEventListener("click", function () {

    editBudgetModal.classList.remove("active");

    budgetToEdit = null;

});






// ======================================
// Delete Budget Modal
// ======================================

const deleteBudgetModal =
    document.getElementById("delete-budget-modal");

const cancelDeleteBudgetBtn =
    document.getElementById("cancel-delete-budget");

const confirmDeleteBudgetBtn =
    document.getElementById("confirm-delete-budget");

let budgetToDelete = null;


// Open Delete Budget Modal
document.addEventListener("click", function (e) {

    const btn = e.target.closest(".delete-budget-btn");

    if (!btn) return;

    budgetToDelete = btn.dataset.category;

    deleteBudgetModal.classList.add("active");

});


// Confirm Delete
confirmDeleteBudgetBtn.addEventListener("click", function () {

    if (!budgetToDelete) return;

    budgets = budgets.filter(
        budget => budget.category !== budgetToDelete
    );

    saveBudgets(budgets);

    renderBudgets();

    deleteBudgetModal.classList.remove("active");

    budgetToDelete = null;

    showToast(
        "Budget deleted.",
        "error"
    );

});


// Cancel Delete
cancelDeleteBudgetBtn.addEventListener("click", function () {

    deleteBudgetModal.classList.remove("active");

    budgetToDelete = null;

});











// ======================================
// Clear All Budgets
// ======================================

const clearBudgetsBtn =
    document.getElementById("clear-budgets-btn");

const clearBudgetsModal =
    document.getElementById("clear-budgets-modal");

const cancelClearBudgets =
    document.getElementById("cancel-clear-budgets");

const confirmClearBudgets =
    document.getElementById("confirm-clear-budgets");


// Open modal
clearBudgetsBtn.addEventListener("click", () => {

    clearBudgetsModal.classList.add("active");

});


// Cancel clear
cancelClearBudgets.addEventListener("click", () => {

    clearBudgetsModal.classList.remove("active");

});


// Confirm clear
confirmClearBudgets.addEventListener("click", () => {

    budgets = [];

    saveBudgets(budgets);

    renderBudgets();

    clearBudgetsModal.classList.remove("active");

    showToast(
        "All budgets have been cleared.",
        "success"
    );

});
