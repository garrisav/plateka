import { createFileRoute } from "@tanstack/react-router";
import { SeriesPage } from "@/components/SeriesPage";
import { SERIES, pageHead } from "@/lib/catalog";

export const Route = createFileRoute("/japan")({
  head: () => pageHead(SERIES.japan.title, SERIES.japan.lead),
  component: () => <SeriesPage s={SERIES.japan} minimal hideInteriorCaptions imageZoom greeting={{
    lang: "ja", text: "いただきます!", translation: "Спасибо за угощение!",
  }} nativeNames={{
    "JP-01": { lang: "ja-Latn", text: "Koi", translation: "Карпы кои" },
    "JP-02": { lang: "ja-Latn", text: "Ichō to Chōchin", translation: "Гинкго и фонарь" },
    "JP-03": { lang: "ja-Latn", text: "Fuji", translation: "Фудзи" },
  }} interiorImageOverrides={{
    "japan-counter-interior.jpg": "japan-distinct-gallery",
    "japan-shoji-interior.jpg": "japan-page-wall",
  }} imageOverrides={{
    "japan-counter-interior.jpg": "japan-koi-smaller-closer-room",
    "japan-shoji-interior.jpg": "japan-fuji-low-marked-room",
  }} />,
});
