"use client";

import { useState } from "react";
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

export function Arrival() {
  const [start, setStart] = useState("");
  const [minimum, setMinimum] = useState("");

  return (
    <section className={`dark-panel ${styles.arrival}`} aria-labelledby="arrival-title">
      <form
        className={`site-container ${styles.planner}`}
        onFocus={() => setMinimum(today())}
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const data = new FormData(form);
          if (start < today()) {
            setMinimum(today());
            form.querySelector("input")?.focus();
            return;
          }
          const message = [
            `Hello ${hotel.name}, could you please confirm availability and rates?`,
            `Check-in: ${start}`,
            `Check-out: ${data.get("departure")}`,
            `Guests: ${data.get("guests")}`,
          ].join("\n");
          window.open(`${hotel.whatsappUrl}?text=${encodeURIComponent(message)}`, "_self");
        }}
      >
        <h2 id="arrival-title" className="section-title">Plan your <em>arrival.</em></h2>
        <label>Check-in
          <input type="date" required min={minimum} value={start} onChange={e => setStart(e.target.value)} />
        </label>
        <label>Check-out
          <input type="date" name="departure" required min={start ? nextDay(start) : minimum} />
        </label>
        <label>Guests
          <input type="number" name="guests" min="1" required defaultValue="2" />
        </label>
        <button type="submit" className="button-primary">Enquire on WhatsApp <SiteIcon name="arrow" /></button>
      </form>
    </section>
  );
}
