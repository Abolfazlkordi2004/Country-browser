"use client";
import { Country } from "@/types/country";
import { ArrowBigRight, ArrowRight, Flashlight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CountryCard({ country }: { country: Country }) {
  return (
    <Link
      href={`/country/${country.cca3}`}
      className="flex items-center justify-between p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl hover:scale-105"
    >
      {/* پرچم + اطلاعات کشور */}
      <div className="flex items-center gap-5">
        {/* پرچم */}
        <div className="relative w-16 h-10 flex-shrink-0">
          <Image
            src={country.flags.svg}
            alt={country.name.common}
            fill
            className="object-cover rounded-md shadow-sm"
          />
        </div>

        {/* اطلاعات */}
        <div>
          <h3 className="text-gray-900 dark:text-gray-100 font-semibold text-lg">
            {country.name.common}
          </h3>
          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            <p>
              <strong>Region:</strong> {country.region}
            </p>
            <p>
              <strong>Capital:</strong> {country.capital?.[0] || "-"}
            </p>
          </div>
        </div>
      </div>
      <ArrowRight size={20}/>
    </Link>
  );
}
