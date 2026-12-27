import { Anchor, Building2, ContactRound, Hash, Coins, Tags, type LucideIcon } from "lucide-react";
import type { FreightSlug } from "./registry";
import s from "./freight.module.css";

const blue = "#1088ef", navy = "#003180", mint = "#13ac86", ice = "#b6deff";
function Box({x,y,w=70,h=42,d=24,fill=blue}:{x:number;y:number;w?:number;h?:number;d?:number;fill?:string}) {
  return <g transform={`translate(${x} ${y})`} fill={fill}>
    <path d={`M0 0l${d} ${-d*.6}h${w}l${-d} ${d*.6}Z`}/>
    <path fill="white" opacity=".4" d={`M0 0l${d} ${-d*.6}h${w}l${-d} ${d*.6}Z`}/>
    <rect width={w} height={h} rx="2"/>
    <path d={`M${w} 0l${d} ${-d*.6}v${h}l${-d} ${d*.6}Z`}/>
    <path fill="#001944" opacity=".32" d={`M${w} 0l${d} ${-d*.6}v${h}l${-d} ${d*.6}Z`}/>
    {Array.from({length:Math.floor(w/10)-1},(_,i)=><path key={i} d={`M${10+i*10} 6v${h-12}`} stroke="white" opacity=".3" strokeWidth="3"/>)}
  </g>
}

