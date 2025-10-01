import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="copyright">
            © {currentYear} Swinburne University. All rights reserved.
          </div>
          <nav>
            <ul className="footer-links">
              <li>
                <a
                  href="https://www.swinburne.edu.au/privacy/"
                  className="footer-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@swin.edu.au"
                  className="footer-link"
                >
                  Support
                </a>
              </li>
              <li>
                <a
                  href="https://www.swinburne.edu.au/"
                  className="footer-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Swinburne University
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;