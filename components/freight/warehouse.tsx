"use client";

import { useState } from "react";
import LiveDemoButton from "@/components/live-demo-button";
import { Breadcrumb, Modules, NextLink, useCopy } from "./elements";
import Checklist from "./checklist";
import s from "./experience.module.css";
import { ScanBarcode } from "lucide-react";

function Rack({x,y}:{x:number;y:number}) {
  return <g transform={`translate(${x} ${y})`}>
    {[0,1,2].map(level=><g key={level} transform={`translate(0 ${-level*35})`}>
      <path d="M0 0l40 -20 144 72 -40 20z" fill="#b6cbd6"/>
      {Array.from({length:5},(_,i)=><use key={i} href="#carton" x={10+i*28} y={i*14}/>)}
      <path d="M0 0l144 72v6L0 6z" fill="#ff852e"/>
      <path d="M144 72l40 -20v6l-40 20z" fill="#a94c10"/>
    </g>)}
    <path d="M0 6v-110M72 42V-68M144 78V-32M184 58V-52" stroke="#183957" strokeWidth="5"/>
  </g>;
}

export default function Warehouse() {
  const c = useCopy("warehouse");
  const [zone, move] = useState(0);
  const [scanned, scan] = useState(false);
  return <main className={s.page}>
    <Breadcrumb slug="warehouse"/>
    <section className={s.depot}>
      <header><small>{c.title}</small><h1>{c.headline}</h1><LiveDemoButton/></header>
      <div className={s.floor}>
        <svg viewBox="0 0 720 475" aria-hidden>
          <defs><g id="carton">
            <path fill="#ffd694" d="M0 -24l25 -13 25 13 -25 13Z"/>
            <path fill="#ef9c4a" d="M0 -24l25 13v24L0 0Z"/>
            <path fill="#b6632e" d="M25 -11l25 -13V0L25 13Z"/>
            <path stroke="#fff4c6" strokeWidth="5" d="M12 -30l25 13v10"/>
          </g></defs>
          <path fill="#b2cadc" d="M10 254l350 -175 350 175v12L360 441 10 266Z"/>
          <path fill="#e1edf5" d="M10 254l350 -175 350 175 -350 175Z"/>
          <path d="M56 250L360 98l302 152 -302 151Z M180 197l340 170" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="12 6"/>
          <Rack x={298} y={117}/><Rack x={470} y={203}/><Rack x={203} y={166}/><Rack x={375} y={252}/>
          {[0,1,2,3].map(i=><use key={i} href="#carton" x={71+i*43} y={264+i*22}/>)}
          <g className={s.lift} style={{transform:`translate(${144+zone*141}px, ${199+zone*70}px)`}}>
            <path d="M0 0v-45l27 -12 26 13v46" stroke="#133251" strokeWidth="6" fill="none"/>
            <path d="M-10 -24l45 20v27L-10 0Z" fill="#ff9b00"/>
            <path d="M35 -4l26 -13V9L35 23Z" fill="#bc6800"/>
            <circle r="10" cy="-1" fill="#172e48"/><circle cx="31" cy="14" r="10" fill="#172e48"/>
            <path d="M47 -46v64l41 21" fill="none" stroke="#163657" strokeWidth="5"/>
            <use href="#carton" x="51" y="14" key={zone}/>
          </g>
        </svg>
        {c.steps.map((step,i)=><button key={step} aria-pressed={zone===i} onClick={()=>{move(i);scan(false)}}>{step}</button>)}
      </div>
      <aside>
        <small>{c.sample} · {c.record}</small>
        <h2 aria-live="polite">{c.values[zone]}</h2>
        <p>{c.descriptions[zone]}</p>
        <button aria-pressed={scanned} onClick={()=>scan(!scanned)}><ScanBarcode/>{scanned?"✓ "+c.values[zone]:c.t("scan")}</button>
      </aside>
    </section>
    <section className={s.inventory}>
      <h2>{c.workflow}</h2>
      {c.steps.map((label,i)=><button key={label} aria-pressed={zone===i} onClick={()=>{move(i);scan(false);document.querySelector("main h1")?.scrollIntoView({block:"center"})}}>
        <strong>{label}</strong><span>{c.values[i]}</span>↗</button>)}
      <Checklist items={c.steps}/>
      <h3>{c.handoff}</h3><p>{c.detail}</p><NextLink to="trucking"/>
    </section>
    <Modules current="warehouse"/>
  </main>;
}
