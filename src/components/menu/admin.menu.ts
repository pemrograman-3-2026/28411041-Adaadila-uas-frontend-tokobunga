import { AppWindow, Clapperboard, Flower, Flower2Icon, LayoutDashboard } from "lucide-react";

export const adminMenu = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/admin/bunga", icon: Flower , label: "Bunga" },
  { to: "/admin/jenis", icon: Flower2Icon , label: "Jenis" },

];

export type IMenu = typeof adminMenu[0]