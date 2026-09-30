import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
export default function ServiceCard({ s, i }) {
  return (
    <Link key={s.slug} className="service-card" to={"/services/" + s.slug}>
      <Reveal>
        <small>{s.eyebrow}</small>
        <div className="service-number">{String(i + 1).padStart(2, "0")}</div>
        <h3>{s.name}</h3>
        <p>{s.desc}</p>
        <strong>{s.price}</strong>
        <span className="circle-arrow">
          <ArrowUpRight size={17} />
        </span>
      </Reveal>
    </Link>
  );
}
