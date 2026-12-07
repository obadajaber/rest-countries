import type { Country } from "../types/country";
import CountryCard from "./CountryCard";

type Props = {
  countries: Country[];
};

export default function HomePage({ countries }: Props) {
  return (
    <section className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {countries.map((country) => (
        <CountryCard key={country.alpha3Code} country={country} />
      ))}
    </section>
  );
}
