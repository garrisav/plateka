import { createFileRoute } from "@tanstack/react-router";
import { SeriesPage } from "@/components/SeriesPage";
import { SERIES, pageHead } from "@/lib/catalog";

export const Route = createFileRoute("/italy")({
  head: () => pageHead(SERIES.italy.title, SERIES.italy.lead),
  component: () => <SeriesPage s={SERIES.italy} minimal hideInteriorCaptions imageZoom greeting={{
    lang: "it", text: "Buon appetito!", translation: "Приятного аппетита!",
  }} nativeNames={{
    "IT-01": { lang: "it", text: "Alloro", translation: "Лавр" },
    "IT-02": { lang: "it", text: "Olivo", translation: "Олива" },
    "IT-03": { lang: "it", text: "Vino", translation: "Вино" },
    "IT-04": { lang: "it", text: "Aglio", translation: "Чеснок" },
  }} interiorImageOverrides={{
    "italy-entry-interior.jpg": "italy-distinct-gallery",
    "italy-buffet-interior.jpg": "italy-modern-home",
  }} imageOverrides={{
    "italy-buffet-interior.jpg": "italy-olive-low-room",
    "italy-entry-interior.jpg": "italy-laurel-v2-room",
  }} />,
});
