import { Award, Gem, ShieldCheck, Users } from 'lucide-react'

function About() {
  return (
    <main className="inner-page">
      <section className="page-hero">
        <p className="eyebrow">About the firm</p>
        <h1>Discreet, modern financial advisory for ambitious clients.</h1>
        <p>
          Mehra & Associates is built for founders, professionals and growing
          businesses that need reliable compliance with premium communication.
        </p>
      </section>

      <section className="story-grid">
        <div className="glass-panel story-card">
          <h2>Our approach</h2>
          <p>
            We combine traditional CA expertise with modern systems, reminders
            and reporting so clients are never confused about tax, GST or deadlines.
          </p>
        </div>

        <div className="values-grid">
          {[
            [ShieldCheck, 'Precision', 'Every filing, document and deadline handled carefully.'],
            [Gem, 'Discretion', 'Professional service for sensitive financial matters.'],
            [Users, 'Partnership', 'We work like an extension of your business team.'],
            [Award, 'Clarity', 'No jargon. Simple explanations and clean decisions.'],
          ].map(([Icon, title, text]) => (
            <div className="value-card" key={title}>
              <Icon size={26} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default About