import { Barcode, Check, Coins, MapPin, Settings, Wheat } from "lucide-react";
import type { MillSlug } from "./registry";
import s from "./mill.module.css";

const navy = "#003180", sky = "#1088ef", leaf = "#118669", gold = "#f3b54a";

function Sack({x,y,color=leaf}:{x:number;y:number;color?:string}) {
  return <g transform={`translate(${x} ${y})`}>
    <path d="M-22 -91H22L17 -75Q43 -55 36 -4Q0 6 -36 -4Q-43 -55 -17 -75Z" fill="#fff6da" stroke="#cfaa68" strokeWidth="2"/>
    <path d="M-18 -76H18M-34 -15H34" stroke={color} strokeWidth="6"/>
    <Wheat x={-20} y={-63} width={40} height={40} stroke={color}/>
  </g>
}

function Mill({x}:{x:number}) {
  return <g transform={`translate(${x} 0)`}>
    <path d="M-44 306V176H44V306" fill="none" stroke={navy} strokeWidth="9"/>
    <path d="M-57 201L0 270L57 201Z" fill={sky}/>
    <rect x="-57" y="99" width="114" height="108" fill="url(#steel)"/>
    <path d="M-62 100L0 56L62 100Z" fill={navy}/>
    {[119,140,161,182,203].map(y=><path key={y} d={`M-57 ${y}h114`} stroke="#427ab1" opacity=".48" strokeWidth="2"/>)}
    <circle cy="151" r="29" fill={leaf}/><Wheat x="-17" y="134" width="34" height="34" stroke="white"/>
  </g>
}

function Truck(){
  return <g transform="translate(45 183)">
    <path d="M13 31Q40 -5 90 18Q135 -8 170 31" fill={gold}/>
    <path d="M0 29H178V101H22Z" fill={leaf}/>
    {[34,62,90,118,146].map(x=><path key={x} d={`M${x} 40v48`} stroke="white" opacity=".45" strokeWidth="5"/>)}
    <path d="M182 103V14H239L273 62V103Z" fill={sky}/>
    <path d="M196 26H231L251 57H196Z" fill="#e2f5ff"/>
    <path d="M16 103H277" stroke={navy} strokeWidth="12"/>
    {[54,106,230].map(x=><g key={x}><circle cx={x} cy="111" r="22" fill="#122745"/><circle cx={x} cy="111" r="10" fill="#c6ddee"/></g>)}
  </g>
}

function Illustration({slug}:{slug:MillSlug}){
  switch(slug){
    case "intake":return <><Mill x={340}/><Mill x={475}/><Truck/></>;
    case "lots-trace":return <>
      <path className={s.flow} d="M90 193H295V95H471M295 193V277H471" fill="none" stroke={sky} strokeWidth="4" strokeDasharray="9 7"/>
      <Sack x={100} y={232}/>
      <rect x="209" y="137" width="173" height="112" rx="17" fill="white" stroke="#b2cfe8"/>
      <Barcode x={237} y={140} width={116} height={106} stroke={navy} strokeWidth={1.2}/>
      <Sack x={471} y={140} color={sky}/><Sack x={471} y={321} color={gold}/>
    </>;
    case "ingredients-prices":return <>
      <path d="M292 95V293M220 297H364M110 136L474 74" fill="none" stroke={navy} strokeWidth="14" strokeLinecap="round"/>
      <path d="M47 269L110 136L175 269ZM404 207L474 74L547 207Z" fill="none" stroke={sky} strokeWidth="3"/>
      <Sack x={111} y={267}/><Coins x="431" y="120" width="86" height="86" stroke="#cb8520"/>
      <path d="M32 265H190Q110 352 32 265M389 203H560Q474 291 389 203" fill={leaf}/>
      <circle cx="292" cy="105" r="19" fill={gold}/>
    </>;
    case "feeds-formulas":return <>
      {[sky,leaf,gold].map((c,i)=><circle key={c} cx="290" cy="181" r="114" fill="none" stroke={c} strokeWidth="37" pathLength="300" strokeDasharray="94 206" strokeDashoffset={-100*i}/>)}
      <Sack x={290} y={228}/><Wheat x="65" y="73" width="66" height="66" stroke={leaf}/><Check x="453" y="220" width="66" height="66" stroke={sky}/>
    </>;
    case "batches":return <>
      <path d="M120 310V157H405V310" fill="none" stroke={navy} strokeWidth="14"/>
      <path d="M153 42H370L315 137H208Z" fill="url(#steel)" stroke={sky} strokeWidth="3"/>
      <rect x="82" y="124" width="356" height="132" rx="52" fill={navy}/>
      <path d="M105 190H414" stroke="white" strokeWidth="7"/>
      {[147,222,297,372].map(x=><path key={x} d={`M${x-23} 149q64 42 0 82`} stroke={gold} strokeWidth="14" fill="none"/>)}
      <Sack x={481} y={310}/>
    </>;
    case "dealers":return <>
      <rect x="260" y="131" width="250" height="175" fill="#d7efff"/>
      <path d="M280 303V181H358V303M377 186H487V253H377Z" fill={navy}/>
      {[0,1,2,3,4,5].map(i=><path key={i} transform={`translate(${235+i*50} 0)`} d="M0 130L12 69H62L50 130Q25 166 0 130" fill={i%2?leaf:sky}/>)}
      <MapPin x="127" y="47" width="82" height="82" stroke={sky}/><Truck/>
    </>;
    case "feed-setup":return <>
      <Mill x={207}/><Mill x={345}/>
      <circle cx="404" cy="218" r="91" fill={leaf} stroke="white" strokeWidth="6"/>
      <Settings x="344" y="158" width="120" height="120" stroke="white" strokeWidth={1.4}/>
    </>;
  }
}

export default function Scene({slug}:{slug:MillSlug}){
  return <svg viewBox="0 0 600 370" aria-hidden="true" className={s.art}>
    <defs><linearGradient id="steel"><stop stopColor="#78b6df"/><stop offset=".38" stopColor="#e7f7ff"/><stop offset="1" stopColor="#7daed0"/></linearGradient></defs>
    <circle cx="305" cy="178" r="155" fill={leaf} opacity=".07"/>
    <ellipse cx="300" cy="313" rx="264" ry="15" fill={navy} opacity=".1"/>
    <Illustration slug={slug}/>
  </svg>
}
