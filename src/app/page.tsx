"use client";
import { useQuery } from "@tanstack/react-query";
import { fetchAllCountries } from "@/lib/api";
import { Country } from "@/types/country";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import RegionFilter from "@/components/RegionFilter";
import CountryCard from "@/components/CountryCard";
import SearchBar from "@/components/SearchBar";

export default function HomePage() {
  const { data, isLoading, isError } = useQuery<Country[]>({
    queryKey: ["countries"],
    queryFn: fetchAllCountries,
  });

  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  if (isLoading) return <p className="text-center mt-10">در حال بارگذاری...</p>;
  if (isError)
    return (
      <p className="text-center mt-10 text-red-500">خطا در دریافت اطلاعات</p>
    );

  const filtered = data?.filter(
    (c) =>
      c.name.common.toLowerCase().includes(search.toLowerCase()) &&
      (region ? c.region === region : true)
  );

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex justify-end mb-6">
        <ThemeToggle />
      </div>
      <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-8">
        <SearchBar value={search} onChange={setSearch} />
        <RegionFilter value={region} onChange={setRegion} />
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered?.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </main>
  );
}
