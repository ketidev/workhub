import { LayoutDashboard, PlusCircle, Ticket } from "lucide-react";

import type { NavigationItem } from "@/shared/types/navigation.types";

export const navigationItems: NavigationItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Tickets",
    href: "/tickets",
    icon: Ticket,
  },
  {
    title: "Create Ticket",
    href: "/tickets/create",
    icon: PlusCircle,
  },
];
