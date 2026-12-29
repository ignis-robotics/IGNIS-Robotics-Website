import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'

const navItems = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/sponsors', 'Sponsors'],
  ['/contact', 'Contact'],
]

const seasonPhases = [
  {
    when: 'Sep-Dec',
    what: 'Fall training',
    body: 'Weekly workshops on Onshape, shop safety, motors, sensors, and WPILib Java. New members start here.',
  },
  {
    when: 'January',
    what: 'Kickoff',
    body: 'FIRST publishes the season’s game. We read the rules, argue about strategy, and pick a design direction.',
  },
  {
    when: 'Jan-Feb',
    what: 'Build season',
    body: 'Six weeks to design, machine, wire, and program a 120-pound robot.',
    build: true,
  },
  {
    when: 'March',
    what: 'Regionals',
    body: 'Practice matches, qualification rounds, and repair work in the pits between them.',
  },
]

const sponsorTiers = [
  {
    tier: 'Title sponsors',
    slug: 'title',
    sponsors: [
      {
        name: 'Apple',
        logo: './images/Apple_Logo_White_lg.svg',
        link: 'https://www.apple.com/',
        logoHeight: '2.4rem',
      },
      {
        name: 'NASA',
        logo: './images/NASA_Logo.svg',
        link: 'https://www.nasa.gov/',
        logoHeight: '2.65rem',
      },
    ],
  },
  {
    tier: 'Core sponsors',
    slug: 'core',
    sponsors: [
      {
        name: 'Argosy Foundation',
        logo: './images/Argosy_Foundation_Logo_White.png',
        link: 'https://www.argosyfnd.org/',
        logoHeight: '3.1rem',
      },
    ],
  },
  {
    tier: 'Gold sponsors',
    slug: 'gold',
    sponsors: [
      {
        name: 'Google',
        logo: './images/Google_Logo.svg',
        link: 'https://www.google.com/',
        logoHeight: '2.05rem',
      },
      {
        name: 'PG&E',
        logo: './images/PGE_Logo.svg',
        link: 'https://www.pge.com/',
        logoHeight: '2.45rem',
      },
      {
        name: 'Protocase',
        logo: './images/Protocase_Logo_White.png',
        link: 'https://www.protocase.com/',
        logoHeight: '2.45rem',
      },
    ],
  },
]

const prospectusTiers = [
  {
    name: 'Silver',
    range: '$200-$999',
    website: true,
    shirt: '1″ logo',
    robot: '1″ logo',
    booklet: true,
    video: false,
  },
  {
    name: 'Gold',
    range: '$1,000-$2,999',
    website: true,
    shirt: '2″ logo',
    robot: '1″ logo',
    booklet: true,
    video: false,
  },
  {
    name: 'Core',
    range: '$3,000-$4,999',
    website: true,
    shirt: '2.5″ logo',
    robot: '2.5″ logo',
    booklet: true,
    video: true,
  },
  {
    name: 'Title',
    range: '$5,000+',
    featured: true,
    website: true,
    shirt: '2.5″ logo',
    robot: '3″ prominent logo',
    booklet: true,
    video: true,
  },
]

const prospectusBudget = [
  ['FRC registration', '$6,300', 'Entry to the competition season'],
  ['Motors & electronics', '$3,000', 'Actuators, wiring, vision, computing'],
  ['COTS parts', '$4,000', 'Gearboxes, bearings, belts, fasteners'],
  ['Material stock', '$2,000', 'Aluminum, polycarbonate, wood'],
  ['Machinery & tools', '$5,000', 'CNC, saws, hand tools'],
  ['Field elements & contingency', '$1,000', 'Practice field, unexpected costs'],
]

const allSponsors = sponsorTiers.flatMap(({ sponsors }) => sponsors)

