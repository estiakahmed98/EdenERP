"use client";

import { useState } from "react";
import LiveDemoButton from "@/components/live-demo-button";
import { Breadcrumb, Modules, NextLink, useCopy } from "./elements";
import Checklist from "./checklist";
import s from "./experience.module.css";
import { Anchor, Building, Database, Ship, Users, Search } from "lucide-react";

const symbols = [Users, Ship, Anchor, Building];

export default function Directory() {
  const c = useCopy("masters");
  const [active, setActive] = useState<number | null>(0);
  const categories = [...c.steps, c.t("vendor")];
  const values = [...c.values, "VND-07"];
  const descriptions = [...c.descriptions, c.t("vendorDetail")];
  const [query, search] = useState("");
  const [job, selectJob] = useState(0);
  const jobs = [
    values,
    ["Delta Foods", "SEA-09", "SGSIN · " + c.t("cities.singapore"), "VND-12"],
    ["River Trading", "SEA-04", "AEJEA · " + c.t("cities.dubai"), "VND-07"],
  ];
  const records = jobs
    .flatMap((row, j) => row.map((value, i) => ({ value, i, j })))
    .filter(({ value, i }) =>
      (categories[i] + " " + value)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    );
  return (
    <main className={`${s.page} ${s.workspace}`}>
      <Breadcrumb slug="masters" />
      <section className={s.directory}>
        <header>
          <small>{c.title}</small>
          <h1>{c.headline}</h1>
        </header>
        <div className={s.graph}>
          <svg viewBox="0 0 400 400" aria-hidden>
            <circle
              cx="200"
              cy="200"
              r="158"
              stroke="currentColor"
              opacity=".18"
              fill="none"
            />
            {["200 42", "358 200", "200 358", "42 200"].map((point, i) => (
              <path
                key={point}
                d={"M200 200 L" + point}
                strokeWidth="2"
                stroke="currentColor"
                opacity={i === active ? 1 : 0.25}
              />
            ))}
          </svg>
          <div key={active} aria-live="polite">
            <Database />
            <b>{active === null ? c.record : values[active]}</b>
          </div>
          {symbols.map((Icon, i) => (
            <button
              key={i}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <Icon />
              {categories[i]}
            </button>
          ))}
          <small>
            {c.sample} · {c.record}
          </small>
        </div>
        <article>
          <h2>{c.workflow}</h2>
          {categories.map((label, i) => (
            <div key={label}>
              <button
                aria-expanded={i === active}
                onClick={() => setActive(i === active ? null : i)}
              >
                {label}
                <span>{i === active ? "−" : "+"}</span>
              </button>
              {i === active && <p>{descriptions[i]}</p>}
            </div>
          ))}
        </article>
      </section>
      <div className={s.wrap}>
        <section className={s.panel}>
          <small>{c.sample}</small>
          <h2>{c.t("search")}</h2>
          <label className={s.search}>
            <Search size={19} />
            <input
              type="search"
              aria-label={c.t("search")}
              placeholder={categories.join(" · ")}
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <div className={s.records}>
            {records.map(({ value, i, j }) => {
              const Icon = symbols[i];
              return (
                <button
                  key={j + "-" + i}
                  aria-pressed={job === j}
                  onClick={() => selectJob(j)}
                >
                  <Icon size={20} />
                  <span>
                    {categories[i]}
                    <b>{value}</b>
                  </span>
                  <b dir="ltr">FF-10{j + 1}</b>
                </button>
              );
            })}
            {!records.length && <p role="status">{c.t("empty")}</p>}
          </div>
        </section>
        <section className={s.panel}>
          <h2>{c.t("byJob")}</h2>
          <div className={s.metrics}>
            {jobs.map((_, j) => (
              <button
                key={j}
                aria-pressed={j === job}
                onClick={() => selectJob(j)}
              >
                FF-10{j + 1}
              </button>
            ))}
          </div>
          <dl className={s.cards} key={job}>
            {symbols.map((Icon, i) => (
              <div key={i}>
                <Icon />
                <dt>{categories[i]}</dt>
                <dd>{jobs[job][i]}</dd>
              </div>
            ))}
          </dl>
        </section>
        <Checklist items={c.steps} />
        <section className={s.editorial}>
          <div>
            <h2>{c.handoff}</h2>
            <p>{c.detail}</p>
            <NextLink to="freight-jobs" />
          </div>
          <LiveDemoButton />
        </section>
      </div>
      <Modules current="masters" />
    </main>
  );
}
