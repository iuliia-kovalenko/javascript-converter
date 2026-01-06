import input from 'sync-input';

const exchangeRates = [
  { currency: 'USD', rate: 1.0 },
  { currency: 'JPY', rate: 113.5 },
  { currency: 'EUR', rate: 0.89 },
  { currency: 'RUB', rate: 74.36 },
  { currency: 'GBP', rate: 0.75 },
];

console.log('Welcome to Currency Converter! ');
exchangeRates.forEach(({currency, rate}) => {
  console.log(`1 USD equals ${rate} ${currency}`);
})