function App() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <div className="shell">
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="masthead">
        <div className="wrap masthead-inner">
          <Link className="brand" to="/" aria-label="IGNIS Robotics home">
            <span className="mark" aria-hidden="true" />
            <span className="wordmark">
              <span className="wordmark-name">IGNIS Robotics</span>
              <span className="wordmark-sub">Team 12034 · Milpitas, CA</span>
            </span>
          </Link>

          <nav
            id="site-nav"
            className={`nav ${menuOpen ? 'is-open' : ''}`}
            aria-label="Main"
          >
            {navItems.map(([path, label]) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                {label}
              </NavLink>
            ))}
            <Link className="nav-cta-mobile" to="/prospectus">
              Support the team <span aria-hidden="true">→</span>
            </Link>
          </nav>

          <Link className="masthead-cta" to="/prospectus">
            Support the team <span aria-hidden="true">→</span>
          </Link>

          <button
            className="menu-btn"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <i aria-hidden="true" />
          </button>
        </div>
      </header>

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/sponsors" element={<Sponsors />} />
          <Route path="/prospectus" element={<Prospectus />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="colophon">
        <div className="wrap colophon-inner">
          <div className="colophon-left">
            <span className="colophon-name">IGNIS Robotics</span>
            <span className="colophon-line">FRC Team 12034 · Milpitas High School</span>
            <span className="colophon-line">1285 Escuela Pkwy, Milpitas, California</span>
            <p className="colophon-legal">
              Fiscally sponsored by The Hack Foundation (Hack Club), a 501(c)(3)
              tax-exempt public charity.
            </p>
          </div>
          <nav className="colophon-nav" aria-label="Footer">
            <Link to="/about">About</Link>
            <Link to="/sponsors">Sponsors</Link>
            <Link to="/prospectus">Prospectus</Link>
            <Link to="/contact">Contact</Link>
            <a href="https://hcb.hackclub.com/donations/start/ignis-robotics" target="_blank" rel="noreferrer">
              Hack Club Bank ↗
            </a>
          </nav>
        </div>
      </footer>
    </div>
  )
}

function PageHead({ title, children, className = '' }) {
  return (
    <div className={`wrap page-head ${className}`.trim()}>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  )
}

function HeroFigure() {
  return (
    <figure className="hero-figure">
      <div className="window-bar" aria-hidden="true">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="window-title">End effector</span>
        <span className="window-tag">CAD</span>
      </div>
      <div className="window-body">
        <img
          src="./images/end-effector.webp"
          alt="CAD render of a robot end effector: four blue compliant wheels on a shaft driven by a belt and gears from a motor, mounted on a tapered plate."
          width="1800"
          height="1391"
        />
      </div>
    </figure>
  )
}

