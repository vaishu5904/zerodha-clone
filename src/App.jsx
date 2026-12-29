import { useState } from 'react'

const marketData = [
  { label: 'NIFTY 50', value: '24,890.85', change: '+0.62%', positive: true },
  { label: 'SENSEX', value: '81,332.12', change: '+0.48%', positive: true },
  { label: 'USD / INR', value: '83.96', change: '-0.12%', positive: false },
]

const featureData = [
  { number: '01', title: 'Invest your way', description: 'Explore an interface for stocks, mutual funds, bonds, and other investment options.', link: 'View market snapshot', href: '#markets' },
  { number: '02', title: 'See the bigger picture', description: 'A portfolio-inspired visual and market overview make this landing page feel like an investing platform.', link: 'Explore the overview', href: '#company' },
  { number: '03', title: 'Keep it straightforward', description: 'A clean layout, clear calls to action, and responsive navigation help keep the experience easy to follow.', link: 'Read project notes', href: '#support' },
]

function ArrowIcon() {
  return <span aria-hidden="true" className="arrow-icon">↗</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site-shell">
      <div className="announcement">
        <div className="container announcement-inner">
          <span className="announcement-dot" />
          <span>India’s most trusted investment platform</span>
          <a href="#open-account">Open an account <ArrowIcon /></a>
        </div>
      </div>

      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#top" aria-label="Zerodha home">
            <span className="brand-mark">z</span>
            <span className="brand-name">zerodha</span>
          </a>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="primary-navigation">
            <span /><span />
          </button>
          <nav id="primary-navigation" aria-label="Main navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
            <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
            <a href="#company" onClick={() => setMenuOpen(false)}>Company</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
            <a href="#support" onClick={() => setMenuOpen(false)}>Support</a>
            <span className="nav-divider" />
            <a className="login-link" href="#project-notice" onClick={() => setMenuOpen(false)}>Project info <ArrowIcon /></a>
            <a className="nav-cta" href="#open-account" onClick={() => setMenuOpen(false)}>Open account</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <p className="eyebrow"><span /> FINANCE, FINALLY MADE SIMPLE</p>
            <h1>Invest in your<br /><em>tomorrow.</em></h1>
            <p className="hero-text">A modern investment platform built to make your money work harder. Simple pricing, powerful tools, and no noise.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#open-account">Start investing <ArrowIcon /></a>
              <a className="text-link" href="#products">Explore products <span>↓</span></a>
            </div>
            <div className="trust-note"><span className="avatars"><i>R</i><i>S</i><i>A</i></span><span>Trusted by <strong>1.5 Cr+</strong> investors across India</span></div>
          </div>
          <div className="hero-art" aria-label="Illustration of a growing investment portfolio">
            <div className="art-sun" />
            <div className="art-grid" />
            <div className="chart-card">
              <div className="chart-top"><span>PORTFOLIO VALUE</span><strong>₹ 12,48,920</strong></div>
              <div className="chart-periods"><span>1W</span><span>1M</span><span className="active">1Y</span><span>ALL</span></div>
              <svg className="line-chart" viewBox="0 0 440 180" role="img" aria-label="Portfolio value rising over time">
                <defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#ff9a55" stopOpacity=".36" /><stop offset="100%" stopColor="#ff9a55" stopOpacity="0" /></linearGradient></defs>
                <path className="area" d="M0 160 C35 145 42 145 70 136 S104 122 127 132 S155 93 184 108 S215 88 236 97 S267 72 295 82 S327 48 355 59 S395 25 440 18 V180 H0Z" />
                <path className="chart-line" d="M0 160 C35 145 42 145 70 136 S104 122 127 132 S155 93 184 108 S215 88 236 97 S267 72 295 82 S327 48 355 59 S395 25 440 18" />
                <circle cx="440" cy="18" r="5" />
              </svg>
              <div className="chart-foot"><span>JUN 2024</span><span>JUN 2025</span></div>
            </div>
            <div className="floating-note note-one"><span className="note-icon green">↗</span><div><b>+18.42%</b><small>this year</small></div></div>
            <div className="floating-note note-two"><span className="note-icon blue">◒</span><div><b>₹ 4,250</b><small>saved in fees</small></div></div>
            <div className="art-label">LONG-TERM THINKING <span>✦</span></div>
          </div>
        </section>

        <section className="market-strip" id="markets" aria-label="Market snapshot">
          <div className="container market-inner">
            <div className="market-heading"><span className="live-dot" /> MARKET SNAPSHOT</div>
            <div className="market-items">
              {marketData.map((item) => <div className="market-item" key={item.label}><span>{item.label}</span><strong>{item.value}</strong><b className={item.positive ? 'positive' : 'negative'}>{item.change}</b></div>)}
            </div>
            <a className="market-link" href="#markets">View all markets <ArrowIcon /></a>
          </div>
        </section>

        <section className="product-preview container" id="products">
          <div><p className="eyebrow"><span /> EVERYTHING YOU NEED</p><h2>One account.<br /><em>Many possibilities.</em></h2></div>
          <div className="product-copy"><p>Stocks, mutual funds, bonds, and more. Every tool you need to build your financial future, all in one thoughtfully designed place.</p><a className="text-link" href="#pricing">See what you can do <span>→</span></a></div>
        </section>

        <section className="features-section container" aria-labelledby="features-heading">
          <div className="section-heading">
            <p className="eyebrow"><span /> A CLOSER LOOK</p>
            <h2 id="features-heading">Made for your<br /><em>next move.</em></h2>
          </div>
          <div className="feature-grid">
            {featureData.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <span className="feature-number">{feature.number}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <a className="text-link" href={feature.href}>{feature.link} <span>→</span></a>
              </article>
            ))}
          </div>
        </section>

        <section className="project-details" id="company">
          <div className="container details-grid">
            <div>
              <p className="eyebrow"><span /> THE PROJECT</p>
              <h2>A familiar idea,<br /><em>built for the web.</em></h2>
            </div>
            <p className="details-copy">This independent frontend project recreates the feel of an investment platform landing page with React, reusable data-driven content, and responsive CSS. It is a visual demo for learning and does not represent Zerodha or provide financial services.</p>
          </div>
        </section>

        <section className="pricing-section container" id="pricing">
          <div>
            <p className="eyebrow"><span /> CLEAR BY DESIGN</p>
            <h2>Simple to explore.<br /><em>Honest about the demo.</em></h2>
          </div>
          <div className="pricing-card">
            <span className="pricing-label">PROJECT NOTE</span>
            <p>This page is a static frontend demonstration. Brokerage charges, account services, and market information are not live or supplied by Zerodha.</p>
            <a className="text-link" href="#project-notice">Read the disclaimer <span>→</span></a>
          </div>
        </section>

        <section className="account-notice" id="open-account">
          <div className="container notice-inner" id="support">
            <div>
              <p className="eyebrow"><span /> THANKS FOR VISITING</p>
              <h2>Explore the demo.<br /><em>Invest through official channels.</em></h2>
              <p>This project does not open accounts, accept personal information, or provide investment advice.</p>
            </div>
            <a className="button button-primary" href="https://zerodha.com/" target="_blank" rel="noreferrer">Visit Zerodha <ArrowIcon /></a>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-about">
            <a className="footer-brand" href="#top">zerodha</a>
            <p>An independent, educational frontend project inspired by investment platform websites.</p>
          </div>
          <div className="footer-links">
            <div><h3>Explore</h3><a href="#products">Products</a><a href="#markets">Market snapshot</a><a href="#pricing">Pricing note</a></div>
            <div><h3>Project</h3><a href="#company">About this project</a><a href="#support">Support &amp; demo</a><a href="#project-notice">Disclaimer</a></div>
            <div><h3>Legal notes</h3><a href="#privacy-note">Privacy</a><a href="#terms-note">Terms</a></div>
          </div>
        </div>
        <div className="container footer-legal">
          <p id="project-notice"><strong>Disclaimer:</strong> This is an independent, non-commercial frontend demo and is not affiliated with, endorsed by, or operated by Zerodha. Market values and portfolio illustrations are static examples, not live data or investment advice.</p>
          <p id="privacy-note"><strong>Privacy:</strong> This demo does not include an account, form submission, or collection of personal information.</p>
          <p id="terms-note"><strong>Terms:</strong> The page is provided for educational demonstration only and does not offer brokerage, financial, or investment services.</p>
        </div>
        <div className="container footer-bottom"><span>© 2026 Independent project demo</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </div>
  )
}

export default App
