import { useEffect, useState } from "react";
import { getCountries } from "./data/index";
import type { Country } from "./types/country";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import RegionFilter from "./components/RegionFilter";
import HomePage from "./components/HomePage";

export default function App() {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  const [countries, setCountries] = useState<Country[]>([]);

  useEffect(() => {
    getCountries()
      .then((data) => setCountries(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      <Header />

      <main className="mx-auto max-w-360 px-4 py-6 md:px-20 md:py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="w-full max-w-md">
            <SearchBar value={search} onChange={setSearch} />
          </div>

          <RegionFilter value={region} onChange={setRegion} />
        </div>

        <HomePage countries={countries} />
      </main>
    </div>
  );
}
