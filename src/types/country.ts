// type country

export interface Country {
  cca3: string;
  name: {
    common: string;
    official: string;
    nativeName?: { [key: string]: { common: string } };
  };
  flags: { svg: string };
  region: string;
  subregion?: string;
  capital?: string[];
  population: number;
  borders?: string[];
}
