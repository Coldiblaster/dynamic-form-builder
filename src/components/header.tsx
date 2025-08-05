"use client";

import { usePageTitle } from "@/hooks/use-page-title";

import { ModeToggle } from "./theme/theme-toggle";
import { SidebarTrigger } from "./ui/sidebar";

export function Header() {
  const { title, subtitle } = usePageTitle();

  return (
    <header className="flex h-24 items-center justify-between gap-2 border-b px-4 py-4 sm:px-6 md:h-20 md:py-0 lg:px-8">
      <div className="flex items-center gap-2 md:gap-4">
        <SidebarTrigger />

        <div className="flex flex-col justify-center">
          <h1 className="text-foreground text-lg font-semibold md:text-2xl">{title}</h1>
          <p className="text-muted-foreground text-xs md:text-sm">{subtitle}</p>
        </div>
      </div>

      <ModeToggle />
    </header>
  );
}
