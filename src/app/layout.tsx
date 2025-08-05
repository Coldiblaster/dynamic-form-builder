import "./globals.css";

import { Inter } from "next/font/google";
import { Suspense } from "react";

import { AppSidebar } from "@/components/app-sidebar";
import { Header } from "@/components/header";
import { LoadingPage } from "@/components/loading-page";
import { SidebarInset } from "@/components/ui/sidebar";

import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-br"
      className={`${inter.className} dark`}
      suppressHydrationWarning
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-screen antialiased">
        <Suspense fallback={<LoadingPage />}>
          <Providers>
            <div className="flex h-full w-full overflow-hidden">
              <AppSidebar />

              <div className="flex flex-1 flex-col overflow-hidden">
                <Header />

                <SidebarInset className="flex-1 overflow-auto">{children}</SidebarInset>
              </div>
            </div>
          </Providers>
        </Suspense>
      </body>
    </html>
  );
}
