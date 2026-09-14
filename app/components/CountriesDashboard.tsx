import { getCount, getTotalPopulation, formatNumberShort, getUniqueLanguagesCount, getUniqueCurrenciesCount } from "../utils/stats";

function CountriesDashboard({ filteredCountries }: { filteredCountries: any[] }) {
    const countriesCount = getCount(filteredCountries);
    const formattedTotalPopulation = formatNumberShort(getTotalPopulation(filteredCountries));
    const formattedTotalLanguages = formatNumberShort(getUniqueLanguagesCount(filteredCountries));
    const formattedTotalCurrencies = formatNumberShort(getUniqueCurrenciesCount(filteredCountries));
    return (
        <div className="mb-4 grid overflow-hidden rounded-sm  border-t-[#d9e3ef] bg-black text-center shadow-sm sm:grid-cols-2 xl:grid-cols-4 h-full">
            <div className="border-t-2 border-transparent px-5 py-8 transition-colors duration-200 hover:border-t-[#6d8db8] ">
                <p className="m-0 text-5xl font-medium tracking-tight text-[#7f91ad]">{countriesCount}</p>
                <p className="m-0 mt-2 text-lg leading-7 text-[#7f91ad]">Countries</p>
            </div>
            <div className="border-t-2 border-transparent px-5 py-8 transition-colors duration-200 hover:border-t-[#6d8db8] ">
                <p className="m-0 text-5xl font-medium tracking-tight text-[#7f91ad]">{formattedTotalPopulation}</p>
                <p className="m-0 mt-2 text-lg leading-7 text-[#7f91ad]">Population</p>
            </div>
            <div className="border-t-2 border-transparent px-5 py-8 transition-colors duration-200 hover:border-t-[#6d8db8] z-10">
                <p className="m-0 text-5xl font-medium tracking-tight text-[#7f91ad]">{formattedTotalLanguages}</p>
                <p className="m-0 mt-2 text-lg leading-7 text-[#7f91ad]">Languages</p>
            </div>
            <div className="border-t-2 border-transparent px-5 py-8 transition-colors duration-200 hover:border-t-[#6d8db8]">
                <p className="m-0 text-5xl font-medium tracking-tight text-[#7f91ad]">{formattedTotalCurrencies}</p>
                <p className="m-0 mt-2 text-lg leading-7 text-[#7f91ad]">Currencies</p>
            </div>
        </div>
    );
}

export default CountriesDashboard;