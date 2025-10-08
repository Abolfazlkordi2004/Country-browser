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
    <div className="w-full container mx-auto px-4 py-8">
      <Header region={region} setRegion={setRegion} />
      {/* SearchBar */}
      <div className="flex justify-center my-8">
        <SearchBar value={search} onChange={setSearch} />
      </div>
      {/* Grid 3 ستونه */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered?.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}
