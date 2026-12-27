"use client";

import { useState } from "react";
import LiveDemoButton from "@/components/live-demo-button";
import { Breadcrumb, Modules, NextLink, useCopy } from "./elements";
import Checklist from "./checklist";
import s from "./experience.module.css";
import { Anchor, Building, Database, Ship, Users } from "lucide-react";

export default function Directory() {
  const c = useCopy("masters");
  const [active, setActive] = useState<number | null>(0);
  const categories = [...c.steps, c.t("vendor")];
  const values = [...c.values, "VND-07"];
  const descriptions = [...c.descriptions, c.t("vendorDetail")];
  return <main className={s.page}>
    <Breadcrumb slug="masters"/>
    <section className={s.directory}>
      <header><small>{c.title}</small><h1>{c.headline}</h1></header>
      <div className={s.graph}>
        <svg viewBox="0 0 400 400" aria-hidden>
          <circle cx="200" cy="200" r="158" stroke="currentColor" opacity=".18" fill="none"/>
          {["200 42","358 200","200 358","42 200"].map((point,i)=>
            <path key={point} d={"M200 200 L"+point} strokeWidth="2" stroke={i===active?"#754be3":"#bfbae0"}/>)}
        </svg>
        <div key={active} aria-live="polite"><Database/><b>{active===null?c.record:values[active]}</b></div>
        {[Users,Ship,Anchor,Building].map((Icon,i)=>
          <button key={i} aria-pressed={i===active} onClick={()=>setActive(i)}><Icon/>{categories[i]}</button>)}
        <small>{c.sample} · {c.record}</small>
      </div>
      <article>
        <h2>{c.workflow}</h2>
        {categories.map((label,i)=><div key={label}>
          <button aria-expanded={i===active} onClick={()=>setActive(i===active?null:i)}>{label}<span>{i===active?"−":"+"}</span></button>
          {i===active && <p>{descriptions[i]}</p>}
        </div>)}
      </article>
    </section>
    <div className={s.wrap}>
      <Checklist items={c.steps}/>
      <section className={s.editorial}><div><h2>{c.handoff}</h2><p>{c.detail}</p><NextLink to="freight-jobs"/></div><LiveDemoButton/></section>
    </div>
    <Modules current="masters"/>
  </main>;
}
