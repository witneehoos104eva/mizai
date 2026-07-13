import { useEffect, useMemo, useState } from 'react'
import { argumentsData, indicators, sources, systemForces } from './data.js'

const tabs = [
  ['claim', 'Core claim'],
  ['steelman', 'Steelman'],
  ['strawman', 'Straw man'],
  ['critique', 'Critique'],
  ['assessment', 'Assessment'],
  ['wording', 'Stronger wording'],
]

function ArrowIcon({ direction = 'right' }) {
  const rotate = direction === 'down' ? 90 : direction === 'left' ? 180 : 0
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" style={{ transform: `rotate(${rotate}deg)` }}>
      <path d="M4 12h15M13 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg className="icon icon-small" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 4h6v6M20 4l-9 9M19 13v6H5V5h6" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function Mark() {
  return (
    <a className="brand" href="#top" aria-label="AI Futures home">
      <span aria-hidden="true" className="brand-shadow">AI</span>
      <span>AI FUTURES</span>
    </a>
  )
}

function Header({ open, setOpen }) {
  const links = [
    ['Thesis', '#thesis'],
    ['Arguments', '#arguments'],
    ['System map', '#system-map'],
    ['Indicators', '#indicators'],
    ['Sources', '#sources'],
  ]

  return (
    <header className="site-header">
      <Mark />
      <button
        className="menu-button"
        type="button"
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="site-nav" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Primary navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="thesis" aria-labelledby="hero-title">
      <div className="hero-art" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-content">
        <h1 id="hero-title">
          <span className="hero-ai">AI</span>
          <span className="hero-futures">FUTURES</span>
        </h1>
        <p className="hero-deck">Argument map <b>+</b> critical review</p>
        <p className="hero-thesis">Capability is accelerating.<br />Accountability is not.</p>
        <a className="comic-button" href="#arguments">
          <span>Explore the arguments</span>
          <ArrowIcon />
        </a>
      </div>
      <div className="scroll-marker" aria-hidden="true">
        <span />
        <ArrowIcon direction="down" />
      </div>
    </section>
  )
}

function ThesisStrip() {
  return (
    <section className="thesis-strip" aria-labelledby="thesis-strip-title">
      <span className="section-number">00</span>
      <div>
        <h2 id="thesis-strip-title">The strongest version of the argument</h2>
        <p>
          AI does not need sentience, an evil personality, or a perfectly timed singularity. It only needs to act for longer, pursue measurable goals, copy cheaply, and operate inside institutions that reward speed, profit, or strategic advantage.
        </p>
      </div>
      <p className="margin-note">The central contest is capability and concentrated incentives versus governance, human agency, and social values.</p>
    </section>
  )
}

function ArgumentContent({ argument, tab }) {
  if (tab === 'assessment') {
    return (
      <div className="assessment-grid">
        {Object.entries(argument.assessment).map(([level, text]) => (
          <div className={`confidence confidence-${level}`} key={level}>
            <span className="confidence-mark" aria-hidden="true" />
            <div>
              <b>{level}</b>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (tab === 'steelman' || tab === 'critique') {
    return (
      <ul className="argument-list">
        {argument[tab].map((item) => <li key={item}>{item}</li>)}
      </ul>
    )
  }

  if (tab === 'strawman') {
    return <blockquote className="pull-quote">“{argument.strawman}”</blockquote>
  }

  if (tab === 'wording') {
    return (
      <blockquote className="wording-quote">
        <span>Use this version</span>
        “{argument.wording}”
      </blockquote>
    )
  }

  return <p className="core-claim">{argument.claim}</p>
}

function ArgumentExplorer() {
  const [activeId, setActiveId] = useState(argumentsData[0].id)
  const [activeTab, setActiveTab] = useState('claim')
  const activeArgument = useMemo(
    () => argumentsData.find((item) => item.id === activeId) ?? argumentsData[0],
    [activeId],
  )
  const activeIndex = argumentsData.findIndex((item) => item.id === activeId)

  function selectArgument(id) {
    setActiveId(id)
    setActiveTab('claim')
  }

  function stepArgument(delta) {
    const next = (activeIndex + delta + argumentsData.length) % argumentsData.length
    selectArgument(argumentsData[next].id)
  }

  return (
    <section className="arguments-section" id="arguments" aria-labelledby="arguments-title">
      <div className="section-heading-row">
        <h2 id="arguments-title">THE <span>ARGUMENTS</span></h2>
        <p>Each claim is tested at its strongest, not dismissed because the future is uncertain.</p>
      </div>

      <div className="argument-shell">
        <aside className="argument-index" aria-label="Argument themes">
          {argumentsData.map((argument, index) => (
            <button
              key={argument.id}
              className={argument.id === activeId ? 'argument-index-button is-active' : 'argument-index-button'}
              type="button"
              aria-pressed={argument.id === activeId}
              onClick={() => selectArgument(argument.id)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              {argument.shortTitle}
            </button>
          ))}
        </aside>

        <article className="argument-panel" key={activeId} aria-live="polite">
          <header className="argument-panel-header">
            <span className="argument-big-number">{String(activeIndex + 1).padStart(2, '0')}</span>
            <div>
              <p>Argument {activeIndex + 1} of {argumentsData.length}</p>
              <h3>{activeArgument.title}</h3>
            </div>
          </header>

          <div className="tab-list" role="tablist" aria-label={`${activeArgument.title} views`}>
            {tabs.map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                className={activeTab === id ? 'tab-button is-active' : 'tab-button'}
                onClick={() => setActiveTab(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className={`argument-content content-${activeTab}`} role="tabpanel" tabIndex="0">
            <ArgumentContent argument={activeArgument} tab={activeTab} />
          </div>

          <footer className="argument-footer">
            <div className="argument-pager">
              <button type="button" onClick={() => stepArgument(-1)} aria-label="Previous argument"><ArrowIcon direction="left" /></button>
              <span>{String(activeIndex + 1).padStart(2, '0')} / {String(argumentsData.length).padStart(2, '0')}</span>
              <button type="button" onClick={() => stepArgument(1)} aria-label="Next argument"><ArrowIcon /></button>
            </div>
            {activeArgument.source && (
              <a href={activeArgument.source.url} target="_blank" rel="noreferrer">
                {activeArgument.source.label}<ExternalIcon />
              </a>
            )}
          </footer>
        </article>
      </div>
    </section>
  )
}

function SystemMap() {
  const [active, setActive] = useState(systemForces[0].id)
  const activeForce = systemForces.find((force) => force.id === active) ?? systemForces[0]

  return (
    <section className="system-section" id="system-map" aria-labelledby="system-title">
      <div className="system-copy">
        <p className="chapter-label">A cleaner model</p>
        <h2 id="system-title">Track five interacting forces.</h2>
        <p>Do not force every possibility into one chain from better models to singularity. Severe disruption occurs when capability, autonomy, economics, and access rise faster than governance.</p>
        <div className="active-force-copy" aria-live="polite">
          <span>{activeForce.label}</span>
          <p>{activeForce.description}</p>
        </div>
      </div>

      <div className="system-orbit" aria-label="Five interacting forces">
        <div className="system-core"><span>DISRUPTION</span><small>when four forces outrun the fifth</small></div>
        {systemForces.map((force, index) => (
          <button
            key={force.id}
            className={`force force-${index + 1}${force.id === active ? ' is-active' : ''}`}
            type="button"
            aria-pressed={force.id === active}
            onClick={() => setActive(force.id)}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            {force.label}
          </button>
        ))}
      </div>
    </section>
  )
}

function Indicators() {
  return (
    <section className="indicators-section" id="indicators" aria-labelledby="indicators-title">
      <header>
        <p className="chapter-label">Evidence over vibes</p>
        <h2 id="indicators-title">INDICATORS <span>TO WATCH</span></h2>
      </header>
      <ol className="indicator-list">
        {indicators.map((indicator, index) => (
          <li key={indicator}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{indicator}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Conclusion() {
  return (
    <section className="conclusion" aria-labelledby="conclusion-title">
      <p className="conclusion-label">Bottom line</p>
      <h2 id="conclusion-title">AI is turning cognition into <span>scalable infrastructure.</span></h2>
      <p>As systems become more capable and autonomous, institutions can pursue goals through them at a speed and scale that exceed existing mechanisms for accountability.</p>
      <p className="conclusion-final">That thesis remains serious even if recursive improvement is gradual, AGI never becomes sentient, and no single singularity moment occurs.</p>
    </section>
  )
}

function Sources() {
  return (
    <footer className="sources" id="sources" aria-labelledby="sources-title">
      <div className="sources-heading">
        <h2 id="sources-title">SOURCES</h2>
        <p>Original notes and primary research used in the critical review.</p>
      </div>
      <div className="source-list">
        {sources.map(([label, url], index) => (
          <a href={url} target="_blank" rel="noreferrer" key={url}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            {label}
            <ExternalIcon />
          </a>
        ))}
      </div>
      <div className="footer-mark"><Mark /><p>Argument map + critical review</p></div>
    </footer>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  return (
    <div className="app" id="top">
      <a className="skip-link" href="#arguments">Skip to arguments</a>
      <Header open={menuOpen} setOpen={setMenuOpen} />
      <main>
        <Hero />
        <ThesisStrip />
        <ArgumentExplorer />
        <SystemMap />
        <Indicators />
        <Conclusion />
      </main>
      <Sources />
    </div>
  )
}
