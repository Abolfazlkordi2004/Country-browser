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
    <header className="w-full bg-background shadow-md py-6 px-8 flex items-center justify-between sticky top-0 z-50">
      <div className="w-24" />

      <div className="flex items-center justify-center gap-3">
        <EarthIcon size={42} className="text-blue-500 dark:text-blue-400" />
        <h1 className="text-2xl font-bold text-foreground tracking-wide">
          World of Country
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <RegionFilter value={region} onChange={setRegion} />
        <ThemeToggle />
      </div>
    </header>
  );
}
