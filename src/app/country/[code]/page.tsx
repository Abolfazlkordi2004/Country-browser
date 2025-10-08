"use client";
import { useQuery } from "@tanstack/react-query";
import { fetchCountryByCode } from "@/lib/api";
import { Country } from "@/types/country";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Error from "@/components/Error";
import Loading from "@/components/Loader";
import { Button } from "@/components/ui/button";

export default function CountryDetail() {
  const { code } = useParams();
  const router=useRouter();
  const { data, isLoading, isError, error } = useQuery<Country[]>({
    queryKey: ["country", code],
    queryFn: () => fetchCountryByCode(code as string),
  });

  const country = data?.[0];

  if (isLoading) return <Loading />;
  if (isError || !country) return <Error message={(error as Error).message} />;

  return (
    <div className="container mx-auto px-4 py-8">
      <Button onClick={()=>router.push("/")} className="text-white bg-purple-800 mb-4 block">Return</Button>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <Image
          src={country.flags.svg}
          alt={country.name.common}
          width={320}
          height={200}
          className="rounded-lg shadow-md"
        />
        <div>
          <h1 className="text-3xl font-bold mb-2">{country.name.common}</h1>
          <p><strong>Native Name:</strong> {Object.values(country.name.nativeName || {})[0]?.common || "-"}</p>
          <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
          <p><strong>Region:</strong> {country.region}</p>
          <p><strong>Sub Region:</strong> {country.subregion || "-"}</p>
          <p><strong>Capital:</strong> {country.capital?.[0] || "-"}</p>
        </div>
      </div>
    </div>
  );
}
