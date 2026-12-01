// Protect CSV text from spreadsheet formula injection
function formatCSVValue(value) {

    let text = String(value ?? "");

    if (
        typeof value !== "number" &&
        /^[\u0000-\u0020]*[=+\-@]/.test(text)
    ) {
        text = "'" + text;
    }

    return `"${text.replace(/"/g, '""')}"`;

}



// ======================================
// Export Transactions to CSV
// ======================================

const exportBtn = document.getElementById("export-btn");

exportBtn.addEventListener("click", function () {

    if (transactions.length === 0) {

        showToast(
            "No transactions to export.",
            "warning"
        );

        return;

    }

    const headers = [
        "Title",
        "Amount",
        "Category",
        "Type",
        "Date"
    ];

    const rows = transactions.map(transaction => [

        transaction.title,

        transaction.amount,

        transaction.category,

        transaction.type,

        transaction.date

    ]);

    const csvContent = [

        headers,

        ...rows

    ]
    .map(row =>
        row.map(formatCSVValue).join(",")
    )
        .join("\n");

    const blob = new Blob(
        [csvContent],
        {
            type: "text/csv;charset=utf-8;"
        }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "triumph-finance-transactions.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);

    showToast(
        "Transactions exported successfully!"
    );

});