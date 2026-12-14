import { CATEGORIES } from "@/data/categories";
import CategoryClient from "./CategoryClient";

// Wajib untuk static export (GitHub Pages): daftar semua halaman kategori.
export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ id: category.id }));
}

export const dynamicParams = false;

export default function CategoryRoute() {
  return <CategoryClient />;
}
