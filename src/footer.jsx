function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <h3>Mehra & Associates</h3>
          <p>
            Modern chartered accountants helping founders,
            professionals and businesses stay compliant and confident.
          </p>
        </div>

        <div>
          <h4>Services</h4>
          <a href="/services/gst-filing">GST Compliance</a>
          <a href="/services/income-tax">Income Tax</a>
          <a href="/services/audit">Audit</a>
          <a href="/services/company-registration">Company Registration</a>
        </div>

        <div>
          <h4>Contact</h4>
          <p>Gurgaon, Haryana</p>
          <p>+91 98765 43210</p>
          <p>hello@mehraassociates.in</p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Mehra & Associates. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer