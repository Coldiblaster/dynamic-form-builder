"use client";

import clsx from "clsx";
import { FileCode } from "lucide-react";
import Link from "next/link";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { navigationItems } from "@/data/navigation-sidebar";

export function AppSidebar() {
  const { open, setOpenMobile } = useSidebar();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="flex flex-row items-center justify-between">
        <Link
          href="/dashboard"
          className={clsx(
            "group hover:text-accent-foreground relative flex w-full cursor-pointer items-center gap-2 overflow-hidden rounded-md transition-all duration-300",
            open ? "hover:bg-accent dark:hover:bg-accent/50 px-4 py-2" : "p-0"
          )}
        >
          <FileCode
            className={clsx(
              "relative z-10 min-h-8 min-w-8 transition-transform duration-300",
              open ? "scale-100" : "scale-95"
            )}
          />

          <div
            className={clsx(
              "relative z-10 flex flex-col transition-all duration-300",
              open ? "animate-fade translate-x-0 opacity-100" : "animate-fade-left"
            )}
          >
            <h1 className="text-sm font-semibold">Formulários</h1>
            <p className="text-muted-foreground text-xs">dinâmicos para coleta de respostas</p>
          </div>
        </Link>

        <SidebarTrigger className="md:hidden" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {navigationItems.map((item) => {
              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton size="lg" asChild tooltip={item.title}>
                    <Link href={item.url} onClick={() => setOpenMobile(false)}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
