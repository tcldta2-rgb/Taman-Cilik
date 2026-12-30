import { ALL_ACTIVITIES } from "@/data";
import PlayClient from "./PlayClient";

// Wajib untuk static export (GitHub Pages): daftar semua halaman aktivitas.
// Aktivitas baru di src/data/activities/ otomatis ikut terdaftar.
export function generateStaticParams() {
  return ALL_ACTIVITIES.map((activity) => ({ id: activity.id }));
}

export const dynamicParams = false;

export default function PlayRoute() {
  return <PlayClient />;
}
