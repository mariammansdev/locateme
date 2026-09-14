type CountryRecord = {
  name: string;
  cioc?: string;
  alpha3Code?: string;
  capital?: string;
  latlng?: [number, number];
  capitalInfo?: {
    latlng?: [number, number];
  };
  languages?: string[];
  [key: string]: any;
};

const COUNTRY_CACHE_KEY = "locateme-country-cache";
const COUNTRY_API_URL = "https://countries.dev/countries";

const isMissingValue = (value: unknown) =>
  value === undefined ||
  value === null ||
  value === "" ||
  (Array.isArray(value) && value.length === 0) ||
  (typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.keys(value).length === 0);

const fillMissingValues = (
  country: CountryRecord,
  details: CountryRecord,
): CountryRecord => {
  const merged = { ...country } as CountryRecord;

  for (const [key, detailValue] of Object.entries(details)) {
    const countryValue = merged[key];

    if (isMissingValue(countryValue)) {
      merged[key] = detailValue;
    } else if (
      typeof countryValue === "object" &&
      countryValue !== null &&
      !Array.isArray(countryValue) &&
      typeof detailValue === "object" &&
      detailValue !== null &&
      !Array.isArray(detailValue)
    ) {
      merged[key] = fillMissingValues(
        countryValue as CountryRecord,
        detailValue as CountryRecord,
      );
    }
  }

  return merged;
};

const hasMissingCountryData = (country: CountryRecord) =>
  [
    country.flags,
    country.borders,
    country.capital,
    country.currencies,
    country.languages,
    country.population,
    country.region,
    country.latlng ?? country.capitalInfo?.latlng,
  ].some(isMissingValue);

const fetchCountryDetails = async (name: string) => {
  try {
    const response = await fetch(
      `${COUNTRY_API_URL}/name/${encodeURIComponent(name)}`,
    );

    if (!response.ok) return null;

    const data = (await response.json()) as CountryRecord[] | CountryRecord;
    return Array.isArray(data) ? data[0] ?? null : data;
  } catch {
    return null;
  }
};

export const enrichCountries = async (countries: CountryRecord[]) => {
  const enriched = await Promise.all(
    countries.map(async (country) => {
      if (!country.name || !hasMissingCountryData(country)) {
        return country;
      }

      const details = await fetchCountryDetails(country.name);
      return details ? fillMissingValues(country, details) : country;
    }),
  );

  return enriched;
};


export const getNameFromCioc = (codes: string[] | undefined) => {
    const allCountries = getCountriesCache();

    const borderCountries = (codes ?? [])
      .map((code) =>
        allCountries.find(
          (country: any) =>
            country?.cioc === code || country?.alpha3Code === code,
        ),
      )
      .filter((country): country is { name: string } =>
        Boolean(country && country.name),
      );

    return borderCountries;
};

export const isExcludedCountryName = (name: string | undefined) =>
  name?.trim().toLowerCase() === "israel";

export const isExcludedCountry = (country: CountryRecord | null | undefined) =>
  isExcludedCountryName(country?.name);

export const saveCountriesCache = (countries: CountryRecord[] | null | undefined) => {
  if (!Array.isArray(countries) || countries.length === 0) {
    return [] as CountryRecord[];
  }

  const normalized = countries.filter(
    (country) => !isExcludedCountry(country),
  ) as CountryRecord[];

  if (typeof globalThis !== "undefined") {
    (globalThis as typeof globalThis & {
      __locatemeCountries?: CountryRecord[];
    }).__locatemeCountries = normalized;
  }

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(COUNTRY_CACHE_KEY, JSON.stringify(normalized));
    } catch {
      // Ignore localStorage failures and keep the in-memory cache only.
    }
  }

  return normalized;
};

export const getCountriesCache = (): CountryRecord[] => {
  if (typeof globalThis !== "undefined") {
    const cached = (globalThis as typeof globalThis & {
      __locatemeCountries?: CountryRecord[];
    }).__locatemeCountries;

    if (Array.isArray(cached) && cached.length > 0) {
      return cached.filter((country) => !isExcludedCountry(country));
    }
  }

  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(COUNTRY_CACHE_KEY);
      if (!raw) {
        return [];
      }

      const parsed = JSON.parse(raw) as CountryRecord[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        if (typeof globalThis !== "undefined") {
          (globalThis as typeof globalThis & {
            __locatemeCountries?: CountryRecord[];
          }).__locatemeCountries = parsed;
        }

        return parsed.filter((country) => !isExcludedCountry(country));
      }
    } catch {
      // Ignore parse errors and return an empty list.
    }
  }

  return [];
};
