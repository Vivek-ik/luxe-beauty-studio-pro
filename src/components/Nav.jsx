import { NavLink, Link } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
export default function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    ["/", "Home"],
    ["/about", "About"],
    ["/services", "Services"],
    ["/artists", "Artists"],
    ["/gallery", "Gallery"],
    ["/packages", "Packages"],
    ["/journal", "Journal"],
  ];
  return (
    <header className="nav">
      <Link to="/" className="logo">
        LU<span>X</span>E
      </Link>
      <nav className={open ? "navlinks open" : "navlinks"}>
        {links.map(([u, l]) => (
          <NavLink key={u} to={u} onClick={() => setOpen(false)}>
            {l}
          </NavLink>
        ))}
        <Link className="nav-cta" to="/booking" onClick={() => setOpen(false)}>
          Book Now
        </Link>
      </nav>
      <div className="nav-icons">
        <a href="tel:+919876543210">
          <Phone size={16} />
        </a>
        <a href="#">
          {/* <Instagram size={16} /> */}
        </a>
      </div>
      <button className="menubtn" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
