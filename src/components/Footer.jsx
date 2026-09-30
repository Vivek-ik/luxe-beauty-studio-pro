import { Link } from "react-router-dom";
import {  MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
export default function Footer() {
  return (
    <>
      <section className="footer-cta">
        <div className="eyebrow">YOUR NEXT LOOK</div>
        <h2>
          Ready for your
          <br />
          <i>LUXE moment?</i>
        </h2>
        <Link className="btn" to="/booking">
          Reserve your chair <ArrowUpRight size={16} />
        </Link>
      </section>
      <footer>
        <div className="footer-main">
          <div>
            <div className="logo">
              LU<span>X</span>E
            </div>
            <p>Beauty, reimagined.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/artists">Artists</Link>
            <Link to="/gallery">Gallery</Link>
          </div>
          <div>
            <h4>Visit</h4>
            <p>
              <MapPin size={14} /> 12 C.G. Road, Ahmedabad
            </p>
            <p>
              <Phone size={14} /> +91 98765 43210
            </p>
            <p>
              <Mail size={14} /> hello@luxe-beauty.in
            </p>
          </div>
          <div>
            <h4>Studio hours</h4>
            <p>Mon–Sat · 10:00 — 20:00</p>
            <p>Sunday · 11:00 — 18:00</p>
            <div className="social">
              {/* <Instagram size={17} /> */}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 LUXE BEAUTY STUDIO</span>
          <span>Designed & Developed by VTECHNO</span>
        </div>
      </footer>
    </>
  );
}
