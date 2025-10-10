"use client";

import { fetchCountryByCode } from "@/lib/api";
import { Country } from "@/types/country";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Error from "@/components/Error";
import Loading from "@/components/Loader";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";

export default function CountryDetail() {
  const { code } = useParams();
  const router = useRouter();

  // use Tanstack Query for fetch data form Api
  const { data, isLoading, isError, error } = useQuery<Country[]>({
    queryKey: ["country", code],
    queryFn: () => fetchCountryByCode(code as string),
  });

  const country = data?.[0];

  if (isLoading) return <Loading />;
  if (isError || !country) return <Error message={(error as Error).message} />;

  return (
    <div className="container mx-auto px-4 py-10 flex flex-col items-center">
      {/* flag */}
      <div className="relative w-full h-64 md:h-80 overflow-hidden flex items-center justify-center bg-transparent">
        <Image
          src={country.flags.svg}
          alt={country.name.common}
          fill
          className="object-contain bg-transparent rounded-2xl"
          priority
        />
      </div>
      {/* info of country*/}
      <div className="mt-8 max-w-2xl w-full text-center space-y-3">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-3">
          {country.name.common}
        </h1>

        <p className="text-sm text-gray-700 dark:text-gray-300">
          <strong>Native Name:</strong>{" "}
          {Object.values(country.name.nativeName || {})[0]?.common || "-"}
        </p>

        <p className="text-sm text-gray-700 dark:text-gray-300">
          <strong>Population:</strong> {country.population.toLocaleString()}
        </p>

        <p className="text-sm text-gray-700 dark:text-gray-300">
          <strong>Region:</strong> {country.region}
        </p>

        <p className="text-sm text-gray-700 dark:text-gray-300">
          <strong>Sub Region:</strong> {country.subregion || "-"}
        </p>

        <p className="text-sm text-gray-700 dark:text-gray-300">
          <strong>Capital:</strong> {country.capital?.[0] || "-"}
        </p>

        {country.borders && (
          <div className="pt-4">
            <strong className="block mb-2 text-gray-800 dark:text-gray-200">
              Border Countries:
            </strong>
            <div className="flex flex-wrap justify-center gap-2">
              {country.borders.map((b) => (
                <span
                  key={b}
                  className="px-3 py-1 text-xs bg-gray-200 dark:bg-gray-800 rounded-md"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      <Button
        onClick={() => router.push("/")}
        variant="outline"
        className="flex items-center gap-2 mt-10 w-[200px] border-gray-300 bg-blue-500 dark:bg-blue-500 hover:bg-blue-600 dark:hover:bg-gray-800 transition"
      >
        Return
      </Button>
    </div>
  );
}
