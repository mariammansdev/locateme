import type { Route } from "./+types/countries";
import { useState } from "react";
import { lazy, Suspense } from "react";
import CountriesDashboard from "~/components/CountriesDashboard";
import CountriesFilter from "~/components/CountriesFilter";
import AlphabeticalCountries from "~/components/AlphabeticalCountries";
import { enrichCountries, saveCountriesCache } from "~/utils/countryCache";
import africa from "../assets/africareg.png";
import americas from "../assets/americasreg.png";
import asia from "../assets/asiareg.png";
import euroe from "../assets/europereg.png";
import oceania from "../assets/oceaniareg.png";

const LocateMap = lazy(() => import("~/components/LocateMap"));

const regionBackgrounds: Record<string, string> = {
  Africa: africa,
  Americas: americas,
  Asia: asia,
  Europe: euroe,
  Oceania: oceania,
};

export async function clientLoader() {
  const response = await fetch("https://countries.dev/countries");
  const data = await response.json();
  const countries = Array.isArray(data) ? await enrichCountries(data) : [];
  return saveCountriesCache(countries);
}
const Countries = ({ loaderData }: Route.ComponentProps) => {
  const [search, setSearch] = useState<string>("");
  const [region, setRegion] = useState<string>("");

  const filteredCountries = [...loaderData]
    .sort((firstCountry: any, secondCountry: any) =>
      firstCountry.name.localeCompare(secondCountry.name),
    )
    .filter((country: any) => {
    const matchesSearch = country.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesRegion = region ? country.region === region : true;
    return matchesSearch && matchesRegion;
    });

  const handleSearch = (value: string) => {
    setSearch(value);
  };

  const handleRegion = (value: string) => {
    setRegion(value);
  };

  return (
    <div className="relative min-h-screen overflow-hidden p-1">
      {region && (
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${regionBackgrounds[region]})` }}
        >
          <div className="absolute inset-0 bg-black/45" />
        </div>
      )}

      <div className="relative z-10 mb-4 flex min-h-[25rem] flex-col gap-3 rounded-xl bg-[#0B0E14]/65 backdrop-blur-md text-white shadow-lg border border-blue-950 p-4 lg:flex-row lg:items-stretch">
        <div className="lg:w-2/5 lg:min-h-[25rem] lg:flex lg:flex-col">
          <Suspense fallback={<div>Loading map...</div>}>
            <LocateMap countries={filteredCountries} />
          </Suspense>
        </div>
        <div className="lg:w-3/5 lg:min-h-[25rem] lg:flex lg:flex-col">
          <CountriesDashboard filteredCountries={filteredCountries} />
        </div>
      </div>

      <div className="relative z-10  w-full mb-4 rounded-xl bg-[#0B0E14]/65 backdrop-blur-md text-white shadow-lg border border-blue-950 p-4">
        <CountriesFilter
          search={search}
          handleSearch={handleSearch}
          region={region}
          handleRegion={handleRegion}
        />
      </div>
      <AlphabeticalCountries countries={filteredCountries} />

    </div>
  );
};

export default Countries;
