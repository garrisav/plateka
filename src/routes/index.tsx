import { createFileRoute, Link } from "@tanstack/react-router";
import { CatalogNote, CatalogSizingNote, Layout } from "@/components/Site";
import { langSearch, useLang, useT, useTr } from "@/lib/i18n";
import { pageHead, SERIES } from "@/lib/catalog";
import { imageSrc } from "@/lib/media";
import installSteps from "@/assets/installation-steps-color.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => pageHead("Декоративные накладки для розеток и выключателей"),
  component: Home,
});

function Home() {
  const lang = useLang();
  const t = useT();
  const tr = useTr();
  const s = langSearch(lang);
  const tiles = [
    { to: "/china", k: "nav.china", ru: "Китай", img: "china-home-open-wall", sub: SERIES.china.cards.map((c) => tr(c.name)).join(", "), wide: true },
    { to: "/georgia", k: "nav.georgia", ru: "Грузия", img: "georgia-home-window", sub: SERIES.georgia.cards.filter((c) => c.sku !== "GE-03").map((c) => tr(c.name)).join(", "), wide: true },
    { to: "/italy", k: "nav.italy", ru: "Италия", img: "italy-laurel-v2-room", sub: SERIES.italy.cards.map((c) => tr(c.name)).join(", ") },
    { to: "/japan", k: "nav.japan", ru: "Япония", img: "japan-koi-smaller-closer-room", sub: "Карпы кои, Гинко, Фудзи" },
    { to: "/offices", k: "nav.offices", ru: "Офисы", img: "offices-home-poster", sub: "Под айдентику команды" },
  ] as const;
  return (
    <Layout theme="georgia">
      <div className="wrap hero">
        <div>
          <p className="kicker">{tr("Каталог · зима-весна 2027")}</p>
           <h1>{tr("Декоративные накладки для розеток и выключателей")}</h1>
           <p className="lead">{tr("Клеятся поверх штатной панели. Без помощи электрика и без замены фурнитуры.")}</p>
        </div>
        <div className="hero-media"><img src={imageSrc("home-deer-painting-lower")} alt={tr(SERIES.georgia.hero.alt)} fetchPriority="high" width={1120} height={1408} style={{ objectPosition: "center 38%" }} /></div>
      </div>
      <section className="band"><div className="wrap">
        <div className="sec-head"><h2>{tr("Куда поставить")}</h2></div>
        <div className="tiles">
          {tiles.map((x) => (
            <Link key={x.to} className={`tile${"wide" in x ? " wide" : ""}`} to={x.to} search={s}>
               <img src={imageSrc(x.img)} alt="" loading="lazy" width={1120} height={1408} />
              <span className="t"><b>{t(x.k, x.ru)}</b><small>{tr(x.sub)}</small></span>
            </Link>
          ))}
        </div>
        <CatalogNote />
      </div></section>
      <section><div className="wrap split">
         <img className="context-image" src={imageSrc("italy-laurel-v2-room")} alt={tr(SERIES.italy.hero.alt)} loading="lazy" width={1120} height={1400} />
        <div>
          <h2>{tr("Детали тоже имеют значение")}</h2>
          <p className="lead">{tr("Вы выбираете цвет стен, свет и мебель. А розетки и выключатели часто остаются просто белыми квадратами. Накладка с орнаментом помогает им стать частью комнаты а не случайной деталью на стене.")}</p>
        </div>
      </div></section>
      <section className="band"><div className="wrap">
        <div className="sec-head"><h2>{tr("Как это работает")}</h2></div>
        <img src={installSteps.url} alt={tr("Иллюстрация установки накладки в три шага")} loading="lazy" width={1816} height={777} style={{ width: "100%", maxWidth: 760, height: "auto", display: "block", margin: "0 auto 24px" }} />
        <ol className="steps">
          {["Снимите защитную плёнку с клейких полосок на обратной стороне накладки.", "Наденьте накладку на штатную рамку так, чтобы она полностью её закрыла.", "Прижмите по краям на несколько секунд. Розетка или клавиша остаются открытыми и работают как прежде."].map((x) => <li className="step" key={x}><p>{tr(x)}</p></li>)}
        </ol>
      </div></section>
      <section className="band"><div className="wrap">
        <div className="sec-head"><h2>{tr("Размеры накладок")}</h2></div>
        <CatalogSizingNote home />
      </div></section>
    </Layout>
  );
}
