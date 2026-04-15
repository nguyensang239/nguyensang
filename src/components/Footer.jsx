const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1 */}
        <div className="footer-col">
          <h3>Exclusive</h3>
          <p className="footer-sub">Subscribe</p>
          <p className="footer-desc">Get 10% off your first order</p>
          <div className="footer-input">
            <input type="email" placeholder="Enter your email" />
            <span>➤</span>
          </div>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h4>Support</h4>
          <p>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
          <p>exclusive@gmail.com</p>
          <p>+88015-88888-9999</p>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h4>Account</h4>
          <p>My Account</p>
          <p>Login / Register</p>
          <p>Cart</p>
          <p>Wishlist</p>
          <p>Shop</p>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <h4>Quick Link</h4>
          <p>Privacy Policy</p>
          <p>Terms Of Use</p>
          <p>FAQ</p>
          <p>Contact</p>
        </div>

        {/* Column 5 */}
        <div className="footer-col">
          <h4>Download App</h4>
          <p className="footer-desc">Save $3 with App New User Only</p>

          <div className="footer-app">
            <img src="/img/qr.jpg" alt="QR" />
            <div>
              <img src="/img/google-play.png" alt="Google Play" />
              <img src="/img/app-store.png" alt="App Store" />
            </div>
          </div>

          
        </div>
      </div>
    </footer>
  );
};

export default Footer;