// ======================================
// Generate Unique ID
// ======================================

function generateID() {

    return Date.now().toString() + Math.random().toString(16).slice(2);

}

// ======================================
// Currency Formatter
// ======================================

function formatCurrency(amount) {

    const currency =
        localStorage.getItem("currency") || "NGN";

    const currencyLocales = {

        NGN: "en-NG",

        USD: "en-US",

        GBP: "en-GB",

        EUR: "de-DE"

    };

    const locale =
        currencyLocales[currency] || "en-NG";

    return new Intl.NumberFormat(locale, {

        style: "currency",

        currency: currency,

        minimumFractionDigits: 2

    }).format(amount);

}


// ======================================
// Date Formatter
// ======================================

function formatDate(date) {

    return new Date(date).toLocaleDateString("en-NG", {

        day: "numeric",

        month: "short",

        year: "numeric"
    
    });

}






// ======================================
// Responsive Financial Amounts
// ======================================

function adjustFinancialAmounts() {

    const amounts =
        document.querySelectorAll(
            ".summary .card h2, " +
            ".analytics-card h3, " +
            ".stat-card h3, " +
            ".transaction-right h3"
        );

    amounts.forEach(amount => {

        amount.style.fontSize = "";

        while (
            amount.scrollWidth > amount.clientWidth &&
            parseFloat(
                getComputedStyle(amount).fontSize
            ) > 12
        ) {

            amount.style.fontSize =
                `${parseFloat(
                    getComputedStyle(amount).fontSize
                ) - 1}px`;

        }

    });

}



window.addEventListener(
    "resize",
    adjustFinancialAmounts
);