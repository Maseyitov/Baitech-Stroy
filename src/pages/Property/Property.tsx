import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { AnimatePresence, motion } from "motion/react";
import { Bookmark, Check, GitCompareArrows, Link2 } from "lucide-react";
import { CATALOG_PATH, COMPANY } from "@/constants";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";
import { PHOTOS } from "@/assets/photos";
import { projectBySlug } from "@/data/projects";
import { PROPERTIES } from "@/features/catalog/data";
import type { Currency } from "@/features/catalog/types";
import {
  bedroomsLabel,
  formatNumber,
  formatPpm,
  formatPrice,
} from "@/features/catalog/format";
import { useCompare, useFavorites } from "@/features/catalog/useFavorites";
import {
  FloorSchematic,
  PlanSchematic,
} from "@/features/catalog/components/FloorPlan";
import Panorama from "@/features/catalog/components/Panorama";
import PropertyCard from "@/features/catalog/components/PropertyCard";
import ListLinks from "@/features/catalog/components/ListLinks";
import { Segmented } from "@/features/catalog/components/controls";
import { useLeadModal } from "@/components/forms/leadModalContext";
import Reveal from "@/components/motion/Reveal";
import NotFound from "@/pages/NotFound/NotFound";

// Фото для «вида из окна» по направлению вида
const VIEW_PHOTO: Record<string, string> = {
  "На горы": PHOTOS.bishkek_mountains,
  "На город": PHOTOS.bishkek_aerial,
  "На парк": PHOTOS.yard_1,
  "Во двор": PHOTOS.yard_2,
};

type Tab = "plan" | "floor" | "view";

