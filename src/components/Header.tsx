"use client";

import { EarthIcon } from "lucide-react";
import RegionFilter from "./RegionFilter";
import ThemeToggle from "./ThemeToggle";

interface HeaderProps {
  region: string;
  setRegion: (value: string) => void;
}

//Header of Home page

export default function Header({ region, setRegion }: HeaderProps) {
  return (
    <header className="w-full bg-background shadow-md py-4 px-4 sm:px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 sticky top-0 z-50">
      <div className="hidden md:block w-24" />
      <div className="flex items-center justify-center gap-2 sm:gap-3 text-center">
        <EarthIcon
          className="text-blue-500 dark:text-blue-400 sm:size-20 md:size-12"
        />
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground tracking-wide">
          World of Country
        </h1>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
        <RegionFilter value={region} onChange={setRegion} />
        <ThemeToggle />
      </div>
    </header>
  );
}
