import { getCountriesForCurrency } from "currency-country";

const currencyCountryNames = new Intl.DisplayNames(["en"], { type: "region" });
const representativeCountryByCurrency = { EUR: "DE" };

export function getCountryNameFromCurrency(currency) {
    const currencyCode = typeof currency === "string" ? currency.trim().toUpperCase() : "";
    const countryCodes = getCountriesForCurrency(currencyCode);
    const countryCodeFromCurrency = currencyCode.slice(0, 2);
    const countryCode = countryCodes.includes(countryCodeFromCurrency)
        ? countryCodeFromCurrency
        : representativeCountryByCurrency[currencyCode] || countryCodes[0];

    return countryCode ? currencyCountryNames.of(countryCode) || countryCode : "";
}
