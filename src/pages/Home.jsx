import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  Play,
  Star,
  //   Instagram,
  Quote,
} from "lucide-react";
import { services, artists, testimonials } from "../data/content";
import Button from "../components/Button";
import ServiceCard from "../components/ServiceCard";
import Reveal from "../components/Reveal";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-copy">
          <Reveal>
            <div className="eyebrow">PREMIUM BEAUTY STUDIO · AHMEDABAD</div>
            <h1>
              Beauty,
              <br />
              <i>reimagined.</i>
            </h1>
            <p>
              An elevated salon experience where modern artistry meets timeless
              luxury. Hair, skin and beauty — crafted around you.
            </p>
            <div className="actions">
              <Button />
              <Link className="text-link" to="/services">
                Explore services <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="hero-art">
          <div className="orb-ring ring1" />
          <div className="orb-ring ring2" />
          <div className="orb">LUXE</div>
          <div className="floating-tag tag1">
            SINCE
            <br />
            <b>2016</b>
          </div>
          <div className="floating-tag tag2">
            AHMEDABAD
            <br />
            <b>CG ROAD</b>
          </div>
        </div>
        <div className="scrollhint">
          <ArrowDown size={14} /> SCROLL TO EXPLORE
        </div>
      </section>
      <section className="marquee">
        <div>
          HAIR <span>✦</span> SKIN <span>✦</span> NAILS <span>✦</span> BEAUTY{" "}
          <span>✦</span> BRIDAL <span>✦</span> WELLNESS <span>✦</span> HAIR{" "}
          <span>✦</span> SKIN <span>✦</span>
        </div>
      </section>
      <section className="section intro">
        <Reveal>
          <div className="eyebrow">WELCOME TO LUXE</div>
          <h2>
            A salon should feel
            <br />
            as good as you <i>look.</i>
          </h2>
        </Reveal>
        <Reveal>
          <div className="intro-copy">
            <p>
              LUXE is an independent beauty studio built around a simple idea:
              exceptional results deserve an exceptional experience.
            </p>
            <p>
              Our artists combine years of technical expertise with a modern,
              individual approach. No rushed appointments. No one-size-fits-all
              formulas.
            </p>
            <Button to="/about" outline>
              Discover our story
            </Button>
          </div>
        </Reveal>
      </section>
      <section className="section services-section">
        <div className="section-head">
          <div>
            <div className="eyebrow">THE LUXE EDIT</div>
            <h2>
              Signature
              <br />
              <i>services.</i>
            </h2>
          </div>
          <p>
            From precision cuts to complete transformations, every appointment
            is designed around detail, craft and you.
          </p>
        </div>
        <div className="service-grid">
          {services.slice(0, 4).map((s, i) => (
            <ServiceCard s={s} i={i} />
          ))}
        </div>
        <Link className="viewall" to="/services">
          View complete service menu <ArrowUpRight size={16} />
        </Link>
      </section>
      <section className="feature">
        <div className="feature-visual">
          <div className="feature-orb">L</div>
          <div className="feature-stamp">
            THE
            <br />
            LUXE
            <br />
            EXPERIENCE
          </div>
        </div>
        <div className="feature-copy">
          <div className="eyebrow">THE STUDIO</div>
          <h2>
            Quiet luxury.
            <br />
            <i>Expert hands.</i>
          </h2>
          <p>
            Warm light, considered details, exceptional products and artists who
            listen. Every element of the LUXE experience has been designed to
            help you slow down.
          </p>
          <div className="stats-mini">
            <div>
              <b>10+</b>
              <span>Years craft</span>
            </div>
            <div>
              <b>25k</b>
              <span>Guests</span>
            </div>
            <div>
              <b>4.9</b>
              <span>Rating</span>
            </div>
          </div>
          <Button to="/about">Explore the studio</Button>
        </div>
      </section>
      <section className="section artists-section">
        <div className="section-head">
          <div>
            <div className="eyebrow">THE PEOPLE</div>
            <h2>
              Meet the
              <br />
              <i>artists.</i>
            </h2>
          </div>
          <p>
            Independent artists. Obsessive about their craft. Selected for their
            ability to make every guest feel extraordinary.
          </p>
        </div>
        <div className="artist-grid">
          {artists.slice(0, 3).map((a, i) => (
            <Link key={a.name} to="/artists" className={"artist-card ac" + i}>
              <Reveal key={a.name}>
                <div className="portrait" />
                <div className="artist-meta">
                  <small>{a.specialty}</small>
                  <h3>{a.name}</h3>
                  <span>{a.role}</span>
                </div>
              </Reveal>
            </Link>
          ))}
        </div>
      </section>
      <section className="numbers">
        <div>
          <b>01</b>
          <span>
            CONSULTATION
            <br />
            FIRST
          </span>
        </div>
        <div>
          <b>02</b>
          <span>
            INDIVIDUAL
            <br />
            FORMULAS
          </span>
        </div>
        <div>
          <b>03</b>
          <span>
            MASTER
            <br />
            ARTISTS
          </span>
        </div>
        <div>
          <b>04</b>
          <span>
            NO RUSH
            <br />
            APPOINTMENTS
          </span>
        </div>
      </section>
      <section className="section gallery-preview">
        <div className="section-head">
          <div>
            <div className="eyebrow">THE LOOKBOOK</div>
            <h2>
              Recent
              <br />
              <i>work.</i>
            </h2>
          </div>
          <Link className="viewall" to="/gallery">
            View gallery <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="look-grid">
          <div className="look l1">
            <span>HAIR / 01</span>
          </div>
          <div className="look l2">
            <span>COLOUR / 02</span>
          </div>
          <div className="look l3">
            <span>BRIDAL / 03</span>
          </div>
          <div className="look l4">
            <span>BEAUTY / 04</span>
          </div>
          <div className="look l5">
            <span>NAILS / 05</span>
          </div>
        </div>
      </section>
      <section className="testimonial-section">
        <div className="eyebrow">THE LUXE JOURNAL</div>
        <Quote size={32} />
        <h2>{testimonials[0][0]}</h2>
        <p>— {testimonials[0][1]}</p>
        <div className="dots">● ○ ○</div>
      </section>
      <section className="section journal-strip">
        <div className="section-head">
          <div>
            <div className="eyebrow">FROM THE JOURNAL</div>
            <h2>
              Notes on
              <br />
              <i>beauty.</i>
            </h2>
          </div>
          <Link className="viewall" to="/journal">
            Read all notes <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="journal-grid">
          {[
            "The complete guide to finding your signature hair colour",
            "What your skin really needs before a big event",
            "Why consultation changes everything",
          ].map((x, i) => (
            <Link to="/journal" className="journal-card" key={x}>
              <small>0{i + 1} / LUXE JOURNAL</small>
              <h3>{x}</h3>
              <span>Read story →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
