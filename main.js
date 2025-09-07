// Use Fawaz Ahmed's free currency API (no API key needed)
const CURRENCY_API = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/{from}.json";

// Get DOM elements
const fromcurrency = document.getElementById('fromCurrency');
const tocurrency = document.getElementById('toCurrency');
const convertBtn = document.querySelector('.exchange button');
const amountInput = document.getElementById('amount');
const resultInput = document.getElementById('result');

// Populate select elements with all currencies from countryList
function populateCurrencySelect(selectElement) {
    for (const code in countryList) {
        const option = document.createElement('option');
        option.value = code;
        option.textContent = code;
        selectElement.appendChild(option);
    }
}
populateCurrencySelect(fromcurrency);
populateCurrencySelect(tocurrency);

// Fetch exchange rate and convert
const getExchangeRate = async (fromCurrency, toCurrency) => {
    const url = CURRENCY_API.replace('{from}', fromCurrency.toLowerCase());
    const response = await fetch(url);
    if (!response.ok) throw new Error("API error");
    const data = await response.json();
    if (!data[fromCurrency.toLowerCase()] || !data[fromCurrency.toLowerCase()][toCurrency.toLowerCase()]) {
        throw new Error("Rate not found");
    }
    return data[fromCurrency.toLowerCase()][toCurrency.toLowerCase()];
};

// Handle convert button click
convertBtn.addEventListener('click', async () => {
    const from = fromcurrency.value;
    const to = tocurrency.value;
    const amount = parseFloat(amountInput.value);

    if (!from || !to || isNaN(amount) || amount <= 0) {
        resultInput.value = "Enter valid amount and select currencies";
        return;
    }

    resultInput.value = "Converting...";
    try {
        const rate = await getExchangeRate(from, to);
        resultInput.value = (amount * rate).toFixed(4);
    } catch (err) {
        resultInput.value = "Conversion failed";
    }
});
