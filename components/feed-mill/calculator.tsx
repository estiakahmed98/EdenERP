"use client";
import { useState } from "react";
import { useFormatter } from "next-intl";
import type { MillSlug } from "./registry";
import g from "./guide.module.css";

const examples: Record<
  MillSlug,
  [min: number, max: number, step: number, calculate: (value: number) => number]
> = {
  intake: [3000, 15000, 100, (x) => x - 3000],
  "lots-trace": [0, 2000, 25, (x) => 2000 - x],
  "ingredients-prices": [0, 1000, 5, (x) => x * 32],
  "feeds-formulas": [0, 100, 1, (x) => (500 * x) / 100],
  batches: [0, 5000, 50, (x) => x / 50],
  dealers: [0, 200, 1, (x) => 200 - x],
  "feed-setup": [10, 60, 5, (x) => 100 * x],
};

export default function Calculator({
  slug,
  input,
  result,
}: {
  slug: MillSlug;
  input: string;
  result: string;
}) {
  const [min, max, step, calculate] = examples[slug];
  const [value, setValue] = useState((min + max) / 2);
  const fmt = useFormatter();
  return (
    <div className={g.control}>
      <label>
        <span>
          {input}
          <b>{fmt.number(value)}</b>
        </span>
        <input
          type="range"
          aria-label={input}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => setValue(e.target.valueAsNumber)}
        />
      </label>
      <output>
        {result}
        <strong key={value}>{fmt.number(calculate(value))}</strong>
      </output>
    </div>
  );
}
