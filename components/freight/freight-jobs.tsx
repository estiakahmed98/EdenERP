"use client";

import { useState } from "react";
import LiveDemoButton from "@/components/live-demo-button";
import { Breadcrumb, Modules, NextLink, useCopy } from "./elements";
import Checklist from "./checklist";
import s from "./experience.module.css";
import { useRef } from "react";
import { FileCheck, FileText, Plane, Ship, Ticket } from "lucide-react";

export default function Jobs() {
  const c = useCopy("freight-jobs");
  const [step, select] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const Paper = [Ticket, FileText, FileCheck][step];
  return <main className={s.page}>
    <Breadcrumb slug="freight-jobs"/>
    <section className={s.ocean}>
      <small>{c.title}</small>
      <h1>{c.headline}</h1>
      <div className={s.map} dir="ltr">
        <svg viewBox="0 0 900 370" aria-hidden>
          <path d="M185 110 Q410 -50 680 157 M450 85 Q630 50 710 209 Q790 200 828 291" fill="none" stroke="#75dafa" strokeDasharray="5 5"/>
          {[[185,110],[450,85],[680,157],[710,209],[828,291]].map(([x,y],i)=>
            <circle key={x} cx={x} cy={y} r="5" fill={i===2 && step===0 || i===3 && step===2 ? "#fff":"#51ffc9"}/>)}
          <g className={s.jet}><Plane x="-14" y="-14" size={28}/></g>
          <path d="M680 157 Q674 194 710 209" fill="none" stroke="#57ffd4" strokeWidth="3"/>
          <g className={s.ship} style={{offsetDistance:step*50+"%"}}>
            <circle r="20" fill="#07396a"/>
            <Ship x="-14" y="-14" size={28}/>
          </g>
        </svg>
        <aside key={step}><Paper/><span>{c.sample} · {c.record}</span><b>{c.values[step]}</b></aside>
      </div>
      <LiveDemoButton/>
    </section>
    <section className={s.wrap}>
      <h2>{c.workflow}</h2>
      <div className={s.stops}>
        {c.steps.map((label,i)=><button key={label} aria-pressed={step===i} onClick={()=>{
          rail.current?.children[i].scrollIntoView({block:"nearest",inline:"center"});
        }}>{label}</button>)}
      </div>
      <div ref={rail} className={s.rail} tabIndex={0} onScroll={event=>{
        const box = event.currentTarget;
        select(Math.min(2, Math.round(Math.abs(box.scrollLeft)/box.clientWidth)));
      }}>
        {c.steps.map((label,i)=><article key={label}>
          <div><h3>{label}</h3><p>{c.descriptions[i]}</p></div>
          <strong>{c.values[i]}</strong>
        </article>)}
      </div>
      <Checklist items={c.steps}/>
      <div className={s.destination}><h2>{c.handoff}</h2><p>{c.detail}</p><NextLink to="freight-reports"/></div>
    </section>
    <Modules current="freight-jobs"/>
  </main>;
}
