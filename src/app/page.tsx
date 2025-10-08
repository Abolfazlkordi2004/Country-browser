"use client";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchAllCountries } from "@/lib/api";
import { Country } from "@/types/country";
import CountryCard from "@/components/CountryCard";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import Error from "@/components/Error";
import Loading from "@/components/Loader";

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
    <>
      <Header region={region} setRegion={setRegion} />

      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-center mb-8">
          <SearchBar
            value={search}
            onChange={setSearch}
          />
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {filtered?.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      </main>
    </>
  );
}
