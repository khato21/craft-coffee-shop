export const convertCurrency = async (fromCurrency, toCurrency, amount) => {
  const url = `/currency/currencies/convert/${fromCurrency}/${toCurrency}?amountFrom=${amount}`;

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error("Currency conversion failed");
  }

  return {
    amount: Number(data.data.amount),
    rate: Number(data.data.rate),
  };
};
