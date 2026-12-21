import { useRef, useState } from "react";
import styles from "./picker.module.css";

type Props = {
  choices: string[];
  stay?: string;
  onSelectStay?: (value: string) => void;
  start: string;
  end: string;
  today: () => string;
  nextDay: (value: string) => string;
  setStart: (value: string) => void;
  setEnd: (value: string) => void;
};

const format = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Date(iso).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });
const iso = (date: Date) => date.toISOString().slice(0, 10);

export function StayPicker({ choices, stay, onSelectStay, start, end, today, nextDay, setStart, setEnd }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [field, setField] = useState(0);
  const [month, setMonth] = useState("2000-01-01");
  const [min, setMin] = useState("");
  const names = ["Accommodation", "Check-in", "Check-out"];
  const selected = [stay, start, end];
  const first = new Date(month);
  const year = first.getUTCFullYear();
  const m = first.getUTCMonth();
  const days = new Date(Date.UTC(year, m + 1, 0)).getUTCDate();

  function open(i: number) {
    const earliest = i === 2 ? nextDay(start > today() ? start : today()) : today();
    const value = selected[i];
    setMin(earliest);
    setMonth((i && value && value >= earliest ? value : earliest).slice(0, 7) + "-01");
    setField(i);
    dialog.current?.showModal();
  }

  function choose(value: string) {
    if (!field) onSelectStay?.(value);
    else if (field === 1) setStart(value);
    else setEnd(value);
    dialog.current?.close();
  }

  return <>
    {names.map((name,i) => (
      <div key={name} className={styles.field} data-choice={i === 0 ? "" : undefined}>
        <span id={`field-${i}`}>{name}</span>
        <button type="button" aria-haspopup="dialog" aria-labelledby={`field-${i} value-${i}`}
          data-checkin={i===1 ? "" : undefined} data-checkout={i===2 ? "" : undefined}
          onClick={()=>open(i)}>
          <span id={`value-${i}`}>{i === 0 ? stay : selected[i] ? format(selected[i]!, {day:"numeric",month:"short",year:"numeric"}) : "Select date"}</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
            {i ? <path d="M4 5H20V21H4Z M4 10H20 M8 2V8 M16 2V8"/> : <path d="M5 9L12 16L19 9"/>}
          </svg>
        </button>
      </div>
    ))}
    <dialog className={styles.popup} ref={dialog} aria-label={names[field]}
      onClick={event=>{if(event.target === event.currentTarget) dialog.current?.close()}}>
      <div>
        <header>{names[field]}<button type="button" aria-label="Close" onClick={()=>dialog.current?.close()}>×</button></header>
        {!field ? choices.map(item=>(
          <button type="button" className={styles.option} key={item} aria-pressed={item===stay} onClick={()=>choose(item)}>
            {item} {item===stay && <span aria-hidden="true">✓</span>}
          </button>
        )) : <>
          <div className={styles.month}>
            <button type="button" aria-label="Previous month" disabled={month.slice(0,7)<=min.slice(0,7)} onClick={()=>setMonth(iso(new Date(Date.UTC(year,m-1,1))))}>‹</button>
            <strong aria-live="polite">{format(month,{month:"long",year:"numeric"})}</strong>
            <button type="button" aria-label="Next month" onClick={()=>setMonth(iso(new Date(Date.UTC(year,m+1,1))))}>›</button>
          </div>
          <div className={styles.days}>
            {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d=><span key={d}>{d}</span>)}
            {Array.from({length:days},(_,j)=>{
              const value=iso(new Date(Date.UTC(year,m,j+1)));
              return <button type="button" key={value} disabled={value<min}
                aria-label={format(value,{dateStyle:"full"})} aria-pressed={selected[field]===value}
                style={j===0 ? {gridColumnStart:first.getUTCDay()+1} : undefined}
                onClick={()=>choose(value)}>{j+1}</button>
            })}
          </div>
        </>}
      </div>
    </dialog>
  </>;
}
