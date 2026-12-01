

const deleteModal = document.getElementById("delete-modal");

const cancelDeleteBtn = document.getElementById("cancel-delete");

const confirmDeleteBtn = document.getElementById("confirm-delete");

let transactionToDelete = null;

// ======================================
// Create Transaction
// ======================================

function createTransaction(title, amount, category, type, date) {

    return {
        id: generateID(),
        title,
        amount: Number(amount),
        category,
        type,
        date
    };

}

// ======================================
// Add Transaction
// ======================================

function addTransaction(transaction) {

    transactions.push(transaction);

    updateStorage();

    renderTransactions();

    renderBudgets();

    updateStatistics();

}

// ======================================
// Delete Transaction
// ======================================


function deleteTransaction(id) {

    transactionToDelete = id;

    deleteModal.classList.add("active");


}



// ======================================
// Confirm Delete
// ======================================

confirmDeleteBtn.addEventListener("click", () => {

    if (!transactionToDelete) return;

    transactions = transactions.filter(
        transaction =>
            transaction.id !== transactionToDelete
    );

    updateStorage();

    renderTransactions();

    renderBudgets();

    updateStatistics();

    deleteModal.classList.remove("active");

    transactionToDelete = null;

    showToast(
        "Transaction deleted.",
        "error"
    );

});


// ======================================
// Cancel Delete
// ======================================

cancelDeleteBtn.addEventListener("click", () => {

    deleteModal.classList.remove("active");

    transactionToDelete = null;

});



// ======================================
// Update Transaction
// ======================================

function updateTransaction(updatedTransaction) {

    transactions = transactions.map(transaction =>

        transaction.id === updatedTransaction.id

            ? updatedTransaction

            : transaction

    );

    updateStorage();

    renderTransactions();

    renderBudgets();

    updateStatistics();

}