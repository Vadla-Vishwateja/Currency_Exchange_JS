
async function convertCurrency() {

    let amount = Number(document.getElementById("amount").value);
    let fromCurrency = document.getElementById("fromCurrency").value;
    let toCurrency = document.getElementById("toCurrency").value;

    if (amount <= 0 || isNaN(amount)) {
        alert("Please enter a valid amount");
        return;
    }

    try {

        let url = "https://open.er-api.com/v6/latest/" + fromCurrency;

        let response = await fetch(url);

        let data = await response.json();

        if (data.result !== "success") {
            throw new Error("Unable to fetch exchange rates");
        }

        let rate = data.rates[toCurrency];

        let convertedAmount = amount * rate;

        let a=document.getElementById("result")
           a.innerHTML= amount + " " + fromCurrency + " = " +
            convertedAmount.toFixed(2) + " " + toCurrency;

    }
    catch (error) {

        a.innerHTML =
            "Something went wrong. Please try again.";

        console.log(error);
    }
}
