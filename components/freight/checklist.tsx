"use client";

import { useState, type ReactNode } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { Check, RotateCcw } from "lucide-react";
import s from "./freight.module.css";

export default function Checklist({ items, children, module = "freightForwarding" }: { items: string[]; children: ReactNode; module?: "feedMill" | "freightForwarding" }) {
  const t = useTranslations(`layout.header.modules.${module}`);
  const format = useFormatter();
  const [checked, setChecked] = useState<number[]>([]);
  const next = items.findIndex((_, i) => !checked.includes(i));
  return <>
    <div className={s.figure}>
      {children}
      <div className={s.ticket} aria-hidden="true">
        <span>{next < 0 ? <Check size={19}/> : format.number(next + 1, {minimumIntegerDigits: 2})}</span>
        {next < 0 ? t("checklist") : items[next]}
      </div>
    </div>
    <fieldset className={s.strip}>
      <legend className="sr-only">{t("checklist")}</legend>
      <div className={s.meter}>
        <strong>{t("checklist")}</strong>
        <output>{format.number(checked.length)} / {format.number(items.length)}</output>
        <progress aria-label={t("checklist")} max={items.length} value={checked.length} />
      </div>
      {items.map((item, i) => (
        <label key={item} className={s.step}>
          <input type="checkbox" className="sr-only" checked={checked.includes(i)}
            onChange={() => setChecked(prev => prev.includes(i) ? prev.filter(n => n !== i) : [...prev, i])} />
          <span aria-hidden>{checked.includes(i) ? <Check size={18}/> : format.number(i+1,{minimumIntegerDigits:2})}</span>
          {item}
        </label>
      ))}
      <button type="button" disabled={!checked.length} onClick={() => setChecked([])} className={s.reset}>
        <RotateCcw aria-hidden size={15} />{t("reset")}
      </button>
    </fieldset>
  </>;
}
