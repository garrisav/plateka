import { createFileRoute } from "@tanstack/react-router";
import { SeriesPage } from "@/components/SeriesPage";
import { SERIES, pageHead } from "@/lib/catalog";

export const Route = createFileRoute("/georgia")({
  head: () => pageHead(SERIES.georgia.title, SERIES.georgia.lead),
  component: () => <SeriesPage s={SERIES.georgia} minimal hideInteriorCaptions imageZoom heroImagePosition="center 38%" greeting={{
    lang: "ka", text: "მობრძანდით!", translation: "Добро пожаловать!",
  }} nativeNames={{
    "GE-01": { lang: "ka", text: "ვაზი", translation: "Виноградная лоза" },
    "GE-02": { lang: "ka", text: "ხინკალი", translation: "Хинкали" },
    "GE-03": { lang: "ka", text: "თონის პური", translation: "Хлеб у печи" },
    "GE-04": { lang: "ka", text: "ქართული ჩუქურთმა", translation: "Грузинская резьба" },
  }} interiorImageOverrides={{
    "ge-int-switch.jpg": "georgia-distinct-gallery",
    "ge-int-plug.jpg": "georgia-page-window",
  }} imageOverrides={{
    "ge-int-plug.jpg": "georgia-vine-low-room",
    "ge-int-switch.jpg": "home-deer-painting-lower",
  }} />,
});
