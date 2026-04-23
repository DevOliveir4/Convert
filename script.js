const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const form = document.querySelector("form");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result = document.getElementById("result");

const USD = 5.24;
const EUR = 6.04;
const GBP = 6.98;

// Manipulando o Input amount para receber apenas números
amount.addEventListener("input", () => { 
    const hasCaractersRegex = /\D+/g;
    amount.value = amount.value.replace(hasCaractersRegex, ""); 
})

// Capturando o envento de submit do formulário
form.onsubmit = (event) => {
    event.preventDefault();

    switch (currency.value) {
        case "USD":
            convertCurrency(amount.value, USD, "US$");
            break;
        case "EUR":
            convertCurrency(amount.value, EUR, "€");
            break;
        case "GBP":
            convertCurrency(amount.value, GBP, "£");
            break;
    }
}


function convertCurrency(amount, prince, symbol) {
    
        try {
            //Calculando dimamicamente os valores
            description.textContent = `${symbol}1,00 = R$${prince.toString().replace(".", ", ")}`;
            var resultAmount = amount * prince;
            result.textContent = `R$${resultAmount.toFixed(2).toString().replace(".", ",")} `;

            //Aplica a classe que exibe o footer para mostrar o resultado.
            footer.classList.add("show-result");
        } catch (error) {
            //Remove a classe d footer removendo ele da tela.
            console.log(error);
            footer.classList.remove("show-result");
            console.log("Não foi possível converter. Tente novamente mais tarde.");
        }
}



