"use client";

import { useEffect, useRef, useState } from "react";
import { StayPicker } from "./stay/stay-picker";
import { stays } from "@/content/stays";
import { hotel } from "@/content/site";
import { SiteIcon } from "@/components/site-icon";
import styles from "./homepage.module.css";

function today() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(new Date());
}

function nextDay(date: string) {
  const day = new Date(date);
  day.setUTCDate(day.getUTCDate() + 1);
  return day.toISOString().slice(0, 10);
}

const stayNames = stays.map(stay => stay.title);

type ArrivalProps = {
  stay?: string;
  onSelectStay?: (stay: string) => void;
};

export function Arrival({ stay, onSelectStay }: ArrivalProps = {}) {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [selection, setSelection] = useState(stayNames[0]);
  const selectedStay = stay ?? selection;

  const planner = useRef<HTMLElement>(null);
  const home = stay === undefined;

  useEffect(() => {
    const section = planner.current;
    if (!home || !section || !window.IntersectionObserver) return;
    // Reveal once so scrolling back to edit the form never hides its controls.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!section.matches(":focus-within")) section.setAttribute("data-entering", "");
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, [home]);

  return (
    <section
      ref={planner}
      data-stay-planner=""
      data-home-planner={home ? "" : undefined}
      className={`dark-panel ${styles.arrival}`}
      aria-labelledby="arrival-title"
      onFocusCapture={event => event.currentTarget.removeAttribute("data-entering")}
    >
      <form
        className={`site-container ${styles.planner}`}
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const data = new FormData(form);
          if (start < today() || end <= start) {
            form.querySelector<HTMLButtonElement>(start < today() ? "[data-checkin]" : "[data-checkout]")?.click();
            return;
          }
          const message = [
            `Hello ${hotel.name}, could you please confirm availability and rates?`,
            `Accommodation: ${selectedStay}`,
            `Check-in: ${start}`,
            `Check-out: ${end}`,
            `Adults: ${data.get("guests")}`,
            `Children: ${data.get("children")}`,
          ].join("\n");
          window.open(`${hotel.whatsappUrl}?text=${encodeURIComponent(message)}`, "_self");
        }}
      >
        <h2 id="arrival-title" className="section-title">Plan your <em>arrival.</em></h2>
        <StayPicker choices={stayNames} stay={selectedStay} onSelectStay={onSelectStay ?? setSelection}
          start={start} end={end} today={today} nextDay={nextDay}
          setStart={value => { setStart(value); if (end <= value) setEnd(""); }}
          setEnd={setEnd} />
        <label>Adults
          <input type="number" name="guests" min="1" required defaultValue="2" />
        </label>
        <label>Children
          <input type="number" name="children" min="0" required defaultValue="0" />
        </label>
        <button type="submit" className="button-primary">Enquire on WhatsApp <SiteIcon name="arrow" /></button>
      </form>
    </section>
  );
}
