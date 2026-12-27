"use client";

import { useEffect, useState } from "react";
import LiveDemoButton from "@/components/live-demo-button";
import { Breadcrumb, Modules, NextLink, useCopy } from "./elements";
import Checklist from "./checklist";
import s from "./experience.module.css";
import { useFormatter } from "next-intl";
import { FileDown } from "lucide-react";

const months = [
  [
    [2, 3, 1, 4],
    [3200, 4700, 1800, 5400],
    [500, 700, 300, 1100],
  ],
  [
    [2, 4, 3, 3],
    [3100, 6200, 4300, 4800],
    [500, 1100, 800, 1200],
  ],
];

function MetricValue({
  value,
  currency,
}: {
  value: number;
  currency: boolean;
}) {
  const format = useFormatter();
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    let frame: number;
    function tick(now: number) {
      const progress = Math.min(1, (now - start) / 500);
      setDisplay(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  const label = (n: number) =>
    (currency ? "USD " : "") + format.number(n, { numberingSystem: "latn" });
  return (
    <output>
      <span aria-hidden>{label(display)}</span>
      <span className="sr-only">{label(value)}</span>
    </output>
  );
}

export default function Reports() {
  const c = useCopy("freight-reports");
  const format = useFormatter();
  const [month, setMonth] = useState(1);
  const [metric, choose] = useState(2);
  const [week, inspect] = useState<number | null>(null);
  const [preview, generate] = useState(false);
  const datasets = months.map((data) => [
    ...data,
    data[1].map((cost, i) => cost + data[2][i]),
  ]);
  const series = datasets[month];
  const labels = [...c.steps, c.t("revenue")];
  const total = (i: number, m = month) =>
    datasets[m][i].reduce((sum, n) => sum + n, 0);
  const amount = (n: number, i: number) =>
    (i ? "USD " : "") + format.number(n, { numberingSystem: "latn" });
  const period = (i: number) => c.t.raw("periods")[i];
  const peak = Math.max(...series[metric]);
  return (
    <main className={`${s.page} ${s.workspace}`}>
      <Breadcrumb slug="freight-reports" />
      <section className={s.analytics}>
        <header>
          <small>{c.title}</small>
          <h1>{c.headline}</h1>
        </header>
        <div className={s.finance}>
          <div>
            {c.sample} · {month ? c.record : period(month)}
            <select
              aria-label={c.t("period")}
              value={month}
              onChange={(e) => {
                setMonth(Number(e.target.value));
                inspect(null);
              }}
            >
              {[0, 1].map((i) => (
                <option key={i} value={i}>
                  {period(i)}
                </option>
              ))}
            </select>
          </div>
          <MetricValue
            value={week === null ? total(metric) : series[metric][week]}
            currency={metric !== 0}
          />
          <div className={s.plot} dir="ltr" key={month + "-" + metric}>
            {series[metric].map((value, i) => (
              <button
                key={i}
                aria-label={
                  c.t("week") + " " + (i + 1) + " · " + amount(value, metric)
                }
                aria-pressed={week === i}
                onClick={() => inspect(i === week ? null : i)}
              >
                <span
                  style={{
                    height: (value / peak) * 85 + "%",
                    animationDelay: i * 70 + "ms",
                  }}
                />
                {c.t("week")} {i + 1}
              </button>
            ))}
          </div>
          <div className={s.metrics}>
            {labels.map((label, i) => (
              <button
                key={label}
                aria-pressed={i === metric}
                onClick={() => {
                  choose(i);
                  inspect(null);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <aside>
          <h2>{c.workflow}</h2>
          {c.steps.map((label, i) => (
            <article key={label}>
              <h3>{label}</h3>
              <p>{c.descriptions[i]}</p>
            </article>
          ))}
          <LiveDemoButton />
        </aside>
      </section>
      <section className={`${s.wrap} ${s.panel}`}>
        <small>{c.sample}</small>
        <h2>{c.t("compare")}</h2>
        <div className={s.cards}>
          {labels.map((label, i) => (
            <div key={label}>
              <h3>{label}</h3>
              {[0, 1].map((m) => (
                <div className={s.bar} key={m}>
                  {period(m)}
                  <b>{amount(total(i, m), i)}</b>
                  <span
                    style={{
                      width:
                        (100 * total(i, m)) /
                          Math.max(total(i, 0), total(i, 1)) +
                        "%",
                    }}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
      <section className={`${s.wrap} ${s.panel}`}>
        <small>
          {c.sample} · {period(month)}
        </small>
        <h2>{c.t("weekly")}</h2>
        <div className={s.metrics}>
          {months.map((_, m) => (
            <button
              key={m}
              aria-pressed={month === m}
              onClick={() => {
                setMonth(m);
                inspect(null);
              }}
            >
              {period(m)}
            </button>
          ))}
        </div>
        <div className={s.weeks} key={month}>
          {series[0].map((_, w) => (
            <article key={w}>
              <h3>
                {c.t("week")} {w + 1}
              </h3>
              <dl>
                {[0, 3, 1, 2].map((i) => (
                  <div key={i}>
                    <dt>{labels[i]}</dt>
                    <dd>{amount(series[i][w], i)}</dd>
                  </div>
                ))}
              </dl>
              <strong>
                {c.t("margin")} ·{" "}
                {format.number(series[2][w] / series[3][w], {
                  style: "percent",
                  maximumFractionDigits: 1,
                })}
              </strong>
            </article>
          ))}
        </div>
      </section>
      <section className={s.wrap}>
        <button
          className={s.generate}
          aria-expanded={preview}
          onClick={() => generate(!preview)}
        >
          <FileDown />
          {c.t("preview")} · {period(month)}
        </button>
        {preview && (
          <dl className={s.sheet} key={month}>
            {labels.map((label, i) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{month && i < 3 ? c.values[i] : amount(total(i), i)}</dd>
              </div>
            ))}
          </dl>
        )}
        <Checklist items={c.steps} />
        <h2>{c.handoff}</h2>
        <p>{c.detail}</p>
        <NextLink to="freight-jobs" />
      </section>
      <Modules current="freight-reports" />
    </main>
  );
}
