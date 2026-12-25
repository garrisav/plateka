import { createFileRoute } from "@tanstack/react-router";
import { CatalogSizingNote, Layout, ProductCard } from "@/components/Site";
import { useTr } from "@/lib/i18n";
import { OFFICE_CARDS, pageHead } from "@/lib/catalog";
import { imageSrc } from "@/lib/media";
import { ImageZoom } from "@/components/ImageZoom";
import installSteps from "@/assets/installation-steps.png.asset.json";

export const Route = createFileRoute("/offices")({
  head: () => pageHead("Офисы", "Декоративные накладки для розеток и выключателей в офисе"),
  component: Offices,
});

function Offices() {
  const tr = useTr();
  return (
    <Layout theme="offices">
      <div className="wrap hero">
        <div>
          <p className="kicker">{tr("Серия 05 · Офисы")}</p>
          <h1>{tr("Офис с характером")}<sup>*</sup></h1>
          <p className="lead">{tr("Создадим накладки для розеток и выключателей по вашей айдентике. Название, фирменный символ или история команды станут частью интерьера и подчеркнут культуру компании.")}</p>
        </div>
        <div className="hero-media"><img src={imageSrc("offices-meeting-room")} alt={tr("Выключатель «Схема» в переговорной")} fetchPriority="high" width={1152} height={1440} /></div>
      </div>
      <section className="band"><div className="wrap">
        <div className="sec-head"><h2>{tr("Серия «Офисы»")}<sup>*</sup></h2></div>
        <div className="grid office-grid">{OFFICE_CARDS.map((c) => <ProductCard key={c.sku} c={c} minimal />)}</div>
        <CatalogSizingNote customOrder />
      </div></section>
      <section><div className="wrap">
        <div className="sec-head"><h2>{tr("В интерьере")}</h2></div>
        <div className="interiors">
          {[{ img: "offices-meeting-room", alt: "Выключатель «Схема» в переговорной", x: 67.4, y: 33.9 }, { img: "offices-lounge-room", alt: "Розетка «Волна» в зоне отдыха", x: 69.4, y: 64.1 }].map((room) => <figure className="int" key={room.img}><div className="frame">
            <img src={imageSrc(room.img)} alt={tr(room.alt)} loading="lazy" width={1152} height={1440} />
            <ImageZoom src={imageSrc(room.img)} alt={tr(room.alt)} x={room.x} y={room.y} />
          </div></figure>)}
        </div>
        <p className="mock-note">{tr("Интерьеры созданы как визуализации для каталога. Посадку, материал и крепление по ним не проверить: это делаем по фото вашей панели.")}</p>
      </div></section>
      <section className="dark"><div className="wrap split">
        <div><h2>{tr("Где это уместно")}</h2><p>{tr("В переговорной, у входа и там, где команда делает паузу. Орнамент может продолжить характер офиса или стать частью вашей айдентики.")}</p></div>
        <p>{tr("Музыка, технологии, общение. Эти примеры показывают, как характер компании можно передать через рельеф. Для вашей команды мы разработаем собственный дизайн с вашими символами и смыслами.")}</p>
      </div></section>
      <section className="install"><div className="wrap">
        <div className="sec-head"><h2>{tr("Как установить")}</h2></div>
        <img src={installSteps.url} alt={tr("Иллюстрация установки накладки в три шага")} loading="lazy" width={1330} height={600} style={{ width: "100%", maxWidth: 760, height: "auto", display: "block", margin: "0 auto 24px", mixBlendMode: "multiply" }} />
        <ol className="steps">{["Снимите защитную плёнку с клейких полосок на обратной стороне накладки.", "Наденьте накладку на штатную рамку так, чтобы она полностью её закрыла.", "Прижмите по краям на несколько секунд. Розетка или клавиша остаются открытыми и работают как прежде."].map((text) => <li className="step" key={text}><p>{tr(text)}</p></li>)}</ol>
      </div></section>
      <div className="wrap"><p className="mock-note">* {tr("SPLATY, GEARLAB и slacky: вымышленные примеры, а не проекты для реальных компаний.")}</p></div>
    </Layout>
  );
}
