import { artists } from "../data/content";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../components/Reveal";
export default function Artists() {
  return (
    <>
      <section className="page-hero compact">
        <div className="eyebrow">THE TEAM</div>
        <h1>
          Meet the
          <br />
          <i>artists.</i>
        </h1>
        <p>Talent, technique and a very good eye.</p>
      </section>
      <section className="section artists-directory">
        <div className="artist-directory-grid">
          {artists.map((a, i) => (
            <Link to="/booking" className={"artist-large al" + i}>
              <Reveal key={a.name}>
                <div className="portrait" />
                <div className="artist-large-info">
                  <small>{a.specialty}</small>
                  <h2>{a.name}</h2>
                  <p>
                    {a.role} · {a.exp}
                  </p>
                  <span>
                    Book with {a.name.split(" ")[0]} <ArrowUpRight size={15} />
                  </span>
                </div>
              </Reveal>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
