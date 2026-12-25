import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { langSearch, useDocumentLang, useLang, useT, useTr, type Lang } from "@/lib/i18n";
import { displaySku, type Card } from "@/lib/catalog";
import { imageSrc } from "@/lib/media";
import { Button } from "@/components/ui/button";
import { ProductNativeName, type NativeName } from "./NativeName";
import { ImageZoom } from "./ImageZoom";

const NAV = [
  ["/", "nav.home", "Главная"], ["/china", "nav.china", "Китай"], ["/georgia", "nav.georgia", "Грузия"],
  ["/italy", "nav.italy", "Италия"], ["/japan", "nav.japan", "Япония"], ["/offices", "nav.offices", "Офисы"],
  ["/order", "nav.order", "Заказать"],
] as const;

export function Layout({ theme, children }: { theme: string; children: ReactNode }) {
  useDocumentLang();
  const lang = useLang();
  const t = useT();
  const tr = useTr();
  const [open, setOpen] = useState(false);
  return (
    <div data-theme={theme}>
      <header className="top"><div className="wrap">
        <Link className="logo" to="/" search={langSearch(lang)}>Plate<span>ka</span></Link>
        <nav className={`nav${open ? " open" : ""}`} aria-label={tr("Разделы")}>
          {NAV.map(([to, k, ru]) => to === "/order" ? (
            <span key={to} className="soon-off" aria-disabled="true" title={tr("Пока недоступно")}>{t(k, ru)}</span>
          ) : (
            <Link key={to} to={to} search={langSearch(lang)} activeOptions={{ exact: true, includeSearch: false }}
              activeProps={{ "aria-current": "page" }}>{t(k, ru)}</Link>
          ))}
        </nav>
        <Button className="burger" aria-expanded={open} aria-label={tr("Меню")} onClick={() => setOpen(!open)}>☰</Button>
        <div className="langs" role="group" aria-label={tr("Язык")}>
          {(["he", "ru", "en"] as Lang[]).map((l) => (
            <Link key={l} to="." search={(prev) => { const { lang: _old, ...rest } = prev; return l === "ru" ? rest : { ...rest, lang: l }; }}
              aria-pressed={lang === l} role="button">{l === "he" ? "עב" : l.toUpperCase()}</Link>
          ))}
        </div>
      </div></header>
      <main>{children}</main>
      <footer><div className="wrap">
        <div><Link className="logo" to="/" search={langSearch(lang)}>Plate<span>ka</span></Link>
          <p>{tr("Dress your plate · декор для розеток и выключателей")}</p></div>
        <p>{tr("Мы не делаем розетки и выключатели и не вмешиваемся в электрику. На сайте представлены визуализации дизайна, а не фото готового изделия.")}</p>
      </div></footer>
    </div>
  );
}

export function CatalogNote({ customOrder = false, text }: { customOrder?: boolean; text?: string | undefined }) {
  const tr = useTr();
  return (
    <p className="mock-note catalog-note">{tr(text ?? "* Цена указана за одну декоративную накладку. Накладка клеится поверх квадратной панели. Штатная рамка, клавиша и механизм остаются на месте. Перед заказом пришлите фото вашей панели, чтобы мы подтвердили размер и посадку.")}{customOrder && tr(" Для индивидуального дизайна итоговая цена зависит от количества накладок и сложности знака.")}</p>
  );
}

export function CatalogSizingNote({ home = false, customOrder = false }: { home?: boolean; customOrder?: boolean }) {
  const tr = useTr();
  return <div className={`mock-note catalog-sizing-note${home ? " sizing-home" : ""}`}>
    {!home && <p>* <strong>{tr("Цена указана за одну декоративную накладку.")}</strong> {tr("Штатная рамка, клавиша и механизм остаются на месте.")}{customOrder && tr(" Для индивидуального дизайна итоговая цена зависит от количества накладок и сложности знака.")}</p>}
    <div className="sizing-illustrations">
      <SizingDrawing wide={false} />
      <SizingDrawing wide />
      <p className="sizing-custom"><strong>{tr("Другие размеры?")}</strong> <span>{tr("Мы можем подготовить накладку и для вашей панели.")}</span></p>
    </div>
  </div>;
}

function SizingDrawing({ wide }: { wide: boolean }) {
  const tr = useTr();
  const left = wide ? 38 : 65;
  const width = wide ? 154 : 100;
  const title = tr(wide ? "Широкие панели:" : "Стандартные израильские розетки и выключатели:");
  return <figure className="sizing-drawing">
    <figcaption>{title}</figcaption>
    <svg viewBox="0 0 280 185" role="img" aria-label={`${title} ${tr("ширина -- мм, высота -- мм, длина -- мм.")}`}>
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x={left} y="38" width={width} height="96" rx="6" className="sizing-panel" />
        <rect x={wide ? 83 : left + 12} y={wide ? 54 : 50} width={wide ? 64 : width - 24} height={wide ? 64 : 72} rx="3" />
        {wide && <>
          <circle cx="115" cy="86" r="27" />
          <g fill="currentColor" stroke="none">
            <circle cx="103" cy="83" r="3.5" />
            <circle cx="127" cy="83" r="3.5" />
            <circle cx="115" cy="98" r="3.5" />
          </g>
        </>}
        <path d={`M${left} 26v-10m${left + width} 10v-10M${left} 21h${width}m-${width - 4} -3l-4 3 4 3m${width - 8} -6l4 3 -4 3`} />
        <path d={`M${left - 12} 38h-10m10 96h-10m5 -96v96m-3 -92l3 -4 3 4m-6 88l3 4 3 -4`} />
        <rect x="218" y="38" width="12" height="96" rx="2" className="sizing-panel" />
        <path d="M218 146v10m12 -10v10m-12 -5h12m-8 -3l-4 3 4 3m4 -6l4 3 -4 3" />
      </g>
      <g fill="currentColor" fontSize="11" textAnchor="middle">
        <text x={left + width / 2} y="11">{tr("Ширина -- мм")}</text>
        <text transform={`translate(${left - 30} 86) rotate(-90)`}>{tr("Высота -- мм")}</text>
        <text x="214" y="174">{tr("Длина -- мм")}</text>
      </g>
    </svg>
  </figure>;
}

export function ProductCard({ c, minimal = false, nativeName }: { c: Card; minimal?: boolean; nativeName?: NativeName | undefined }) {
  const lang = useLang();
  const t = useT();
  const tr = useTr();
  return (
    <article className="card" id={c.sku}>
      <div className="ph">
        {!minimal && c.tag && <span className={`tag${c.soon ? " soon" : ""}`}>{tr(c.tag)}</span>}
        <img src={imageSrc(c.img)} alt={`${tr(c.name)}, ${tr(c.kind).toLowerCase()}, ${tr("белая накладка на квадратной панели")}`} loading="lazy" width={900} height={900} />
        <ImageZoom src={imageSrc(c.img)} alt={`${displaySku(c.sku)} · ${tr(c.name)}`} product />
      </div>
      <div className="body">
        <span className="sku">{displaySku(c.sku)}{!minimal && <> · <span>{tr(c.kind)}</span></>}</span>
        {!nativeName && <h3>{tr(c.name)}</h3>}{!minimal && <p className="where">{tr(c.where)}</p>}
        <ProductNativeName name={nativeName} />
        <div className="foot">
          <span className="price">₪ __</span>
          {c.soon ? <span className="where">{tr("Скоро")}</span>
            : <span className="order-link soon-off" aria-disabled="true" title={tr("Пока недоступно")}>{t("btn.order", "Заказать")}</span>}
        </div>
      </div>
    </article>
  );
}
