import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  FileText,
  Landmark,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

function Home() {
  return (
    <main>
      <section className="hero-lux">
        <div className="lux-orb orb-a"></div>
        <div className="lux-orb orb-b"></div>

        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">
              <Sparkles size={16} /> Luxury finance, tax & compliance advisory
            </p>

            <h1>Accounting built for businesses that move with ambition.</h1>

            <p className="hero-sub">
              We help founders, family businesses and professionals manage tax,
              GST, audit and compliance with clarity, discretion and precision.
            </p>

            <div className="hero-actions">
              <Link to="/contact" className="gold-btn">
                Book private consultation <ArrowRight size={18} />
              </Link>
              <Link to="/services" className="ghost-btn">
                Explore services
              </Link>
            </div>

            <div className="trust-row">
              <span><BadgeCheck size={17} /> GST & ITR</span>
              <span><BadgeCheck size={17} /> Audit Ready</span>
              <span><BadgeCheck size={17} /> Founder Support</span>
            </div>
          </div>

          <div className="finance-card glass-panel">
            <div className="card-top">
              <p>Client command center</p>
              <span>Live</span>
            </div>

            <h3>Compliance overview</h3>

            <div className="finance-list">
              <div>
                <span>GST filing</span>
                <strong>Completed</strong>
              </div>
              <div>
                <span>Income tax review</span>
                <strong>In progress</strong>
              </div>
              <div>
                <span>Audit documents</span>
                <strong>92%</strong>
              </div>
              <div>
                <span>Next deadline</span>
                <strong>18 Jun</strong>
              </div>
            </div>

            <div className="gold-strip">
              <ShieldCheck size={18} />
              Deadline alerts and compliance reminders active
            </div>
          </div>
        </div>
      </section>

      <section className="lux-stats">
        <div><h2>12+</h2><p>Years of advisory experience</p></div>
        <div><h2>500+</h2><p>Tax returns and filings handled</p></div>
        <div><h2>120+</h2><p>Businesses and professionals served</p></div>
        <div><h2>24h</h2><p>Average response window</p></div>
      </section>

      <section className="lux-section">
        <div className="section-title">
          <p className="eyebrow">Core expertise</p>
          <h2>Everything your business needs to stay compliant and confident.</h2>
        </div>

        <div className="feature-grid">
          {[
            [FileText, 'Tax & ITR', 'Planning, filing and review for individuals, partners and companies.'],
            [Landmark, 'GST Compliance', 'Monthly filing, reconciliation, notices and advisory.'],
            [Building2, 'Business Setup', 'Private Limited, LLP, GST, PAN, TAN and startup registrations.'],
          ].map(([Icon, title, text]) => (
            <article className="lux-card" key={title}>
              <Icon size={28} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="split-section">
        <div>
          <p className="eyebrow">Why it works</p>
          <h2>Premium service, minus accounting confusion.</h2>
        </div>

        <div className="split-content">
          <p>
            We do not just file documents. We build cleaner financial systems,
            send timely reminders and explain decisions in plain business language.
          </p>

          <div className="mini-grid">
            <span>Transparent pricing</span>
            <span>Deadline tracking</span>
            <span>Founder-friendly advice</span>
            <span>Clean documentation</span>
          </div>
        </div>
      </section>
<section className="lux-section">
  <div className="section-title">
    <p className="eyebrow">Client confidence</p>
    <h2>Built for people who want clarity before deadlines.</h2>
  </div>
  <section className="lux-section">
  <div className="section-title">
    <p className="eyebrow">Our process</p>
    <h2>A simple system for clean compliance.</h2>
  </div>

  <div className="process-grid">
    <div>
      <span>01</span>
      <h3>Discovery</h3>
      <p>We understand your business, filings, deadlines and current compliance gaps.</p>
    </div>

    <div>
      <span>02</span>
      <h3>Setup</h3>
      <p>We organize documents, create a compliance calendar and structure your workflow.</p>
    </div>

    <div>
      <span>03</span>
      <h3>Execution</h3>
      <p>We handle filing, accounting, reminders, reviews and ongoing advisory.</p>
    </div>
  </div>
</section>
<section className="lux-section">
  <div className="section-title">
    <p className="eyebrow">Industries</p>
    <h2>Trusted by businesses across sectors.</h2>
  </div>

  <div className="industry-grid">
    <div>D2C & E-Commerce</div>
    <div>SaaS & Startups</div>
    <div>Professional Services</div>
    <div>Real Estate</div>
    <div>Manufacturing</div>
    <div>Healthcare</div>
  </div>
</section>
  <div className="testimonial-grid">
    <div className="testimonial-card">
      <p>“The team made GST and monthly accounting feel simple. We finally know what is due and when.”</p>
      <strong>Founder, D2C Brand</strong>
    </div>

    <div className="testimonial-card">
      <p>“Professional, clear and fast. Their tax planning support helped us avoid last-minute confusion.”</p>
      <strong>Partner, Consulting Firm</strong>
    </div>

    <div className="testimonial-card">
      <p>“They explain numbers like business advisors, not just accountants.”</p>
      <strong>Director, Private Limited Company</strong>
    </div>
  </div>
</section>

<section className="lux-section faq-section">
  <div className="section-title">
    <p className="eyebrow">Questions</p>
    <h2>Frequently asked questions</h2>
  </div>

  <div className="faq-list">
    <div>
      <h3>Do you handle GST filing every month?</h3>
      <p>Yes. We handle monthly GST filing, reconciliation and compliance reminders.</p>
    </div>

    <div>
      <h3>Can you help register a new company?</h3>
      <p>Yes. We support Private Limited, LLP, GST, PAN, TAN and basic compliance setup.</p>
    </div>

    <div>
      <h3>Do you work with startups?</h3>
      <p>Yes. We help founders with accounting, tax, payroll and compliance systems.</p>
    </div>
  </div>
</section>
      <section className="cta-band">
        <h2>Ready to make compliance feel premium?</h2>
        <p>Book a consultation and get a clear roadmap for tax, GST and business compliance.</p>
        <Link to="/contact" className="gold-btn">Start now <ArrowRight size={18} /></Link>
      </section>
    </main>
  )
}

export default Home