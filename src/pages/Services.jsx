import { services } from "../data/content";
import ServiceCard from "../components/ServiceCard";
import Reveal from "../components/Reveal";
export default function Services() {
  return (
    <>
      <section className="page-hero compact">
        <div className="eyebrow">THE MENU</div>
        <h1>
          Services
          <br />
          <i>crafted for you.</i>
        </h1>
        <p>Choose your ritual. We'll take care of the rest.</p>
      </section>
      <section className="section service-directory">
        <div className="directory-intro">
          <div className="eyebrow">OUR SIGNATURE MENU</div>
          <p>
            Every LUXE service begins with a consultation and ends with a moment
            where you see yourself differently.
          </p>
        </div>
        <div className="service-grid big">
          {services.map((s, i) => (
              <ServiceCard s={s} i={i} />
          ))}
        </div>
      </section>
      <section className="service-note">
        <div className="eyebrow">NOT SURE WHAT TO BOOK?</div>
        <h2>
          Tell us what you're
          <br />
          <i>looking for.</i>
        </h2>
        <p>We'll recommend the right artist and service based on your goals.</p>
      </section>
    </>
  );
}
