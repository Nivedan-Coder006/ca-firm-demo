import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react'

function Contact() {
  return (
    <main className="inner-page">
      <section className="page-hero">
        <p className="eyebrow">Contact</p>
        <h1>Let's discuss your compliance and growth goals.</h1>
        <p>
          Schedule a consultation and we'll help you understand the next steps
          for tax, GST, audit and business compliance.
        </p>
      </section>

      <section className="contact-layout">
        <div className="glass-panel contact-info">
          <h2>Contact Details</h2>

          <div>
            <Phone size={18} />
            <span>+91 98765 43210</span>
          </div>

          <div>
            <Mail size={18} />
            <span>hello@mehraassociates.in</span>
          </div>

          <div>
            <MapPin size={18} />
            <span>Gurgaon, Haryana, India</span>
          </div>

          <a
            className="whatsapp-card"
            href="https://wa.me/919876543210"
            target="_blank"
          >
            <MessageCircle size={20} />
            Chat on WhatsApp
          </a>
        </div>

        <form
          className="contact-form glass-panel"
          action="https://formspree.io/f/YOUR_FORM_ID"
          method="POST"
        >
          <input name="name" placeholder="Full Name" required />
          <input name="email" type="email" placeholder="Email Address" required />
          <input name="phone" placeholder="Phone Number" required />
          <select name="service" required>
            <option value="">Select service</option>
            <option>GST Filing</option>
            <option>Income Tax</option>
            <option>Audit & Assurance</option>
            <option>Company Registration</option>
            <option>Accounting Systems</option>
          </select>
          <textarea
            name="message"
            rows="5"
            placeholder="Tell us about your requirements"
          ></textarea>

          <button type="submit" className="gold-btn">
            Request Consultation
          </button>

          <p className="form-note">
            We usually respond within 24 hours on working days.
          </p>
        </form>
      </section>

      <a
        className="floating-whatsapp"
        href="https://wa.me/919876543210"
        target="_blank"
      >
        <MessageCircle size={22} />
      </a>
    </main>
  )
}

export default Contact