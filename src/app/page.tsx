"use client";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchAllCountries } from "@/lib/api";
import { Country } from "@/types/country";
import CountryCard from "@/components/CountryCard";
import SearchBar from "@/components/SearchBar";
import Header from "@/components/Header";
import Loading from "@/components/Loader";
import Error from "@/components/Error";

export default function HomePage() {
  const { data, isLoading, isError, error } = useQuery<Country[]>({
    queryKey: ["countries"],
    queryFn: fetchAllCountries,
  });

  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  if (isLoading) return <Loading />;
  if (isError) return <Error message={(error as Error).message} />;

  const filtered = data?.filter(
    (c) =>
      c.name.common.toLowerCase().includes(search.toLowerCase()) &&
      (region ? c.region === region : true)
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <Header/>
      {/* SearchBar وسط صفحه */}
      <div className="flex justify-center mb-4">
        <SearchBar value={search} onChange={setSearch}/>
      </div>

      {/* عنوان */}
      <h2 className="text-center text-blue-600 dark:text-blue-400 font-semibold mb-6">
        Popular Destinations
      </h2>

      {/* Grid 3 ستونه */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
        {filtered?.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}
