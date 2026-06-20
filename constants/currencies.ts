export interface CurrencyMeta {
  code: string;
  symbol: string;
  name: string;
  minorUnitLabel: string;
}

export const CURRENCIES: CurrencyMeta[] = [
  { code: "INR", symbol: "₹", name: "Indian Rupee", minorUnitLabel: "paise" },
  { code: "USD", symbol: "$", name: "US Dollar", minorUnitLabel: "cents" },
  { code: "EUR", symbol: "€", name: "Euro", minorUnitLabel: "cents" },
  { code: "GBP", symbol: "£", name: "British Pound", minorUnitLabel: "pence" },
  { code: "AED", symbol: "د.إ", name: "UAE Dirham", minorUnitLabel: "fils" },
  { code: "SGD", symbol: "S$", name: "Singapore Dollar", minorUnitLabel: "cents" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar", minorUnitLabel: "cents" },
];

export const DEFAULT_CURRENCY = "INR";

export const CURRENCY_MAP: Record<string, CurrencyMeta> = CURRENCIES.reduce(
  (acc, c) => ({ ...acc, [c.code]: c }),
  {}
);
