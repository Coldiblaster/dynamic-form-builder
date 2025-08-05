"use client";

import { usePathname } from "next/navigation";

export function usePageTitle() {
  const pathname = usePathname();

  const routeTitleMap: Record<string, { title: string; subtitle?: string }> = {
    "/": {
      title: "Formulários",
      subtitle: "Gerencie e edite seus formulários dinâmicos",
    },
    "/form/available": {
      title: "Visualizar Formulário",
      subtitle: "Veja como o formulário será exibido para o usuário final",
    },
  };

  return routeTitleMap[pathname] || { title: "", subtitle: "" };
}
