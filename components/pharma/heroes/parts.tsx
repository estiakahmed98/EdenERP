"use client";
import type { ReactNode, SVGProps } from "react";
import { useTranslations } from "next-intl";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import LiveDemoButton from "@/components/live-demo-button";
import { usePharma } from "../ui";
import { recordsOf } from "../model";
import type { PharmaSlug } from "../registry";
import s from "./heroes.module.css";
export { s };
export function useHero(slug: PharmaSlug) {
  const p = usePharma();
  const rows = recordsOf(p.state, slug);
  return {
    ...p,
    rows,
    record:
      rows.find((r) => r.phase === "draft" || r.phase === "quarantined") ??
      rows[0],
    index: (value: number) => new Intl.NumberFormat(p.locale, {
      minimumIntegerDigits: 2,
      useGrouping: false,
      ...(p.locale === "ne" ? { numberingSystem: "deva" } : {}),
    }).format(value),
    currency: new Intl.NumberFormat(p.locale, {
      style: "currency", currency: "BDT", currencyDisplay: "narrowSymbol",
    }).formatToParts(0).find(part => part.type === "currency")!.value,
    h: useTranslations("pages.pharmaApp.heroes"),
  };
}
export function Frame({
  slug,
  children,
  className = "",
}: {
  slug: PharmaSlug;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section data-pharma-hero={slug} className={`${s.hero} ${className}`}>
      {children}
    </section>
  );
}
export function Intro({
  slug,
  children,
}: {
  slug: PharmaSlug;
  children?: ReactNode;
}) {
  const { t, h } = useHero(slug);
  return (
    <header className={s.intro}>
      <p className={s.eyebrow}>{t(`pages.${slug}.title`)}</p>
      <h1>
        {h.rich(`pages.${slug}.headline`, { em: (chunk) => <em>{chunk}</em> })}
      </h1>
      {children}
    </header>
  );
}
export function Lead({ slug }: { slug: PharmaSlug }) {
  const { h } = useHero(slug);
  return <p className={s.lead}>{h(`pages.${slug}.description`)}</p>;
}
export function Actions() {
  const h = useTranslations("pages.pharmaApp.heroes");
  return (
    <div className={s.actions}>
      <LiveDemoButton />
      <a href="#pharma-workspace">
        {h("explore")}
        <ArrowDownRight size={17} aria-hidden="true" />
      </a>
    </div>
  );
}
export function Caption({ children }: { children?: ReactNode }) {
  const h = useTranslations("pages.pharmaApp.heroes");
  return (
    <figcaption className={s.caption}>
      {children ?? h("illustrative")}
    </figcaption>
  );
}
export function Label({ children }: { children: ReactNode }) {
  return <span className={s.label}>{children}</span>;
}
export function Phase({ value }: { value: string }) {
  const t = useTranslations("pages.pharmaApp.phase");
  return (
    <span className={s.phase} data-phase={value}>
      {t(value)}
    </span>
  );
}
export function Sheet({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`${s.sheet} ${className}`}>{children}</div>;
}
export function Arrow() {
  return <ArrowUpRight size={16} aria-hidden="true" />;
}
export function Art({
  children,
  label,
  ...props
}: SVGProps<SVGSVGElement> & { label: string }) {
  return (
    <svg
      viewBox="0 0 640 330"
      fill="none"
      role="img"
      aria-label={label}
      className={s.art}
      {...props}
    >
      {children}
    </svg>
  );
}
export function Vial({
  x = 0,
  y = 0,
  scale = 1,
}: {
  x?: number;
  y?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect
        x="12"
        y="0"
        width="40"
        height="14"
        rx="3"
        fill="var(--hero-blue)"
      />
      <path
        d="M16 14v16L4 44v95q0 10 10 10h36q10 0 10-10V44L48 30V14"
        fill="var(--hero-glass)"
        stroke="var(--hero-line)"
        strokeWidth="1.5"
      />
      <path d="M9 80h46v58H9z" fill="var(--hero-tint)" />
      <path
        d="M13 40v94"
        stroke="var(--hero-paper)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect
        x="7"
        y="65"
        width="50"
        height="41"
        rx="3"
        fill="var(--hero-paper)"
        stroke="var(--hero-line)"
      />
      <path
        d="M18 77h27m-27 7h20m-20 10h27"
        stroke="var(--hero-blue)"
        strokeWidth="2"
      />
    </g>
  );
}
export function Carton({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M0 26 65 0l90 38-65 28Z"
        fill="var(--hero-tint)"
        stroke="var(--hero-line)"
      />
      <path
        d="M0 26v87l90 39V66Z"
        fill="var(--hero-paper)"
        stroke="var(--hero-line)"
      />
      <path
        d="M90 66v86l65-28V38Z"
        fill="var(--hero-glass)"
        stroke="var(--hero-line)"
      />
      <path d="m10 52 70 30v19L10 71Z" fill="var(--hero-blue)" />
      <path
        d="m12 94 46 20m-46-9 32 14"
        stroke="var(--hero-line)"
        strokeWidth="2"
      />
    </g>
  );
}
export function Machine({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M35 65h125l22 100H13Z"
        fill="var(--hero-paper)"
        stroke="var(--hero-line)"
        strokeWidth="2"
      />
      <ellipse
        cx="97"
        cy="65"
        rx="63"
        ry="23"
        fill="var(--hero-tint)"
        stroke="var(--hero-line)"
        strokeWidth="2"
      />
      <path
        d="M34 65v70c0 30 126 30 126 0V65M55 153v30m85-30v30M97 45V7m-20 0h40"
        stroke="var(--hero-line)"
        strokeWidth="2"
      />
      <rect
        x="69"
        y="77"
        width="57"
        height="39"
        rx="7"
        fill="var(--hero-navy)"
      />
      <path
        d="M78 97h11l5-10 8 21 6-11h8"
        stroke="var(--hero-blue)"
        strokeWidth="2"
      />
      <path d="M23 136h147" stroke="var(--hero-line)" strokeDasharray="4 5" />
    </g>
  );
}
