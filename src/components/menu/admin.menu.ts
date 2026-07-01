import { AppWindow, Clapperboard, Flower, Flower2Icon, LayoutDashboard, ReceiptText } from "lucide-react";

export const adminMenu = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/admin/bunga", icon: Flower , label: "Bunga" },
  { to: "/admin/jenis", icon: Flower2Icon , label: "Jenis" },
  { to: "/admin/transaksi", icon: ReceiptText , label: "Transaksi" },

];

export type IMenu = typeof adminMenu[0]