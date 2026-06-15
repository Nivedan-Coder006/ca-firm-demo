import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  FileCheck2,
  Landmark,
  ReceiptText,
  Scale,
} from 'lucide-react'
import { Link } from 'react-router-dom'

function Services() {
  const services = [
    ['GST Compliance', 'Monthly returns, reconciliation, notices and advisory.', Landmark, '/services/gst-filing'],
    ['Income Tax Filing', 'ITR filing, tax planning and documentation support.', ReceiptText, '/services/income-tax'],
    ['Audit & Assurance', 'Statutory audit, internal audit and audit readiness.', FileCheck2, '/services/audit'],
    ['Company Registration', 'Private Limited, LLP, GST, PAN, TAN and MCA setup.', Building2, '/services/company-registration'],
    ['Accounting Systems', 'Bookkeeping, MIS, reporting and monthly financial statements.', BriefcaseBusiness, '/contact'],
    ['Business Advisory', 'Compliance calendars, cashflow clarity and founder finance support.', Scale, '/contact'],
  ]

  return (
    <main className="inner-page">
      <section className="page-hero">
        <p className="eyebrow">Services</p>
        <h1>Premium compliance systems for modern businesses.</h1>
        <p>
          From registration to monthly filings and advisory, we help businesses
          stay structured, compliant and ready for growth.
        </p>
      </section>

      <section className="services-full-grid">
        {services.map(([title, text, Icon, link]) => (
          <article className="service-full-card" key={title}>
            <Icon size={30} />
            <h3>{title}</h3>
            <p>{text}</p>

            <Link to={link}>
              Explore service <ArrowRight size={16} />
            </Link>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Services