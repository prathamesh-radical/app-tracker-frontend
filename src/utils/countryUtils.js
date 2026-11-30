import { getCountriesForCurrency } from "currency-country";
import { parsePhoneNumberFromString } from "libphonenumber-js";

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
const representativeCountryByCurrency = { EUR: "DE" };

export function getCountryNameFromCurrency(currency) {
    const currencyCode = typeof currency === "string" ? currency.trim().toUpperCase() : "";
    const countryCodes = getCountriesForCurrency(currencyCode);
    const countryCodeFromCurrency = currencyCode.slice(0, 2);
    const countryCode = countryCodes.includes(countryCodeFromCurrency)
        ? countryCodeFromCurrency
        : representativeCountryByCurrency[currencyCode] || countryCodes[0];

    return countryCode ? regionNames.of(countryCode) || countryCode : "";
}

export function getCountryNameFromPhoneNumber(phoneNumber) {
    const normalizedPhoneNumber =
        typeof phoneNumber === "string" ? phoneNumber.trim() : "";
    if (!normalizedPhoneNumber.startsWith("+")) {
        return "";
    }

    const countryCode = parsePhoneNumberFromString(normalizedPhoneNumber)?.country;
    return countryCode ? regionNames.of(countryCode) || countryCode : "";
}
