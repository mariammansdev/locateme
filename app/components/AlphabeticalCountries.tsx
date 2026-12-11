import { Link } from "react-router";

type Country = {
  name: string;
  flags?: {
    png?: string;
    svg?: string;
  };
};

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const AlphabeticalCountries = ({ countries }: { countries: Country[] }) => {
  const countriesByLetter = countries.reduce<Record<string, Country[]>>(
    (groups, country) => {
      const letter = country.name.trim().charAt(0).toUpperCase();
      if (groups[letter]) groups[letter].push(country);
      return groups;
    },
    Object.fromEntries(letters.map((letter) => [letter, []])),
  );

  return (
    <section className="relative z-10 mt-8 rounded-xl bg-slate-950/65 p-5 text-white shadow-lg ring-1 ring-white/10 sm:p-8">
      <div className="mb-8 flex flex-wrap gap-2 border-b border-white/10 pb-5">
        {letters.map((letter) => {
          const hasCountries = countriesByLetter[letter].length > 0;
          return (
            <a
              key={letter}
              href={hasCountries ? `#country-${letter}` : undefined}
              className={`flex h-8 w-8 items-center justify-center rounded-md text-sm font-semibold ${
                hasCountries
                  ? "bg-slate-800 text-slate-200 transition hover:bg-blue-600 hover:text-white"
                  : "cursor-default bg-slate-900 text-slate-600"
              }`}
              aria-disabled={!hasCountries}
            >
              {letter}
            </a>
          );
        })}
      </div>

      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {letters.map((letter) => {
          const letterCountries = countriesByLetter[letter];
          if (letterCountries.length === 0) return null;

          return (
            <section key={letter} id={`country-${letter}`}>
              <div className="mb-3 flex items-baseline gap-3 border-b border-white/10 pb-2">
                <h2 className="font-serif text-3xl text-white">{letter}</h2>
                <span className="text-xs text-slate-400">
                  {letterCountries.length} countries
                </span>
              </div>
              <ul className="space-y-2">
                {letterCountries.map((country) => (
                  <li key={country.name}>
                    <Link
                      to={`/countries/${country.name}`}
                      className="flex items-center gap-3 rounded-md px-2 py-1.5 text-sm text-slate-200 no-underline transition hover:bg-white/10 hover:text-white"
                    >
                      <img
                        src={country.flags?.png || country.flags?.svg}
                        alt=""
                        className="h-4 w-6 rounded-sm object-cover"
                      />
                      <span>{country.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </section>
  );
};

export default AlphabeticalCountries;
