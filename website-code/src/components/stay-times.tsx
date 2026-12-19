import { stayTimes } from "@/content/site";

export function StayTimes() {
  return (
    <dl className="stay-times">
      <div>
        <dt>Check-in</dt>
        <dd><time dateTime={stayTimes.checkIn.time}>{stayTimes.checkIn.label}</time></dd>
      </div>
      <div>
        <dt>Check-out</dt>
        <dd><time dateTime={stayTimes.checkOut.time}>{stayTimes.checkOut.label}</time></dd>
      </div>
    </dl>
  );
}
