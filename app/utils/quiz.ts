import { getNameFromCioc, getCountriesCache } from "./countryCache";

function shuffle(array: string[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

function createOptions(answer: string, alternatives: string[]) {
  const uniqueAlternatives = [...new Set(alternatives)].filter(
    (option) => option !== answer,
  );

  return shuffle([answer, ...uniqueAlternatives.slice(0, 3)]);
}

export const generateQuestions = ((country: any) => {
    const countries = getCountriesCache();
  const capitalAnswer = String(country.capital ?? "Unknown");
  const regionAnswer = String(country.region ?? "Unknown");
  const currencyAnswer = String(country.currencies?.[0]?.code ?? "Unknown");
  const populationAnswer = String(country.population ?? "0");
    const capitals = countries
      .map((cachedCountry) => cachedCountry.capital)
      .filter((capital): capital is string => Boolean(capital));
    const currencyCodes = countries
      .flatMap((cachedCountry) => cachedCountry.currencies ?? [])
      .map((currency) => currency.code)
      .filter((code): code is string => Boolean(code));
    const populations = countries
      .map((cachedCountry) => cachedCountry.population?.toString())
      .filter((population): population is string => Boolean(population));
    const countriesBorders = getNameFromCioc(country.borders);
    const borderNames = countriesBorders
      .map((borderCountry) => borderCountry.name)
      .slice(0, 3);
    const fillerNames = shuffle(
      countries
        .filter(
          (cachedCountry) =>
            cachedCountry.name !== country.name &&
            !borderNames.includes(cachedCountry.name),
        )
        .map((cachedCountry) => cachedCountry.name),
    ).slice(0, 4 - borderNames.length);
    const nonBorderAnswer = fillerNames[0] ?? "None of the above";
    const otherRegions = shuffle([
      "Africa",
      "Asia",
      "Europe",
      "North America",
      "South America",
      "Oceania",
    ]).filter((region) => region !== regionAnswer).slice(0, 3);
   return [

  {
    question: `What is the capital of this country?`,
    options: createOptions(capitalAnswer, [
      "Chittagong",
      "Kathmandu",
      "Colombo",
      ...capitals,
    ]),
    answer: capitalAnswer
  },

  {
    question: `Which region is this country located in?`,
    options: createOptions(regionAnswer, otherRegions),
    answer: regionAnswer
  },

  {
    question: `What is the currency code of this country?`,
    options: createOptions(currencyAnswer, [
      "USD",
      "EUR",
      "GBP",
      ...currencyCodes,
    ]),
    answer: currencyAnswer
  },
  {
    question: `What is the population of this country?`,
    options: createOptions(populationAnswer, [
      "1000000",
      "5000000",
      "10000000",
      ...populations,
    ]),
    answer: populationAnswer
  },
  {
    question: `Which of these countries does NOT border this country?`,
    options: createOptions(nonBorderAnswer, [...borderNames, ...fillerNames]),
    answer: nonBorderAnswer
  }
  
]});