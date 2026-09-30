import { useState } from "react";
import { Check, ArrowLeft } from "lucide-react";
import { services } from "../data/content";
export default function Booking() {
  const [done, setDone] = useState(false);
  if (done)
    return (
      <section className="success-page">
        <div className="success-check">
          <Check />
        </div>
        <div className="eyebrow">REQUEST RECEIVED</div>
        <h1>
          You're on the
          <br />
          <i>LUXE list.</i>
        </h1>
        <p>
          Our concierge will contact you shortly to confirm your appointment.
        </p>
        <a href="/" className="text-link">
          Back to home →
        </a>
      </section>
    );
  return (
    <section className="booking-page">
      <div className="booking-copy">
        <div className="eyebrow">APPOINTMENT</div>
        <h1>
          Reserve
          <br />
          <i>your chair.</i>
        </h1>
        <p>
          Tell us what you're looking for and we'll take care of the rest. This
          is a demo booking flow for the LUXE portfolio project.
        </p>
        <div className="booking-note">
          <b>Concierge hours</b>
          <span>10:00 — 20:00 · Monday to Saturday</span>
        </div>
      </div>
      <form
        className="booking-form"
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
        }}
      >
        <label>
          YOUR NAME
          <input required placeholder="Full name" />
        </label>
        <label>
          PHONE NUMBER
          <input required placeholder="+91" />
        </label>
        <label>
          SERVICE
          <select required>
            <option value="">Choose a service</option>
            {services.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
          </select>
        </label>
        <label>
          ARTIST
          <select>
            <option>Any available artist</option>
            <option>Rhea Mehta</option>
            <option>Arjun Kapoor</option>
            <option>Kiara Shah</option>
          </select>
        </label>
        <div className="two">
          <label>
            DATE
            <input required type="date" />
          </label>
          <label>
            TIME
            <input required type="time" />
          </label>
        </div>
        <label>
          ANYTHING WE SHOULD KNOW?
          <textarea placeholder="Your preferences, occasion or notes..." />
        </label>
        <button className="btn">Request appointment →</button>
        <small>
          By submitting, you are requesting an appointment. Our team will
          confirm availability by phone.
        </small>
      </form>
    </section>
  );
}
