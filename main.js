const form = document.querySelector("form");
const lengthElm = document.querySelector(".length");
const resultElm = document.querySelector(".result");

let password = "";

const specialSymbols = [
  "!", '"', "#", "$", "%", "&", "'", "(", ")", "*", "+", ",", "-", ".", "/", 
  ":", ";", "<", "=", ">", "?", "@", 
  "[", "\\", "]", "^", "_", "`", 
  "{", "|", "}", "~"
];


const generatePassword = (length, number, symbol) => {
    password = "";
    resultElm.innerHTML = "";

    for (let i = 0; i < length; i++) {
        if (number === "on" && Math.random() < 0.5) {
            const number = Math.floor(Math.random() * 10);
            password = password + number;
        } else if (symbol === "on" && Math.random() < 0.5) {
            const symbolIndex = Math.floor(Math.random() * specialSymbols.length);
            const symbol = specialSymbols[symbolIndex]; 
            password = password + symbol;
        } else {
            const isCapital = Math.random() < 0.5 ? 65 : 97;
            const alphabetIndex = Math.floor(Math.random() * 26) + isCapital;
            const alphabet = String.fromCharCode(alphabetIndex);
            password = password + alphabet;
        }
    };

    resultElm.innerHTML = `Password: ${password}`;
    lengthElm.innerHTML = `Length: ${length}`;
}

generatePassword(10, false, false)

const updatePassword = () => {
    const data = new FormData(form);
    const { length, symbol, number } = Object.fromEntries(data.entries());
    
    generatePassword(length, number, symbol);
}

form.addEventListener("input", updatePassword);
