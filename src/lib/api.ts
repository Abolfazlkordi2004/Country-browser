export async function fetchAllCountries() {
  const res = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,flags,region,capital,cca3,subregion,population",
    {
      method: "GET",
      cache: "no-store", // جلوگیری از کش اشتباه در SSR
      headers: {
        Accept: "application/json",
      },
    }
  );

  if (!res.ok) {
    console.error("API Error:", res.status, await res.text());
    throw new Error(`Failed to fetch countries (${res.status})`);
  }

  return res.json();
}



export async function fetchCountryByCode(code: string) {
  const res = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
  if (!res.ok) throw new Error("Failed to fetch country details");
  return res.json();
}
