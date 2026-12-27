import { Bird, Dog, HeartPulse, PawPrint, ShieldCheck } from "lucide-react";
import css from "./veterinary-visual.module.css";

function Cow() {
  return <svg viewBox="0 0 120 100" fill="none" aria-hidden="true">
    <path d="M36 34C19 18 8 25 12 37c4 9 14 10 22 6m50-9c17-16 28-9 24 3-4 9-14 10-22 6" fill="var(--vet-soft)" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    <path d="M40 27c-10-2-12-12-8-20 2 9 7 10 15 11m33 9c10-2 12-12 8-20-2 9-7 10-15 11" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M34 33c0-14 52-14 52 0l-5 38H39Z" fill="var(--vet-paper)" stroke="currentColor" strokeWidth="3" />
    <path d="M37 29c9-7 15-4 18 5 2 9-6 16-13 12l-8-5" fill="var(--vet-soft)" />
    <ellipse cx="60" cy="73" rx="27" ry="17" fill="var(--vet-soft)" stroke="currentColor" strokeWidth="3" />
    <path d="M44 48h2m28 0h2m-26 24v4m20-4v4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
  </svg>;
}

export default function VeterinaryVisual({ title, categories, caption }: { title: string; categories: string[]; caption: string }) {
  return <figure className={css.scene} aria-label={title}>
    <div className={css.halo} aria-hidden="true" />
    <div className={css.heading}><PawPrint size={21} aria-hidden="true" /><span>{title}</span></div>
    <div className={css.animals}>
      <div className={`${css.animal} ${css.livestock}`}><Cow /><span>{categories[0]}</span></div>
      <div className={css.care} aria-hidden="true"><HeartPulse size={42} strokeWidth={1.4} /><ShieldCheck size={24} className={css.shield} /></div>
      <div className={`${css.animal} ${css.companion}`}><Dog size={76} strokeWidth={1.3} aria-hidden="true" /><span>{categories[1]}</span></div>
      <div className={`${css.animal} ${css.poultry}`}><Bird size={68} strokeWidth={1.3} aria-hidden="true" /><span>{categories[2]}</span></div>
    </div>
    <figcaption className={css.caption}><ShieldCheck size={20} aria-hidden="true" /><span>{caption}</span></figcaption>
  </figure>;
}
