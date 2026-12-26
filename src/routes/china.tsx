import { createFileRoute } from "@tanstack/react-router";
import { SeriesPage } from "@/components/SeriesPage";
import { SERIES, pageHead } from "@/lib/catalog";

export const Route = createFileRoute("/china")({
  head: () => pageHead(SERIES.china.title, SERIES.china.lead),
  component: () => <SeriesPage s={SERIES.china} minimal hideInteriorCaptions imageZoom sizingNote greeting={{
    lang: "zh", text: "请喝茶!", translation: "Прошу к чаю!",
  }} nativeNames={{
    "CN-01": { lang: "zh-Latn", text: "Xiángyún", translation: "Облака" },
    "CN-02": { lang: "zh-Latn", text: "Huíwén", translation: "Меандр" },
    "CN-04": { lang: "zh-Latn", text: "Zhú", translation: "Бамбук" },
  }} interiorImageOverrides={{
    "china-tea-interior.jpg": "china-page-wall",
    "china-entry-interior.jpg": "china-modern-home",
  }} imageOverrides={{
    "china-tea-interior.jpg": "china-bamboo-low-room",
    "china-entry-interior.jpg": "china-meander-low-room",
  }} />,
});