function Vessel(){
  return <g className={s.sail}>
    <path d="M88 254H446L543 211L503 302H127Z" fill={navy}/>
    <path d="M119 292H507L494 312H142Z" fill={mint}/>
    <path d="M108 253V163H92V140H180V163H166V253Z" fill="#edf7ff" stroke="#79b5e3" strokeWidth="3"/>
    <path d="M135 140V84M113 107H157M125 93H145" stroke={navy} strokeWidth="5"/>
    {[0,1,2,3].map(i=><rect key={i} x={102+i*19} y="147" width="13" height="9" fill={navy}/>)}
    {[0,1,2,3].map(i=><Box key={i} x={173+i*72} y={209} fill={[blue,ice,mint,blue][i]}/>)}
    {[0,1,2].map(i=><Box key={i} x={173+i*72} y={165} fill={[navy,blue,ice][i]}/>)}
    <Box x={245} y={121} fill={mint}/>
    <path d="M55 315H541M185 330H480M73 330H144" stroke={blue} strokeWidth="4" strokeLinecap="round"/>
  </g>
}
function Road({move}:{move:boolean}){
  return <g>
    {move && <g transform="translate(30 5)"><path d="M42 130L173 41L309 130V285H42Z" fill="#eaf6ff" stroke={ice} strokeWidth="4"/><path d="M20 139L173 32L328 139" stroke={navy} strokeWidth="14" fill="none"/><path d="M90 284V159H161V284" fill={blue}/><rect x="196" y="155" width="70" height="64" fill={ice}/></g>}
    <g transform={move?"translate(215 113) scale(.64)":"translate(10 4)"}>
      <Box x={66} y={117} w={286} h={126} d={43}/>
      <path d="M358 243V146H441L490 203V268H358Z" fill={navy}/>
      <path d="M376 161H432L468 204H376Z" fill={ice}/>
      <path d="M63 254H490" stroke={navy} strokeWidth="21"/>
      <path d="M461 229H489" stroke="white" strokeWidth="9"/>
      {[110,175,432].map(x=><g key={x}><circle cx={x} cy="270" r="31" fill="#102543"/><circle cx={x} cy="270" r="15" fill={ice}/></g>)}
    </g>
    {move && <><Box x={95} y={257} fill={mint}/><Box x={175} y={270} fill={ice}/></>}
    <path d="M38 312H565" stroke={blue} strokeWidth="4"/>
  </g>
}
function Network({icons}:{icons:LucideIcon[]}){
  return <g>{icons.map((Icon,i)=><g key={i} transform={`translate(${88+i*150} ${i===1?59:145})`}>
    <Box x={0} y={94} w={104} h={20} fill={[blue,navy,mint][i]}/>
    <rect x="9" width="104" height="96" rx="19" fill="var(--card)" stroke={ice} strokeWidth="2"/>
    <Icon x={36} y={23} width={50} height={50} stroke={blue} strokeWidth={1.5}/>
  </g>)}</g>
}
function scene(slug:FreightSlug){
  switch(slug){
    case "freight-jobs": return <Vessel/>;
    case "airline-agency": return <g transform="translate(290 177) rotate(-24)" className={s.jet}>
      <path d="M-184 -12L-216 -75H-185L-126 -18H-38L-99 -147H-58L49 -18H151Q226 0 151 18H49L-58 147H-99L-38 18H-126L-185 75H-216L-184 12Z" fill="#f3faff" stroke="#609fd9" strokeWidth="3"/>
      <path d="M-206 -69L-173 0L-206 69H-185L-122 0L-185 -69Z" fill={blue}/>
      <path d="M-95 -144H-60L-46 -128H-87ZM-95 144H-60L-46 128H-87Z" fill={mint}/>
      <path d="M-114 0H136" stroke={navy} strokeWidth="6" strokeDasharray="5 8"/>
      <path d="M145 -11Q174 0 145 11" fill={navy}/>
      {[-1,1].map(i=><rect key={i} x="-37" y={i*65-10} rx="9" width="52" height="20" fill={blue}/>)}
    </g>;
    case "trucking":case "removals": return <Road move={slug==="removals"}/>;
    case "masters": return <Network icons={[ContactRound,Building2,Anchor]}/>;
    case "freight-setup":return <g>{[Hash,Coins,Tags].map((Icon,i)=>{
      const x = [305,440,240][i];
      return <g key={i} transform={`translate(0 ${90+i*92})`}>
        <rect x="64" y="-36" width="472" height="72" rx="20" fill="var(--card)" stroke={ice} strokeWidth="2"/>
        <Icon x="86" y="-17" width="34" height="34" stroke={blue}/>
        <path d="M150 0H495" stroke={ice} strokeWidth="10" strokeLinecap="round"/>
        <path d={`M150 0H${x}`} stroke={i===1?mint:blue} strokeWidth="10" strokeLinecap="round"/>
        <circle cx={x} r="17" fill="white" stroke={navy} strokeWidth="6"/>
      </g>;
    })}</g>;
    case "warehouse":return <g>{[0,1,2].map(i=><g key={i}>
      {[0,1,2,3].map(j=><Box key={j} x={96+j*104} y={68+i*82} w={78} h={49} fill={[blue,ice,mint,navy][(i+j)%4]}/>)}
      <path d={`M72 ${121+i*82}h458`} stroke={navy} strokeWidth="9"/>
      <path d={`M${80+i*212} 35v280`} stroke="#528ec9" strokeWidth="9"/>
    </g>)}</g>;
    case "freight-reports":return <g>{[60,114,88,163,196].map((h,i)=><Box key={i} x={82+i*91} y={294-h} h={h} w={53} fill={i===4?mint:blue}/>)}
      <path d="M72 210L184 130L267 159L355 76L483 38" fill="none" stroke={navy} strokeWidth="6" strokeLinejoin="round"/>
      <path d="M444 31L485 37L465 74" fill="none" stroke={navy} strokeWidth="6"/>
    </g>;
  }
}
export default function Scene({slug}:{slug:FreightSlug}){
  return <svg viewBox="0 0 600 370" aria-hidden="true" className={s.scene}>
    <ellipse cx="300" cy="304" rx="232" ry="24" fill={blue} opacity=".09"/>
    <g fill="none" stroke={blue}>
      <ellipse cx="300" cy="185" rx="268" ry="133" transform="rotate(-14 300 185)" opacity=".2"/>
      <path d="M40 252C94 7 451 21 560 134" strokeWidth="2" strokeDasharray="6 10" className={s.path}/>
      <circle cx="40" cy="252" r="7" fill="var(--card)"/><circle cx="560" cy="134" r="7" fill={mint}/>
    </g>
    {scene(slug)}
  </svg>
}
