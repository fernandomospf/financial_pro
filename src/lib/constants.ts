import { 
  Home, 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Users, 
  Settings,
  Plus,
  PieChart
} from "lucide-react";
import {
  ShoppingCart,
  Utensils,
  Car,
  Tv,
  Lightbulb,
  Heart,
  GraduationCap,
  Briefcase,
  Gift,
  MoreHorizontal,
} from "lucide-react";

export const navItems = [
  { icon: Home, label: "Início", path: "/" },
  { icon: PieChart, label: "Resumo", path: "/summary" },
  { icon: Target, label: "Metas", path: "/goals" },
  { icon: Users, label: "Grupos", path: "/groups" },
  { icon: Settings, label: "Config", path: "/settings" },
];

export const transactionCategories = [
  { id: "alimentacao", label: "Alimentação", icon: Utensils, color: "hsl(25 95% 55%)" },
  { id: "transporte", label: "Transporte", icon: Car, color: "hsl(200 70% 50%)" },
  { id: "moradia", label: "Moradia", icon: Lightbulb, color: "hsl(280 60% 55%)" },
  { id: "lazer", label: "Lazer", icon: Tv, color: "hsl(340 70% 55%)" },
  { id: "saude", label: "Saúde", icon: Heart, color: "hsl(0 65% 55%)" },
  { id: "educacao", label: "Educação", icon: GraduationCap, color: "hsl(220 70% 55%)" },
  { id: "trabalho", label: "Trabalho", icon: Briefcase, color: "hsl(175 60% 35%)" },
  { id: "compras", label: "Compras", icon: ShoppingCart, color: "hsl(150 60% 45%)" },
  { id: "presentes", label: "Presentes", icon: Gift, color: "hsl(320 70% 60%)" },
  { id: "outros", label: "Outros", icon: MoreHorizontal, color: "hsl(215 15% 50%)" },
];

export const goalPeriods = [
  { id: "bimestral", label: "Bimestral", months: 2 },
  { id: "trimestral", label: "Trimestral", months: 3 },
  { id: "semestral", label: "Semestral", months: 6 },
  { id: "anual", label: "Anual", months: 12 },
  { id: "personalizado", label: "Personalizado", months: 0 },
];

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

export const formatDate = (date: Date | string): string => {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
};

export const formatShortDate = (date: Date | string): string => {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
  }).format(new Date(date));
};
