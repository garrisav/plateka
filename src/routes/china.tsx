import { createFileRoute } from "@tanstack/react-router";
import { SeriesPage } from "@/components/SeriesPage";
import { SERIES, pageHead } from "@/lib/catalog";

export const Route = createFileRoute("/china")({
  head: () => pageHead(SERIES.china.title, SERIES.china.lead),
  component: () => <SeriesPage s={SERIES.china} minimal hideInteriorCaptions imageZoom catalogNote="* Цена указана за одну декоративную накладку. Штатная рамка, клавиша и механизм остаются на месте. Мы делаем накладки для стандартных израильских розеток и выключателей: ширина -- мм, высота -- мм, длина -- мм. Для широких панелей: ширина -- мм, высота -- мм, длина -- мм. Если размеры вашей панели отличаются, мы можем подготовить накладку и для неё." greeting={{
    lang: "zh", text: "请喝茶!", translation: "Прошу к чаю!",
  }} nativeNames={{
    "CN-01": { lang: "zh-Latn", text: "Xiángyún", translation: "Облака" },
    "CN-02": { lang: "zh-Latn", text: "Huíwén", translation: "Меандр" },
    "CN-04": { lang: "zh-Latn", text: "Zhú", translation: "Бамбук" },
  }} imageOverrides={{
    "china-tea-interior.jpg": "china-bamboo-low-room",
    "china-entry-interior.jpg": "china-meander-low-room",
  }} />,
});
