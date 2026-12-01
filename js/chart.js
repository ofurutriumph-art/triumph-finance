// ======================================
// Finance Chart
// ======================================

let financeChart;

// ======================================
// Category Chart
// ======================================

let categoryChart;

// ======================================
// Render Chart
// ======================================

function renderChart() {

    const income = transactions
        .filter(transaction => transaction.type === "income")
        .reduce((sum, transaction) => sum + transaction.amount, 0);

    const expense = transactions
        .filter(transaction => transaction.type === "expense")
        .reduce((sum, transaction) => sum + transaction.amount, 0);

    const canvas = document.getElementById("financeChart");

        if (!canvas) return;

    const ctx = canvas.getContext("2d");

        if (financeChart) {

            financeChart.destroy();

        }

    financeChart = new Chart(ctx, {

        type: "doughnut",

        data: {

            labels: ["Income", "Expense"],

            datasets: [

                {

                    data: [income, expense],

                    backgroundColor: [

                        "#22c55e",
                        "#f97316"

                    ],

                    borderWidth: 2

                }

            ]

        },

options: {

    responsive: true,

    maintainAspectRatio: false,

    cutout: "70%",

    animation: {

        animateRotate: true,

        duration: 1200

    },

    plugins: {

        legend: {

            position: "bottom",

            labels: {

                usePointStyle: true,

                padding: 20,

                font: {

                    size: 14

                }

            }

        },

        tooltip: {

            callbacks: {

                label: function(context){

                    const total = context.dataset.data.reduce(
                        (sum, value) => sum + value,
                        0
                    );

                    const value = context.raw;

                    const percentage = total === 0
                        ? 0
                        : ((value / total) * 100).toFixed(1);

                    return `${context.label}: ${formatCurrency(value)} (${percentage}%)`;

                }

            }

        }

    }

}

    });

}


// ======================================
// Category Chart
// ======================================

function renderCategoryChart() {

    const expenses = transactions.filter(

        transaction => transaction.type === "expense"

    );

    const categories = {};

    expenses.forEach(transaction => {

        if (categories[transaction.category]) {

            categories[transaction.category] += transaction.amount;

        } else {

            categories[transaction.category] = transaction.amount;

        }

    });

   const canvas = document.getElementById("categoryChart");

        if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (categoryChart) {

        categoryChart.destroy();

    }

    categoryChart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: Object.keys(categories),

            datasets: [

                {

                    label: "Expenses",

                    data: Object.values(categories),

                    borderRadius: 8

                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    display: false

                }

            },

            scales: {

                y: {

                    beginAtZero: true

                }

            }

        }

    });

}