import { Eye, Home } from "lucide-react";

type NavigationItem = {
  title: string;
  url: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

export const navigationItems: NavigationItem[] = [
  {
    title: "Formulários",
    url: "/form",
    icon: Home,
  },
  {
    title: "Visualizar",
    url: "/form/available",
    icon: Eye,
  },
];
