import { CategoryType } from "@/app/types/CategoryType";
import { BedDouble, CloudMoon, Heart, Layout, Sun } from "lucide-react";

export const Category: CategoryType[] = [
  {
    title: "اذكار الصباح ",
    icon: Sun,
    url: "/morning",
    className: "border-yellow-300 text-yellow-300",
  },
  {
    title: "اذكار المساء ",
    icon: CloudMoon,
    url: "/evening",
    className: "border-sky-300 text-sky-300",
  },
  {
    title: "اذكار النوم ",
    icon: BedDouble,
    url: "/sleep",
    className: "border-green-300 text-green-300",
  },
  {
    title: "اذكار الصلاة ",
    icon: Heart,
    url: "/pray",
    className: "border-red-300 text-red-300",
  },
];