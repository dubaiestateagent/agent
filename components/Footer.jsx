const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="row">
                    <div className="col-lg-4 mb-4">
                        <div className="footer-logo">LuxEstate</div>
                        <p className="footer-description">Your trusted partner in finding the perfect property. With over 15
                            years of experience in luxury real estate, we help you find your dream home.</p>
                        <div className="social-icons">
                            <a href="#" className="social-icon">
                                <i className="fab fa-facebook-f" />
                            </a>
                            <a href="#" className="social-icon">
                                <i className="fab fa-twitter" />
                            </a>
                            <a href="#" className="social-icon">
                                <i className="fab fa-instagram" />
                            </a>
                            <a href="#" className="social-icon">
                                <i className="fab fa-linkedin-in" />
                            </a>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-6 mb-4">
                        <h3 className="footer-title">Quick Links</h3>
                        <ul className="footer-links">
                            <li><a href="index.html">Home</a></li>
                            <li><a href="properties.html">Properties</a></li>
                            <li><a href="about.html">About Us</a></li>
                            <li><a href="contact.html">Contact</a></li>
                        </ul>
                    </div>
                    <div className="col-lg-2 col-md-6 mb-4">
                        <h3 className="footer-title">Services</h3>
                        <ul className="footer-links">
                            <li><a href="#">Buy Property</a></li>
                            <li><a href="#">Sell Property</a></li>
                            <li><a href="#">Rent Property</a></li>
                            <li><a href="#">Property Management</a></li>
                        </ul>
                    </div>
                    <div className="col-lg-4 mb-4">
                        <h3 className="footer-title">Contact Info</h3>
                        <ul className="footer-links">
                            <li><i className="fas fa-map-marker-alt me-2" /> 123 Main Street, New York, NY 10001</li>
                            <li><i className="fas fa-phone me-2" /> (123) 456-7890</li>
                            <li><i className="fas fa-envelope me-2" /> info@luxestate.com</li>
                        </ul>
                    </div>
                </div>
                <div className="copyright">
                    <p>© 2023 LuxEstate. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer