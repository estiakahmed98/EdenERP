"use client";

import { useState } from "react";
import LiveDemoButton from "@/components/live-demo-button";
import { Breadcrumb, Modules, NextLink, useCopy } from "./elements";
import Checklist from "./checklist";
import s from "./experience.module.css";
import { Plane, PlaneLanding, PlaneTakeoff } from "lucide-react";

export default function Aviation() {
  const c = useCopy("airline-agency");
  const [airport, select] = useState(0);
  const [row, show] = useState(0);
  return <main className={s.page}>
    <Breadcrumb slug="airline-agency"/>
    <section className={s.sky}>
      <small>{c.title}</small><h1>{c.headline}</h1>
    </section>
    <section className={s.terminal}>
      <small>{c.sample} · {c.record}</small>
      <div className={s.flight} dir="ltr">
        <button aria-pressed={!airport} onClick={()=>select(0)}>DAC <span>Dhaka</span></button>
        <div><svg viewBox="0 0 300 70" aria-hidden><path d="M0 64 Q150 -32 300 64" strokeDasharray="4 4" stroke="currentColor" fill="none"/></svg>
          <Plane style={{offsetDistance:airport?"98%":"2%"}}/></div>
        <button aria-pressed={!!airport} onClick={()=>select(1)}>DOH <span>Doha</span></button>
      </div>
      <output key={airport}>{airport?<PlaneLanding/>:<PlaneTakeoff/>}{airport?"Hamad International Airport":"Hazrat Shahjalal International Airport"}</output>
      <h2>{c.workflow}</h2>
      <div className={s.departures}>
        <div>{c.steps.map((step,i)=><button key={step} aria-pressed={row===i} onClick={()=>show(i)}>
          {step}<b>{c.values[i]}</b></button>)}</div>
        <article key={row} aria-live="polite"><small>AWB · DAC / DOH</small><h3>{c.steps[row]}</h3><p>{c.descriptions[row]}</p></article>
      </div>
      <Checklist items={c.steps}/>
      <footer><LiveDemoButton/><div><h2>{c.handoff}</h2><p>{c.detail}</p><NextLink to="warehouse"/></div></footer>
    </section>
    <Modules current="airline-agency"/>
  </main>;
}
