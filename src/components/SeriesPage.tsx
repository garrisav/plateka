import { CatalogNote, CatalogSizingNote, Layout, ProductCard } from "./Site";
import { displaySku, type Series } from "@/lib/catalog";
import { imageSrc } from "@/lib/media";
import { useLang, useTr } from "@/lib/i18n";
import installSteps from "@/assets/installation-steps.png.asset.json";
import { ProductNativeName, type NativeName } from "./NativeName";
import { ImageZoom } from "./ImageZoom";

export function SeriesPage({ s, minimal = false, imageOverrides, interiorImageOverrides, heroImagePosition, greeting, nativeNames, hideInteriorCaptions = false, imageZoom = false, catalogNote, sizingNote = true }: { s: Series; minimal?: boolean; imageOverrides?: Record<string, string>; interiorImageOverrides?: Record<string, string>; heroImagePosition?: string; greeting?: NativeName; nativeNames?: Record<string, NativeName>; hideInteriorCaptions?: boolean; imageZoom?: boolean; catalogNote?: string; sizingNote?: boolean }) {
  const placementCopy = {"georgia": "В ресторане, винном баре или дома за большим столом. Лоза и резьба продолжают тепло дерева, керамики и грузинского застолья.", "italy": "В тратории, кофейне или на домашней кухне. Олива, вино и лавр перекликаются с керамикой, тёплой штукатуркой и привычкой собираться за столом.", "china": "В чайной, ресторане или спокойной гостиной. Бамбук и меандр связывают белую накладку с тёмным деревом, фарфором и мягким светом.", "japan": "У стойки, в чайной или в тихом домашнем кабинете. Карпы кои, гинкго и Фудзи дополняют бумажный свет, керамику и сдержанные природные оттенки."};
  const placementIntro = { georgia: "Там, где стена уже рассказывает историю, а белая панель выбивается из неё.", italy: "Когда в комнате уже есть тепло и вкус, хочется, чтобы даже выключатель был к месту.", china: "Между фарфором, деревом и мягким светом найдётся место и для маленькой продуманной детали.", japan: "Спокойствие комнаты складывается из мелочей. Пусть розетки и выключатели тоже его поддерживают." };
  const lang = useLang();
  const tr = useTr();
  const title = tr(s.title);
  const seriesHeading = lang === "en" ? `The ${title} series` : lang === "he" ? `סדרת ${title}` : `Серия «${title}»`;
  const seriesImage = (name: string) => imageSrc(imageOverrides?.[name] ?? name);
  const interiorImage = (name: string) => imageSrc(interiorImageOverrides?.[name] ?? imageOverrides?.[name] ?? name);
  return (
    <Layout theme={s.theme}>
      <div className={`wrap hero${greeting ? " native-series" : ""}`}>
        <div>
          <p className="kicker">{tr(s.kicker)}</p>
          <h1>{tr(s.h1)}</h1>
          {greeting && <div className="series-greeting">
            <p className="greeting-text" lang={greeting.lang} dir="ltr">{greeting.text}<sup className="greeting-asterisk">*</sup></p>
          </div>}
        </div>
        <figure className={`hero-media${s.hero.square ? " square" : ""}`}>
          <img src={seriesImage(s.hero.img)} alt={tr(s.hero.alt)} width={s.hero.square ? 900 : 1120} height={s.hero.square ? 900 : 1400} style={heroImagePosition ? { objectPosition: heroImagePosition } : undefined} />
          {greeting && <figcaption className="greeting-translation">* {tr(greeting.translation)}</figcaption>}
        </figure>
      </div>
      <section className="band" id="catalog"><div className="wrap">
        <div className="sec-head"><h2>{nativeNames ? seriesHeading : tr("Дизайны серии")}</h2></div>
        <div className="grid">{s.cards.map((c) => <ProductCard key={c.sku} c={c} minimal={minimal} nativeName={nativeNames?.[c.sku]} />)}</div>
        {sizingNote ? <CatalogSizingNote /> : <CatalogNote text={catalogNote} />}
      </div></section>
      <section><div className="wrap">
        <div className="sec-head"><h2>{tr(s.intTitle)}</h2></div>
        <div className="interiors">
          {s.interiors?.map((i) => (
            <figure className="int" key={i.img}>
              <div className="frame"><img src={interiorImage(i.img)} alt={tr(i.cap)} loading="lazy" width={1120} height={1400} />
                {imageZoom && <ImageZoom src={interiorImage(i.img)} alt={tr(i.cap)} x={i.x} y={i.y} />}
                {!minimal && <a className="spot-label" href={`#${i.sku}`} style={{ left: `${i.x}%`, top: `${i.y}%`, translate: "-50% 0" }}>{displaySku(i.sku)} · {tr(i.name)}</a>}</div>
              {!hideInteriorCaptions && <figcaption className={nativeNames?.[i.sku] ? "native-caption" : undefined}>
                {nativeNames?.[i.sku] ? <b className="sku">{displaySku(i.sku)}</b> : minimal ? <b>{displaySku(i.sku)} · {tr(i.name)}</b> : <><b>{tr(i.cap)}</b><span>{tr(i.sub)}</span></>}
                <ProductNativeName name={nativeNames?.[i.sku]} />
              </figcaption>}
            </figure>
          ))}
        </div>
        <p className="mock-note">{tr("Визуализации показывают, как декоративные накладки могут выглядеть в интерьере.")}</p>
      </div></section>
      <section className="dark"><div className="wrap split">
        <div><h2>{tr("Где это уместно")}</h2><p>{tr(placementIntro[s.theme])}</p></div>
        <p>{tr(placementCopy[s.theme])}</p>
      </div></section>
      <section className="install"><div className="wrap">
        <div className="sec-head"><h2>{tr("Как установить")}</h2></div>
        <img src={installSteps.url} alt={tr("Иллюстрация установки накладки в три шага")} loading="lazy" width={1330} height={600} style={{ width: "100%", maxWidth: 760, height: "auto", display: "block", margin: "0 auto 24px", mixBlendMode: "multiply" }} />
        <ol className="steps">
          {["Снимите защитную плёнку с клейких полосок на обратной стороне накладки.", "Наденьте накладку на штатную рамку так, чтобы она полностью её закрыла.", "Прижмите по краям на несколько секунд. Розетка или клавиша остаются открытыми и работают как прежде."].map((x) => <li className="step" key={x}><p>{tr(x)}</p></li>)}
        </ol>
      </div></section>
    </Layout>
  );
}
