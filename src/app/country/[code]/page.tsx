"use client";
import { useQuery } from "@tanstack/react-query";
import { fetchCountryByCode } from "@/lib/api";
import { Country } from "@/types/country";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Error from "@/components/Error";
import Loading from "@/components/Loader";

export default function CountryDetail() {
  const { code } = useParams();
  const { data, isLoading, isError, error } = useQuery<Country[]>({
    queryKey: ["country", code],
    queryFn: () => fetchCountryByCode(code as string),
  });

  const country = data?.[0];

  if (isLoading) return <Loading />;
  if (isError || !country) return <Error message={(error as Error).message} />;

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/" className="text-blue-600 hover:underline mb-4 block">← بازگشت</Link>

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
          <p><strong>نام بومی:</strong> {Object.values(country.name.nativeName || {})[0]?.common || "-"}</p>
          <p><strong>جمعیت:</strong> {country.population.toLocaleString()}</p>
          <p><strong>منطقه:</strong> {country.region}</p>
          <p><strong>زیرمنطقه:</strong> {country.subregion || "-"}</p>
          <p><strong>پایتخت:</strong> {country.capital?.[0] || "-"}</p>
        </div>
      </div>
    </div>
  );
}
