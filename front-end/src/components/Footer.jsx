import Link from "next/link";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-icon" aria-hidden="true">▣</span>
            <h2>SwiftRide</h2>
          </div>

          <p>Intercity shuttle travel across Cambodia.</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <Link href="/">Find a trip</Link>
          <Link href="/bookings">My bookings</Link>
          <Link href="/staff">Staff portal</Link>
        </nav>

      </div>
     
      <div className="footer-divider"></div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} SwiftRide</p>
        <p>Phnom Penh, Cambodia</p>
      </div>

    </footer>
  );
}