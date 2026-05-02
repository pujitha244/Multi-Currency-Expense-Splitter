// Fallback rates if API fails
const MOCK_RATES = {
  USD: 1,
  INR: 83.5,
  EUR: 0.92,
  GBP: 0.79
};

export const convertCurrency = async (amount, fromCurrency, toCurrency) => {
  if (fromCurrency === toCurrency) return amount;

  try {
    const apiKey = process.env.EXCHANGE_RATE_API_KEY;
    
    if (!apiKey || apiKey === 'mocked_key_for_now') {
      console.log('Using mock exchange rates');
      const inUSD = amount / (MOCK_RATES[fromCurrency] || 1);
      return inUSD * (MOCK_RATES[toCurrency] || 1);
    }

    const response = await fetch(`https://v6.exchangerate-api.com/v6/${apiKey}/pair/${fromCurrency}/${toCurrency}/${amount}`);
    const data = await response.json();
    
    if (data && data.conversion_result) {
      return data.conversion_result;
    }
    throw new Error('Invalid API response');
  } catch (error) {
    console.error('Currency conversion error fallback to mock:', error.message);
    const inUSD = amount / (MOCK_RATES[fromCurrency] || 1);
    return inUSD * (MOCK_RATES[toCurrency] || 1);
  }
};
