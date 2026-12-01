// ======================================
// Financial Statistics
// ======================================

function updateStatistics() {

    const totalTransactions =
        transactions.length;

    // ======================================
    // Income Transactions
    // ======================================

    const incomeTransactions =
        transactions.filter(
            transaction =>
                transaction.type === "income"
        );

    const totalIncome =
        incomeTransactions.reduce(
            (total, transaction) =>
                total + transaction.amount,
            0
        );

    const averageIncome =
        incomeTransactions.length > 0
            ? totalIncome / incomeTransactions.length
            : 0;

    // ======================================
    // Expense Transactions
    // ======================================

    const expenseTransactions =
        transactions.filter(
            transaction =>
                transaction.type === "expense"
        );

    const totalExpense =
        expenseTransactions.reduce(
            (total, transaction) =>
                total + transaction.amount,
            0
        );

    const averageExpense =
        expenseTransactions.length > 0
            ? totalExpense / expenseTransactions.length
            : 0;

    // ======================================
    // Highest Expense
    // ======================================

    const highestExpense =
        expenseTransactions.length > 0
            ? Math.max(
                ...expenseTransactions.map(
                    transaction => transaction.amount
                )
            )
            : 0;

    // ======================================
    // Highest Income
    // ======================================

    const highestIncome =
        incomeTransactions.length > 0
            ? Math.max(
                ...incomeTransactions.map(
                    transaction => transaction.amount
                )
            )
            : 0;

    // ======================================
    // Top Spending Category
    // ======================================

    const categoryTotals = {};

    expenseTransactions.forEach(transaction => {

        const category =
            transaction.category;

        categoryTotals[category] =
            (categoryTotals[category] || 0)
            + transaction.amount;

    });

    let topCategory = "None";
    let highestCategoryAmount = 0;

    for (const category in categoryTotals) {

        if (
            categoryTotals[category]
            > highestCategoryAmount
        ) {

            highestCategoryAmount =
                categoryTotals[category];

            topCategory = category;

        }

    }

    // ======================================
    // Update the UI
    // ======================================

    document.getElementById(
        "total-transactions"
    ).textContent = totalTransactions;

    document.getElementById(
        "average-income"
    ).textContent =
        formatCurrency(averageIncome);

    document.getElementById(
        "average-expense"
    ).textContent =
        formatCurrency(averageExpense);

    document.getElementById(
        "highest-expense"
    ).textContent =
        formatCurrency(highestExpense);

    document.getElementById(
        "highest-income"
    ).textContent =
        formatCurrency(highestIncome);

    document.getElementById(
        "top-category"
    ).textContent = topCategory;

}

updateStatistics();