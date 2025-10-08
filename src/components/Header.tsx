"use client";

import { EarthIcon } from "lucide-react";
import RegionFilter from "./RegionFilter";
import ThemeToggle from "./ThemeToggle";

interface HeaderProps {
  region: string;
  setRegion: (value: string) => void;
}

export default function Header({ region, setRegion }: HeaderProps) {
  return (
    <header className="w-full bg-background shadow-md py-8 px-8 flex flex-col md:flex-row items-center justify-end gap-4 md:gap-[380px] sticky top-0 z-50">
      <div className="flex justify-center items-center gap-4">
        <EarthIcon size={50} />
        <h1 className="text-2xl font-bold text-foreground">World of Country</h1>
      </div>
      <div className="flex items-center gap-4">
        <RegionFilter value={region} onChange={setRegion} />
        <ThemeToggle />
      </div>
    </header>
  );
}
