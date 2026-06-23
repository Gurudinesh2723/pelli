import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="nav-logo">Viv<span>aha</span></Link>
            <p style={{ marginTop: '12px' }}>Your one-stop destination for all wedding needs. From clothing to venues, jewellery to catering — plan your dream wedding with Vivaha.</p>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><Link to="/men">Groom Collection</Link></li>
              <li><Link to="/women">Bridal Collection</Link></li>
              <li><Link to="/jewellery">Jewellery & Gold</Link></li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><Link to="/venues">Venue Booking</Link></li>
              <li><Link to="/makeup">Makeup Artists</Link></li>
              <li><Link to="/checklist">Wedding Planner</Link></li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Vivaha. All rights reserved. Made with ❤️ for your special day.</p>
        </div>
      </div>
    </footer>
  );
}
