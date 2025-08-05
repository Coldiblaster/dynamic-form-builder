"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

export function BackButton() {
  const router = useRouter();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => router.back()}
      className="text-muted-foreground hover:text-foreground"
      aria-label="Voltar"
    >
      <ChevronLeft className="min-h-5 min-w-5" />
    </Button>
  );
}