/** Страница квартиры / помещения из подбора */
export default function Property() {
  const { id = "" } = useParams();
  const item = PROPERTIES.find((p) => p.id === id);
  const [tab, setTab] = useState<Tab>("plan");
  const [currency, setCurrency] = useState<Currency>("KGS");
  const [copied, setCopied] = useState(false);
  const fav = useFavorites();
  const cmp = useCompare();
  const openLead = useLeadModal();

  const similar = useMemo(
    () =>
      item
        ? PROPERTIES.filter(
            (p) => p.id !== item.id && p.kind === item.kind && !p.reserved,
          )
            // Ближе по площади, и тот же проект в приоритете
            .map((p) => ({
              p,
              score:
                Math.abs(p.area - item.area) -
                (p.projectId === item.projectId ? 50 : 0),
            }))
            .sort((a, b) => a.score - b.score)
            .map(({ p }) => p)
            .slice(0, 3)
        : [],
    [item],
  );

  if (!item) return <NotFound />;

  const project = projectBySlug(item.projectId);
  const title = `${item.type} №${item.number}`;
  const subject = `${title}, ${project?.name ?? ""}`;
  const tabs: { value: Tab; label: string }[] = [
    { value: "plan", label: "Планировка" },
    { value: "floor", label: "На этаже" },
    { value: "view", label: "Вид из окна" },
  ];
  const facts = [
    ["Площадь", `${formatNumber(item.area)} м²`],
    item.kind === "living" && ["Спальни", bedroomsLabel(item.bedrooms)],
    ["Этаж", `${item.floor} из ${item.floorsTotal}`],
    ["Потолки", `${formatNumber(item.ceiling)} м`],
    item.building && ["Корпус", item.building],
    item.levels > 1 && ["Уровней", String(item.levels)],
    ["Отделка", item.finishing ? "С отделкой" : "Без отделки"],
    ["Стороны света", item.sides.join(", ") || "—"],
  ].filter(Boolean) as [string, string][];

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* буфер недоступен — ничего страшного */
    }
  };

  return (
    <div className="bg-surface px-4 pb-16 pt-6 md:px-[3vw]">
      <Helmet>
        <title>
          {title} — {project?.name} — {COMPANY.name}
        </title>
        <meta
          name="description"
          content={`${item.type}, ${formatNumber(item.area)} м², ${item.floor} этаж. ${project?.tagline ?? ""}`}
        />
      </Helmet>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Хлебные крошки" className="text-[11px] text-muted">
          <Link to="/" className="hover:text-blue">
            Главная
          </Link>
          <span className="mx-1.5">·</span>
          <Link to={CATALOG_PATH} className="hover:text-blue">
            Выбор недвижимости
          </Link>
          <span className="mx-1.5">·</span>
          <span className="text-navy">{title}</span>
        </nav>
        <ListLinks />
      </div>

      <div className="mt-5 grid items-start gap-4 lg:grid-cols-[1.5fr_1fr] xl:gap-5">
        {/* Планировка / этаж / вид */}
        <section className="overflow-hidden rounded-xl bg-white lg:sticky lg:top-[76px]">
          <div
            className="flex gap-1 border-b border-line/50 p-3"
            role="tablist"
          >
            {tabs.map((t) => (
              <button
                key={t.value}
                type="button"
                role="tab"
                aria-selected={tab === t.value}
                onClick={() => setTab(t.value)}
                className="relative rounded-lg px-4 py-2 text-[12px]"
              >
                {tab === t.value && (
                  <motion.span
                    layoutId="prop-tab"
                    className="absolute inset-0 rounded-lg bg-navy"
                  />
                )}
                <span
                  className={cn(
                    "relative transition-colors",
                    tab === t.value && "text-white",
                  )}
                >
                  {t.label}
                </span>
              </button>
            ))}
          </div>
          <div className="relative aspect-[4/3] md:aspect-[16/11]">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className={cn(
                  "absolute inset-0",
                  tab !== "view" && "p-4 md:p-8",
                )}
              >
                {tab === "plan" &&
                  (item.plans?.[0] ? (
                    <img
                      src={item.plans[0]}
                      alt={`Планировка ${title}`}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <PlanSchematic
                      seed={item.seed}
                      levels={item.levels}
                      terrace={item.features.includes("Терраса")}
                    />
                  ))}
                {tab === "floor" && <FloorSchematic seed={item.seed} />}
                {tab === "view" && (
                  <Panorama
                    src={VIEW_PHOTO[item.views[0]] ?? PHOTOS.bishkek_mountains}
                    caption={`Вид ${item.views[0]?.toLowerCase() ?? "на горы"} · ${item.floor} этаж`}
                    className="h-full"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Описание и цена */}
        <section className="space-y-4">
          <div className="rounded-xl bg-white p-5 md:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-navy px-3 py-1 text-[11px] text-white">
                {item.type}
              </span>
              {item.reserved && (
                <span className="rounded-full bg-navy/70 px-3 py-1 text-[11px] text-white">
                  Забронировано
                </span>
              )}
              {project?.finished && (
                <span className="rounded-full bg-green/15 px-3 py-1 text-[11px] text-green">
                  Дом сдан
                </span>
              )}
            </div>
            <h1 className="mt-4 text-[26px] font-normal md:text-[34px]">
              {title}
            </h1>
            {project && (
              <Link
                to={`/projects/${project.slug}`}
                className="mt-1 inline-block font-display text-[17px] text-blue hover:text-green"
              >
                {project.name}
              </Link>
            )}
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line/60 pt-5">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[11px] text-muted">{k}</dt>
                  <dd className="mt-0.5 text-[14px]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-xl bg-white p-5 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-[30px] leading-tight md:text-[36px]">
                  {formatPrice(item.price, currency)}
                </p>
                <p className="mt-1 text-[12px] text-muted">
                  {formatPpm(item.ppm, currency)}
                </p>
              </div>
              <Segmented
                className="w-[96px] shrink-0"
                value={currency}
                onChange={setCurrency}
                options={[
                  { value: "KGS", label: "сом" },
                  { value: "USD", label: "$" },
                ]}
              />
            </div>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                disabled={item.reserved}
                onClick={() =>
                  openLead({
                    title: "Забронировать",
                    subject,
                    text: "Менеджер перезвонит и закрепит объект за вами на 3 дня.",
                  })
                }
                className="rounded-lg bg-navy px-5 py-3.5 text-[13px] text-white transition-colors hover:bg-green disabled:cursor-not-allowed disabled:opacity-50"
              >
                {item.reserved ? "Уже забронировано" : "Забронировать"}
              </button>
              <button
                type="button"
                onClick={() =>
                  openLead({ title: "Запись на просмотр", subject })
                }
                className="rounded-lg border border-navy px-5 py-3.5 text-[13px] transition-colors hover:bg-navy hover:text-white"
              >
                Записаться на просмотр
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-[12px]">
              <IconAction
                active={fav.has(item.id)}
                onClick={() => fav.toggle(item.id)}
                Icon={Bookmark}
                label={fav.has(item.id) ? "В избранном" : "В избранное"}
              />
              <IconAction
                active={cmp.has(item.id)}
                onClick={() => cmp.toggle(item.id)}
                Icon={GitCompareArrows}
                label={cmp.has(item.id) ? "В сравнении" : "Сравнить"}
              />
              <IconAction
                onClick={share}
                Icon={copied ? Check : Link2}
                label={copied ? "Ссылка скопирована" : "Поделиться"}
              />
            </div>
          </div>

          <PaymentCalc price={item.price} currency={currency} />

          {(item.features.length > 0 || item.views.length > 0) && (
            <div className="rounded-xl bg-white p-5 md:p-7">
              <h2 className="text-[15px] font-medium normal-case">
                Преимущества
              </h2>
              <ul className="mt-4 grid gap-2 text-[13px] sm:grid-cols-2">
                {[
                  ...item.features,
                  ...item.views.map((v) => `Вид ${v.toLowerCase()}`),
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check size={14} className="text-green" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      {project && (
        <Reveal className="mt-10">
          <Link
            to={`/projects/${project.slug}`}
            className="group relative block overflow-hidden rounded-xl bg-navy text-white"
          >
            <img
              src={project.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-[1.2s] group-hover:scale-105"
            />
            <div className="relative px-6 py-14 md:px-12 md:py-20">
              <p className="text-[11px] uppercase tracking-[0.16em] text-white/80">
                О проекте
              </p>
              <p className="mt-2 font-display text-[clamp(28px,4vw,52px)] font-light uppercase">
                {project.name}
              </p>
              <p className="mt-3 max-w-[460px] text-[14px] text-white/90">
                {project.tagline}
              </p>
            </div>
          </Link>
        </Reveal>
      )}

      {similar.length > 0 && (
        <section className="mt-12">
          <h2 className="text-[22px] font-normal md:text-[28px]">
            Похожие предложения
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
            {similar.map((p) => (
              <div key={p.id} className="flex">
                <PropertyCard
                  item={p}
                  view="grid"
                  currency={currency}
                  favorite={fav.has(p.id)}
                  onFavorite={fav.toggle}
                  compared={cmp.has(p.id)}
                  onCompare={cmp.toggle}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function IconAction({
  active,
  onClick,
  Icon,
  label,
}: {
  active?: boolean;
  onClick: () => void;
  Icon: typeof Check;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-lg border px-3 py-2 transition-colors",
        active
          ? "border-green bg-green text-white"
          : "border-line hover:border-navy",
      )}
    >
      <Icon size={14} />
      {label}
    </button>
  );
}

/** Калькулятор беспроцентной рассрочки: первый взнос и срок → ежемесячный платёж */
function PaymentCalc({
  price,
  currency,
}: {
  price: number;
  currency: Currency;
}) {
  const [down, setDown] = useState(30);
  const [months, setMonths] = useState(24);
  const monthly = (price * (1 - down / 100)) / months;

  return (
    <div className="rounded-xl bg-white p-5 md:p-7">
      <h2 className="text-[15px] font-medium normal-case">
        Беспроцентная рассрочка
      </h2>
      <Slider
        label="Первый взнос"
        value={down}
        min={20}
        max={90}
        step={5}
        onChange={setDown}
        display={`${down}% · ${formatPrice((price * down) / 100, currency)}`}
      />
      <Slider
        label="Срок"
        value={months}
        min={6}
        max={36}
        step={6}
        onChange={setMonths}
        display={`${months} мес.`}
      />
      <div className="mt-5 flex items-baseline justify-between border-t border-line/60 pt-4">
        <span className="text-[12px] text-muted">Ежемесячный платёж</span>
        <span className="font-display text-[24px]">
          {formatPrice(monthly, currency)}
        </span>
      </div>
    </div>
  );
}

function Slider(props: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  display: string;
}) {
  const pct = ((props.value - props.min) / (props.max - props.min)) * 100;
  return (
    <label className="mt-5 block">
      <span className="flex justify-between text-[12px]">
        <span className="text-muted">{props.label}</span>
        <span>{props.display}</span>
      </span>
      <input
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        onChange={(e) => props.onChange(Number(e.target.value))}
        style={{
          background: `linear-gradient(to right, var(--color-navy) ${pct}%, var(--color-line) ${pct}%)`,
        }}
        className="mt-3 h-1 w-full cursor-pointer appearance-none rounded-full accent-navy [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-navy"
      />
    </label>
  );
}
