// ======================================
// Budget Storage
// ======================================

const BUDGET_STORAGE_KEY = "triumph-finance-budgets";

function loadBudgets() {

    const data = localStorage.getItem(BUDGET_STORAGE_KEY);

    return data ? JSON.parse(data) : [];

}

function saveBudgets(budgets) {

    localStorage.setItem(
        BUDGET_STORAGE_KEY,
        JSON.stringify(budgets)
    );

}