function Home() {
  return (
    <>
      <div className="wrap hero">
        <div className="hero-copy">
          <h1>Students build a <span className="nowrap">120-pound</span> robot in six weeks.</h1>
          <p className="hero-lede">
            IGNIS Robotics is Team 12034, a student-run team at Milpitas High School.
            Students design the robot in Onshape, machine and assemble the parts, wire
            the control system, and write the code that runs it.
          </p>
          <div className="hero-actions">
            <div className="actions">
              <Link className="action action--primary" to="/about">
                <span className="action-label">How the team works</span>
                <span className="action-arrow" aria-hidden="true">→</span>
              </Link>
              <a
                className="action"
                href="https://www.firstinspires.org/programs/frc/"
                target="_blank"
                rel="noreferrer"
              >
                <span className="action-label">What is FRC?</span>
                <span className="action-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
        <div className="hero-stage">
          <HeroFigure />
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="season">
            <div className="season-head">
              <h2>What a season looks like.</h2>
            </div>
            <ol className="season-track">
              {seasonPhases.map((phase) => (
                <li
                  className={`season-item ${phase.build ? 'season-item--build' : ''}`}
                  key={phase.what}
                >
                  <span className="season-when">{phase.when}</span>
                  <span className="season-what">{phase.what}</span>
                  <p>{phase.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split">
            <div className="split-body">
              <h2>Most of us start with no experience.</h2>
              <p>
                About 60% of our members joined with no robotics or STEM background.
                Fall training gets new members on shop tools and writing code in their
                first semester.
              </p>
              <p>
                Older students teach the workshops, then hand over whole subsystems.
                Each member owns one: the drivetrain, the end effector, the wiring loom,
                or the autonomous routines.
              </p>
              <div className="actions">
                <Link className="action" to="/contact">
                  <span className="action-label">Join the team</span>
                  <span className="action-arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <figure className="split-media">
              <img
                src="./images/shop-cad.jpg"
                alt="A student working in CAD on a laptop at a school desk, a monitor behind them."
                width="1125"
                height="1500"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Sponsors">
        <div className="wrap proof">
          <div className="proof-logos">
            {allSponsors.map((sponsor) => (
              <SponsorLogo key={sponsor.name} sponsor={sponsor} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap closing">
          <div>
            <h2>Join the team or become a sponsor.</h2>
            <p className="closing-copy">
              Milpitas High students can join at any experience level. Engineers can
              mentor, and companies can sponsor the team.
            </p>
          </div>
          <div className="actions actions--stack">
            <Link className="action action--primary" to="/contact">
              <span className="action-label">Get in touch</span>
              <span className="action-arrow" aria-hidden="true">→</span>
            </Link>
            <Link className="action" to="/prospectus">
              <span className="action-label">Sponsorship prospectus</span>
              <span className="action-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function About() {
  return (
    <>
      <PageHead title="About the team.">
        IGNIS Robotics is FRC Team 12034, a student-led team at Milpitas High School.
        Every January, FIRST releases a new game and we have six weeks to build a robot
        for it.
      </PageHead>

      <section className="section section--flush">
        <div className="wrap">
          <div className="split">
            <div className="split-body">
              <h2>What happens during build season.</h2>
              <p>
                In early January, FIRST releases the season’s game, including scoring
                rules, field obstacles, and size limits. Six weeks later, the robot has to
                be finished.
              </p>
              <p>
                Between kickoff and competition, students pick a strategy, prototype
                mechanisms, finish the CAD assembly, machine parts, and wire the control
                system. The robot has to stay inside the size and weight limit, about 125
                pounds without the battery and bumpers, and hold up through a full event.
              </p>
            </div>
            <figure className="split-media">
              <img
                src="./images/what-is-frc.jpg"
                alt="Two FRC robots on the field during a match, with a crowd in the stands behind them."
                width="1200"
                height="800"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split">
            <div className="split-body">
              <h2>How we train new members.</h2>
              <p>
                About 60% of our members join with little or no STEM or robotics
                experience. Weekly fall workshops cover Onshape, shop safety, motors,
                sensors, and WPILib Java, and new members start using tools and writing
                code right away.
              </p>
              <p>
                Older students teach the sessions and mentor new members. Students take
                ownership of subassemblies and competition systems instead of waiting
                until senior year to touch the robot.
              </p>
            </div>
            <dl className="facts">
              <div className="fact">
                <dt>Covers</dt>
                <dd>Onshape modeling, shop tool safety, motor and gearbox selection, sensor integration, WPILib Java</dd>
              </div>
              <div className="fact">
                <dt>Schedule</dt>
                <dd>Weekly, fall semester</dd>
              </div>
              <div className="fact">
                <dt>Location</dt>
                <dd>Milpitas High School</dd>
              </div>
              <div className="fact">
                <dt>Prerequisites</dt>
                <dd>None</dd>
              </div>
            </dl>
          </div>
          <div className="actions" style={{ marginTop: '2.5rem', maxWidth: '24rem' }}>
            <Link className="action" to="/contact">
              <span className="action-label">Ask about joining</span>
              <span className="action-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function SponsorLogo({ sponsor }) {
  const img = (
    <img
      src={sponsor.logo}
      alt={`${sponsor.name} logo`}
      loading="lazy"
      style={{ '--logo-h': sponsor.logoHeight }}
    />
  )
  return (
    <div className="logo">
      {sponsor.link ? (
        <a href={sponsor.link} target="_blank" rel="noreferrer" aria-label={`${sponsor.name} website`}>
          {img}
        </a>
      ) : (
        img
      )}
    </div>
  )
}

function Sponsors() {
  return (
    <>
      <PageHead title="Sponsors." className="page-head--compact">
        Funding from these organizations pays for parts, tools, registration, and travel
        for Team 12034.
      </PageHead>

      <section className="section section--flush section--tiers">
        <div className="wrap">
          <div className="tiers">
            {sponsorTiers.map(({ tier, slug, sponsors }) => (
              <div className={`tier tier--${slug}`} key={tier}>
                <div className="tier-head">
                  <h2 className="tier-name">{tier}</h2>
                </div>
                <div className="tier-logos">
                  {sponsors.map((sponsor) => (
                    <SponsorLogo key={sponsor.name} sponsor={sponsor} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap cols">
          <div>
            <h2>What funding covers</h2>
            <dl className="facts">
              <div className="fact">
                <dt>Registration</dt>
                <dd>$6,500 base registration plus advancement fees</dd>
              </div>
              <div className="fact">
                <dt>Motors and electronics</dt>
                <dd>Actuators, wiring, vision, and computing</dd>
              </div>
              <div className="fact">
                <dt>Parts and materials</dt>
                <dd>Aluminum, polycarbonate, bearings, belts, fasteners</dd>
              </div>
              <div className="fact">
                <dt>Tools</dt>
                <dd>CNCs, saws, and hand tools</dd>
              </div>
            </dl>
          </div>
          <div>
            <h2>Become a sponsor</h2>
            <p>
              Sponsorships and material donations go through our fiscal sponsor, The Hack
              Foundation (Hack Club), a 501(c)(3). Donations are tax-deductible.
            </p>
            <div className="actions actions--stack" style={{ marginTop: '2rem' }}>
              <Link className="action action--primary" to="/prospectus">
                <span className="action-label">Read the sponsorship prospectus</span>
                <span className="action-arrow" aria-hidden="true">→</span>
              </Link>
              <a
                className="action"
                href="https://hcb.hackclub.com/donations/start/ignis-robotics"
                target="_blank"
                rel="noreferrer"
              >
                <span className="action-label">Donate through Hack Club</span>
                <span className="action-arrow" aria-hidden="true">↗</span>
              </a>
              <Link className="action" to="/contact">
                <span className="action-label">Contact the team</span>
                <span className="action-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function Prospectus() {
  return (
    <article className="doc">
      <div className="wrap doc-cover">
        <h1>Sponsor IGNIS Robotics.</h1>
        <p className="doc-lede">
          IGNIS Robotics is FRC Team 12034, a student-led team at Milpitas High School.
          Most of our students start with no robotics experience. They learn to design,
          machine, wire, and program a competition robot. Your sponsorship pays for
          parts, tools, registration, and travel, and it is tax-deductible through our
          501(c)(3) fiscal sponsor, The Hack Foundation.
        </p>
        <dl className="doc-meta">
          <div>
            <dt>Team</dt>
            <dd>FRC 12034</dd>
          </div>
          <div>
            <dt>Season</dt>
            <dd>2026-27</dd>
          </div>
          <div>
            <dt>Budget</dt>
            <dd>$21,300</dd>
          </div>
          <div>
            <dt>Tax status</dt>
            <dd>501(c)(3)</dd>
          </div>
        </dl>
        <div className="actions no-print" style={{ marginTop: '2.5rem', maxWidth: '48rem' }}>
          <a
            className="action action--primary"
            href="https://hcb.hackclub.com/donations/start/ignis-robotics"
            target="_blank"
            rel="noreferrer"
          >
            <span className="action-label">Donate through Hack Club</span>
            <span className="action-arrow" aria-hidden="true">↗</span>
          </a>
          <Link className="action" to="/contact">
            <span className="action-label">Become a sponsor</span>
            <span className="action-arrow" aria-hidden="true">→</span>
          </Link>
          <button className="action" type="button" onClick={() => window.print()}>
            <span className="action-label">Print or save as PDF</span>
            <span className="action-arrow" aria-hidden="true">↓</span>
          </button>
        </div>
      </div>

      <div className="wrap doc-section">
        <h2>
          <span className="doc-num">01</span>{' '}
          <span>What the FIRST Robotics Competition is</span>
        </h2>
        <p>
          The FIRST Robotics Competition is an international high school competition.
          Each January, teams get a new game and six weeks to design, build, and program
          a robot for it.
        </p>
        <p>
          Teams work with industrial parts, strict size and weight limits, and a different
          game every year.
        </p>
        <dl className="facts" style={{ marginTop: '1.75rem' }}>
          <div className="fact">
            <dt>Scale</dt>
            <dd>Up to 120 pounds, roughly three feet on a side.</dd>
          </div>
          <div className="fact">
            <dt>Complexity</dt>
            <dd>A new game every January with its own scoring rules, field, and strategy.</dd>
          </div>
          <div className="fact">
            <dt>Cost</dt>
            <dd>Teams have to pay for registration, industrial parts, and tooling every season.</dd>
          </div>
        </dl>
        <p style={{ marginTop: '1.5rem' }}>
          Students leave with hands-on experience in mechanical design, electrical
          systems, and software.
        </p>
        <figure className="plate">
          <img
            src="./images/what-is-frc.jpg"
            alt="Two FRC robots on the field during a match, with a crowd in the stands behind them."
            width="1200"
            height="800"
            loading="lazy"
          />
        </figure>
      </div>

      <div className="wrap doc-section">
        <h2>
          <span className="doc-num">02</span>{' '}
          <span>Who we are</span>
        </h2>
        <p>
          IGNIS Robotics is a student-led team at Milpitas High School. We give students
          a way into competitive robotics and hands-on engineering.
        </p>
        <p>
          Around 60% of our members join with no robotics or STEM background. New members
          get real tools and hardware in their first semester, and older students teach
          the workshops. Students leave knowing how to build and program a working robot.
        </p>
        <div className="stats">
          <div className="stat">
            <span className="stat-value">83%</span>
            <span className="stat-label">of FIRST alumni pursue a STEM major by their fourth year of college</span>
          </div>
          <div className="stat">
            <span className="stat-value">51%</span>
            <span className="stat-label">of female FIRST alumni major in engineering or computer science</span>
          </div>
          <div className="stat">
            <span className="stat-value">63%</span>
            <span className="stat-label">of FIRST alumni are employed in a STEM field</span>
          </div>
        </div>
      </div>

      <div className="wrap doc-section">
        <h2>
          <span className="doc-num">03</span>{' '}
          <span>Where the money goes</span>
        </h2>
        <p>
          The budget covers parts, tools, registration, and travel for the season. No one
          is paid.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Cost</th>
                <th scope="col">What it covers</th>
              </tr>
            </thead>
            <tbody>
              {prospectusBudget.map(([item, cost, detail]) => (
                <tr key={item}>
                  <td>{item}</td>
                  <td className="num">{cost}</td>
                  <td>{detail}</td>
                </tr>
              ))}
              <tr className="is-total">
                <td>Total season budget</td>
                <td className="num">$21,300</td>
                <td>Registration, robot, tools, field, contingency</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="wrap doc-section">
        <h2>
          <span className="doc-num">04</span>{' '}
          <span>Sponsorship tiers</span>
        </h2>
        <p>
          These tiers are a starting point. Tell us what works for your company and we
          can adjust the amount or what you get. Donations of tools, parts, and materials,
          or volunteer mentoring time, are welcome too.
        </p>
        <div className="table-wrap">
          <table className="tier-table">
            <thead>
              <tr>
                <th scope="col">Benefit</th>
                {prospectusTiers.map((tier) => (
                  <th scope="col" key={tier.name} className={tier.featured ? 'is-featured' : undefined}>
                    {tier.name}
                    <span className="tier-range">{tier.range}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Website &amp; social media recognition</td>
                {prospectusTiers.map((tier) => (
                  <td key={tier.name} className={tier.featured ? 'is-featured' : undefined}>
                    {tier.website ? 'Included' : <span className="muted-cell">Not included</span>}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Logo on team T-shirt</td>
                {prospectusTiers.map((tier) => (
                  <td key={tier.name} className={tier.featured ? 'is-featured' : undefined}>
                    {tier.shirt}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Logo on the competition robot</td>
                {prospectusTiers.map((tier) => (
                  <td key={tier.name} className={tier.featured ? 'is-featured' : undefined}>
                    {tier.robot}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Recognition page in team booklet</td>
                {prospectusTiers.map((tier) => (
                  <td key={tier.name} className={tier.featured ? 'is-featured' : undefined}>
                    {tier.booklet ? 'Full page' : <span className="muted-cell">Not included</span>}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Custom sponsor video</td>
                {prospectusTiers.map((tier) => (
                  <td key={tier.name} className={tier.featured ? 'is-featured' : undefined}>
                    {tier.video ? 'Included' : <span className="muted-cell">Not included</span>}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <div className="note">
          <h3>Video for Core and Title sponsors</h3>
          <p>
            We produce a custom video about your company. If you make CAD software, tools,
            or robot parts, we show students using it. If your donation is money or a
            service, we show how it helped the team during the season.
          </p>
        </div>
      </div>

      <div className="wrap doc-section">
        <h2>
          <span className="doc-num">05</span>{' '}
          <span>Current sponsors</span>
        </h2>
        <div className="logo-band">
          {allSponsors.map((sponsor) => (
            <SponsorLogo key={sponsor.name} sponsor={sponsor} />
          ))}
        </div>
      </div>

      <div className="wrap doc-section">
        <h2>
          <span className="doc-num">06</span>{' '}
          <span>How to give</span>
        </h2>
        <ol className="steps">
          <li className="step">
            <div>
              <h3>Talk to us first</h3>
              <p>
                Email <a className="inline-link" href="mailto:ignisrobotics@gmail.com">ignisrobotics@gmail.com</a>{' '}
                and tell us you are interested. We will set up a time to go over tiers and
                recognition.
              </p>
            </div>
          </li>
          <li className="step">
            <div>
              <h3>Agree on the details</h3>
              <p>
                Pick a tier, a custom amount, an in-kind donation, or mentorship time. We
                confirm logo placement and recognition before any money moves.
              </p>
            </div>
          </li>
          <li className="step">
            <div>
              <h3>Donate through our fiscal sponsor</h3>
              <p>
                Once we have talked, send your gift through The Hack Foundation (Hack
                Club), a 501(c)(3) tax-exempt public charity, EIN 81-2908499.{' '}
                <a
                  className="inline-link"
                  href="https://hcb.hackclub.com/donations/start/ignis-robotics"
                  target="_blank"
                  rel="noreferrer"
                >
                  Donation portal ↗
                </a>
              </p>
            </div>
          </li>
        </ol>
        <div className="actions no-print" style={{ marginTop: '2.5rem', maxWidth: '34rem' }}>
          <a className="action action--primary" href="mailto:ignisrobotics@gmail.com">
            <span className="action-label">Email the team</span>
            <span className="action-arrow" aria-hidden="true">→</span>
          </a>
          <a
            className="action"
            href="https://hcb.hackclub.com/donations/start/ignis-robotics"
            target="_blank"
            rel="noreferrer"
          >
            <span className="action-label">Donation portal</span>
            <span className="action-arrow" aria-hidden="true">↗</span>
          </a>
        </div>

        <dl className="title-block">
          <div>
            <dt>Team</dt>
            <dd>FRC Team 12034<br />Milpitas High School</dd>
          </div>
          <div>
            <dt>Fiscal sponsor</dt>
            <dd>The Hack Foundation (Hack Club)<br />EIN 81-2908499</dd>
          </div>
          <div>
            <dt>Document</dt>
            <dd>Sponsorship prospectus<br />2026-27 season</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}

function Contact() {
  return (
    <>
      <PageHead title="Send us an email.">
        Whether you're interested in joining, mentoring, or sponsoring, we'd love to hear
        from you. A real person will read it and get back to you.
      </PageHead>

      <section className="section section--flush">
        <div className="wrap contact-cols">
          <div>
            <a className="contact-email" href="mailto:ignisrobotics@gmail.com">
              ignisrobotics@gmail.com
            </a>
            <dl className="contact-facts">
              <div className="contact-fact">
                <dt>Where</dt>
                <dd>Milpitas High School · 1285 Escuela Pkwy, Milpitas, CA 95035</dd>
              </div>
              <div className="contact-fact">
                <dt>Response time</dt>
                <dd>
                  We're a student-run team. We check email during the school week and
                  reply as soon as we can.
                </dd>
              </div>
              <div className="contact-fact">
                <dt>Fiscal sponsorship</dt>
                <dd>The Hack Foundation (Hack Club), 501(c)(3) tax-exempt public charity.</dd>
              </div>
            </dl>
          </div>
          <div>
            <div className="actions actions--stack">
              <a
                className="action action--primary"
                href="https://docs.google.com/forms/d/1l_R-9AmQ9DnoN7g5jBsZwCWisd5Go2GexUSvODv12KM/viewform"
                target="_blank"
                rel="noreferrer"
              >
                <span className="action-label">Student sign-up form</span>
                <span className="action-arrow" aria-hidden="true">↗</span>
              </a>
              <Link className="action" to="/prospectus">
                <span className="action-label">Sponsorship prospectus</span>
                <span className="action-arrow" aria-hidden="true">→</span>
              </Link>
              <a
                className="action"
                href="https://www.youtube.com/channel/UCkX5yUeLi_zcfDNouJ_GSyA"
                target="_blank"
                rel="noreferrer"
              >
                <span className="action-label">YouTube</span>
                <span className="action-arrow" aria-hidden="true">↗</span>
              </a>
              <a
                className="action"
                href="https://www.instagram.com/ignis_robotics/"
                target="_blank"
                rel="noreferrer"
              >
                <span className="action-label">Instagram</span>
                <span className="action-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function NotFound() {
  return (
    <div className="wrap not-found">
      <h1>That page isn’t here.</h1>
      <p>The link is broken or the page moved.</p>
      <div className="actions" style={{ maxWidth: '24rem' }}>
        <Link className="action" to="/">
          <span className="action-label">Back to the home page</span>
          <span className="action-arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  )
}

export default App
