import input from 'sync-input'


const exchangeRates = [
  { currency: 'USD', rate: 1.0 },
  { currency: 'JPY', rate: 113.5 },
  { currency: 'EUR', rate: 0.89 },
  { currency: 'RUB', rate: 74.36 },
  { currency: 'GBP', rate: 0.75 },
];

// const input = require('sync-input');

function showMenu() {
  console.log('What do you want to do?');
  console.log('1-Convert currencies 2-Exit program');
}

function currencyExists(currency) {
  return exchangeRates.some(item => item.currency === currency);
}

console.log('Welcome to Currency Converter!');
exchangeRates.forEach(({currency, rate}) => {
  console.log(`1 USD equals ${rate} ${currency}`);
});

showMenu();

while (true) {
  const userInput = input();

  if (userInput === '1') {
    console.log('What do you want to convert?');
    const currencyFrom = input('From: ').toUpperCase();

    if (!currencyExists(currencyFrom)) {
      console.log('Unknown currency');
      showMenu();
      continue;
    }

    const currencyTo = input('To: ').toUpperCase();

    if (!currencyExists(currencyTo)) {
      console.log('Unknown currency');
      showMenu();
      continue;
    }

    const amount = Number(input('Amount: '));

    if (isNaN(amount)) {
      console.log('The amount has to be a number');
      showMenu();
      continue;
    }

    if (amount < 1) {
      console.log('The amount cannot be less than 1');
      showMenu();
      continue;
    }

    const currencyDataTo = exchangeRates.find(item => item.currency === currencyTo);
    const currencyDataFrom = exchangeRates.find(item => item.currency === currencyFrom);
    const result = (amount * currencyDataTo.rate / currencyDataFrom.rate).toFixed(4);
    console.log(`Result: ${amount} ${currencyFrom} equals ${result} ${currencyTo}`);
    showMenu();

  } else if (userInput === '2') {
    console.log('Have a nice day!');
    break;
  } else {
    console.log('Unknown input');
    showMenu();
  }
}