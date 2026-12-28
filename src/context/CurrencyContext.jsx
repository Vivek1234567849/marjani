import { createContext, useContext, useEffect, useState } from 'react';

const CURRENCY_STORAGE_KEY = 'marjani_currency_v1';
const USD_RATE = 0.74;

const CurrencyContext = createContext({
  currency: 'CAD',
  setCurrency: () => {},
  convertAmount: (cad) => cad,
  formatPrice: (cad) => `$${cad.toFixed(2)} CAD`,
});

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(() => {
    try {
      const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
      return saved === 'USD' ? 'USD' : 'CAD';
    } catch {
      return 'CAD';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // Ignore storage errors
    }
  }, [currency]);

  const convertAmount = (cadAmount) => {
    if (currency === 'USD') {
      return Math.round(cadAmount * USD_RATE);
    }
    return cadAmount;
  };

  const formatPrice = (cadAmount, includeDecimals = true) => {
    const val = convertAmount(cadAmount);
    const num = includeDecimals ? val.toFixed(2) : Math.round(val);
    return `$${num} ${currency}`;
  };

  return (
    <CurrencyContext.Provider
      value={{ currency, setCurrency, convertAmount, formatPrice }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
