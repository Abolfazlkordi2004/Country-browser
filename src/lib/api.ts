import { ApiCountryBrowser, ApiCountryBrowserByCode } from "@/constant/Api";

// fetch country code for 

export async function fetchAllCountries() {
  const res = await fetch(ApiCountryBrowser, {
    method: "GET",
    cache: "no-store",
    headers: {
      Accept: "application/json",
    },
  });

  if (!res.ok) {
    console.error("API Error:", res.status, await res.text());
    throw new Error(`Failed to fetch countries (${res.status})`);
  }

  return res.json();
}

// fetch country by code 

export async function fetchCountryByCode(code: string) {
  const res = await fetch(`${ApiCountryBrowserByCode}/alpha/${code}`);
  if (!res.ok) throw new Error("Failed to fetch country details");
  return res.json();
}
