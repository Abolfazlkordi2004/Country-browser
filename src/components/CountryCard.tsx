"use client";
import { Country } from "@/types/country";
import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";

export default function CountryCard({ country }: { country: Country }) {
  return (
    <Link href={`/country/${country.cca3}`} className="group">
      <Card className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.03] cursor-pointer bg-white dark:bg-gray-800">
        {/* Flag with fixed aspect ratio */}
        <div className="relative w-full aspect-[4/3]">
          <Image
            src={country.flags.svg}
            alt={country.name.common}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-white text-center p-4">
            <h2 className="text-lg font-bold mb-1">{country.name.common}</h2>
            <p className="text-sm">Region: {country.region}</p>
            <p className="text-sm">Capital: {country.capital?.[0] || "-"}</p>
            <p className="text-sm">Population: {country.population.toLocaleString()}</p>
          </div>
        </div>

        {/* Info below image */}
        <div className="p-4">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 truncate">
            {country.name.common}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {country.region} • {country.capital?.[0] || "-"}
          </p>
        </div>
      </Card>
    </Link>
  );
}
