"use client";
import { Country } from "@/types/country";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CountryCard({ country }: { country: Country }) {
  return (
    <Link href={`/country/${country.cca3}`}>
      <Card className="hover:shadow-lg transition-all duration-200 rounded-2xl overflow-hidden">
        <div className="relative w-full h-40">
          <Image
            src={country.flags.svg}
            alt={country.name.common}
            fill
            className="object-cover"
          />
        </div>
        <CardHeader>
          <CardTitle className="text-lg font-bold">{country.name.common}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-1">
          <p><strong>Region:</strong> {country.region}</p>
          <p><strong>Capital:</strong> {country.capital?.[0] || "-"}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
