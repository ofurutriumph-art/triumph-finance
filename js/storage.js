// ======================================
// Local Storage
// ======================================

const STORAGE_KEY = "triumph-finance-transactions";

// Load Transactions
function loadTransactions() {

    const data = localStorage.getItem(STORAGE_KEY);

    return data ? JSON.parse(data) : [];

}

// Save Transactions
function saveTransactions(transactions) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(transactions)
    );

}

