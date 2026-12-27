"use client";

import { useState } from "react";
import LiveDemoButton from "@/components/live-demo-button";
import { Breadcrumb, Modules, NextLink, useCopy } from "./elements";
import Checklist from "./checklist";
import s from "./experience.module.css";
import { useFormatter } from "next-intl";
import { Truck } from "lucide-react";

export default function Trucking() {
  const c = useCopy("trucking");
  const [stop, drive] = useState(0);
  const [unit, dispatch] = useState(0);
  const stops = c.t.raw("cities.stops") as string[];
  const format = useFormatter();
  return <main className={s.page}>
    <Breadcrumb slug="trucking"/>
    <section className={s.highway}>
      <small>{c.title}</small><h1>{c.headline}</h1>
      <div>{c.sample} · {c.record}<b>{c.values[2]}</b></div>
    </section>
    <section className={s.dispatch}>
      <article>
        <h2>{c.workflow}</h2>
        <div className={s.units}>
          {[0,1].map(i=><button key={i} aria-pressed={unit===i} onClick={()=>{dispatch(i);drive(i)}}><Truck/> {c.t("cities.van")} {format.number(i+1)}</button>)}
        </div>
        <output key={unit+"-"+stop}>{c.t("cities.van")} {format.number(unit+1)} · {stops[stop]} {stop===2?"✓":"→"}</output>
        {c.steps.map((step,i)=><div className={s.spec} key={step}>
          <h3>{step}</h3><strong>{c.values[i]}</strong><p>{c.descriptions[i]}</p>
        </div>)}
        <LiveDemoButton/>
      </article>
      <div className={s.gps} dir="ltr">
        <svg viewBox="0 0 400 600" preserveAspectRatio="none" aria-hidden>
          <path d="M-40 80L380 490M100 -40L460 270M0 480L350 0M60 630L430 100" stroke="#365052" strokeWidth="17"/>
          <path d="M110 84 C110 210 290 155 290 300 S110 395 110 516" fill="none" stroke="#091b20" strokeWidth="34"/>
          <path d="M110 84 C110 210 290 155 290 300 S110 395 110 516" fill="none" stroke="#a2f89e" strokeDasharray="9 8" strokeWidth="3"/>
        </svg>
        {stops.map((name,i)=><button key={name} aria-pressed={stop===i} onClick={()=>drive(i)}>{name}</button>)}
        <div style={{offsetDistance:stop*50+"%"}}><Truck/></div>
      </div>
    </section>
    <div className={s.wrap}>
      <Checklist items={c.steps}/>
      <section className={s.release}><NextLink to="warehouse"/><div><h2>{c.handoff}</h2><p>{c.detail}</p></div></section>
    </div>
    <Modules current="trucking"/>
  </main>;
}
