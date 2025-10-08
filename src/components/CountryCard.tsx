"use client";
import { Country } from "@/types/country";
import Image from "next/image";
import Link from "next/link";

export default function CountryCard({ country }: { country: Country }) {
  return (
    <Link
      href={`/country/${country.cca3}`}
      className="flex items-center justify-between p-4 border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors rounded-md"
    >
      {/* Flag + Name */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-7 relative flex-shrink-0">
          <Image
            src={country.flags.svg}
            alt={country.name.common}
            fill
            className="object-cover rounded-sm"
          />
        </div>
        <span className="text-gray-800 dark:text-gray-100 font-medium">
          {country.name.common}
        </span>
      </div>

      {/* Arrow */}
      <span className="text-blue-600 dark:text-blue-400 font-bold">&rarr;</span>
    </Link>
  );
}
