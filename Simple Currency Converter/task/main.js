console.log('Welcome to Currency Converter!');
// We have imported the 'sync-input' package for you.
// You will use this in later stages.
// This package allows you to get user input.
// Like so:
// let name = input("Type your name: ");
// let age = Number(input("Type your age: "));
const input = require('sync-input');
const exchangeRates = [
  { currency: 'USD', rate: 1.0 },
  { currency: 'JPY', rate: 113.5 },
  { currency: 'EUR', rate: 0.89 },
  { currency: 'RUB', rate: 74.36 },
  { currency: 'GBP', rate: 0.75 },
];

exchangeRates.forEach(({currency, rate}) => {
  console.log(`1 USD equals ${rate} ${currency}`);
})


