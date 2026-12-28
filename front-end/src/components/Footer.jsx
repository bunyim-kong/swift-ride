import Link from "next/link";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Footer Top */}
        <div className="footer-top">

          {/* Brand */}
          <div className="footer-brand">

            <div className="footer-logo">

              <span className="logo-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="5" y="3" width="14" height="15" rx="3" />
                  <path d="M5 11h14" />
                  <path d="M8 18v2M16 18v2" />
                  <path d="M8 7h8" />
                  <circle cx="8.5" cy="14.5" r="1" />
                  <circle cx="15.5" cy="14.5" r="1" />
                </svg>
              </span>

              <h2>SwiftRide</h2>

            </div>

            <p>Intercity shuttle travel across Cambodia.</p>

          </div>

          {/* Navigation */}
          <nav className="footer-nav" aria-label="Footer navigation">

            <Link href="/">Find a trip</Link>

            <Link href="/bookings">My bookings</Link>

            <Link href="/staff">Staff portal</Link>

          </nav>

        </div>

        {/* Divider */}
        <div className="footer-divider"></div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© SwiftRide</p>
          <p>Phnom Penh, Cambodia</p>
        </div>

      </div>

    </footer>
  );
}