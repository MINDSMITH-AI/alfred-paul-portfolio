import { useEffect, useRef, useState } from 'react'
import { CERTIFICATIONS, type Certification } from '../certifications/data/certifications.data'
import { TESTIMONIALS } from '../testimonials/data/testimonials.data'
import { DeliveryBlueprint } from './DeliveryBlueprint'
import { portfolio } from './portfolio.data'
import { articlePath } from './article-pages'
import './portfolio.css'

const {
  profile,
  impact,
  businessImpact,
  leadership,
  cases,
  notes,
  career,
  practice,
  education,
} = portfolio
const navigation = [
  ['leadership', 'Leadership'],
  ['case-studies', 'Case studies'],
  ['workflow', 'Delivery workflow'],
  ['ai-lab', 'AI Lab'],
  ['career', 'My journey'],
  ['contact', 'Contact'],
]
const aliases: Record<string, string> = {
  '#identity': '#leadership',
  '#systems': '#case-studies',
  '#work': '#case-studies',
  '#architecture': '#case-knowledge-graph',
  '#sdlc': '#workflow',
  '#skills': '#career',
  '#lab': '#ai-lab',
  '#signals': '#ai-lab',
  '#learning': '#certifications',
}
const caseFilters = ['All', ...new Set(cases.map(({ category }) => category))]
const noteFilters = ['All topics', ...new Set(notes.map(({ group }) => group))]
const searchEntries = [
  ...navigation.map(([id, title]) => ({
    href: '#' + id,
    title,
    summary: 'Portfolio section',
  })),
  {
    href: '#certifications',
    title: 'Education & credentials',
    summary: 'Career and learning',
  },
  {
    href: '#testimonials',
    title: 'Recommendations',
    summary: 'Former managers and colleagues',
  },
  ...cases.map((entry) => ({
    href: '#case-' + entry.id,
    title: entry.title,
    summary: entry.summary,
  })),
  ...notes.map((entry) => ({
    href: articlePath(entry.id),
    title: entry.title,
    summary: entry.summary,
  })),
]
const featuredCredentials: Array<
  Pick<Certification, 'title' | 'issuer' | 'year'> &
    Partial<Pick<Certification, 'badge' | 'verifyUrl'>>
> = [
  {
    title: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103)',
    issuer: 'Microsoft',
    year: 'November 2026',
    badge: '/images/microsoft-certified-associate-badge.svg',
    verifyUrl:
      'https://learn.microsoft.com/api/credentials/share/en-us/AlfredPaul-9725/E7AC448BDB863806?sharingId=9E9FB7700C134DB8',
  },
  {
    title: CERTIFICATIONS[1].title,
    issuer: CERTIFICATIONS[1].issuer,
    year: 'April 2026',
    badge: CERTIFICATIONS[1].badge,
    verifyUrl: CERTIFICATIONS[1].verifyUrl,
  },
  {
    ...CERTIFICATIONS[4],
    issuer: 'Coursera · Google',
    year: '',
    verifyUrl:
      'https://www.credly.com/badges/fca21388-2459-4c06-b32b-c8d7a24d1fa1',
  },
  {
    ...CERTIFICATIONS[0],
    title: 'GitHub Copilot (GH-300)',
    issuer: 'GitHub',
    year: 'April 2026',
  },
  {
    ...CERTIFICATIONS[5],
    title: 'PCEP™ – Certified Entry-Level Python Programmer',
    verifyUrl:
      'https://www.credly.com/badges/fa176b3b-01dd-4daa-9526-e19ddb895b6d',
  },
]

function targetLink(target: string) {
  const sectionIds: Record<string, string> = {
    work: 'case-studies',
    lab: 'ai-lab',
    learning: 'certifications',
  }
  if (target.startsWith('section-')) {
    const id = target.slice(8)
    return '#' + (sectionIds[id] ?? id)
  }
  return target.startsWith('note-')
    ? articlePath(target.slice(5))
    : '#' + target
}

function targetTitle(target: string) {
  if (target.startsWith('section-')) {
    const id = target.slice(8)
    return navigation.find(([section]) => section === id)?.[1] ?? 'Portfolio'
  }
  return (
    (target.startsWith('note-') ? notes : cases).find(
      (entry) => entry.id === target.slice(5),
    )?.title ?? target
  )
}

function CaseCard({
  entry,
  featured,
}: {
  entry: (typeof cases)[number]
  featured?: boolean
}) {
  return (
    <article className={featured ? 'case-card featured-case' : 'case-card'}>
      <span className="label">
        {entry.category} · {entry.status}
      </span>
      <h3>
        <a href={'#case-' + entry.id}>{entry.title}</a>
      </h3>
      <p>{entry.summary}</p>
      <a
        className="text-link"
        href={'#case-' + entry.id}
        aria-label={'Read case study: ' + entry.title}
      >
        Read case study
      </a>
    </article>
  )
}

export function PortfolioPage() {
  const [category, setCategory] = useState('All')
  const [topic, setTopic] = useState('All topics')
  const [query, setQuery] = useState('')
  const [caseId, setCaseId] = useState('')
  const search = useRef<HTMLDialogElement>(null)
  const details = useRef<HTMLDialogElement>(null)
  const returnTo = useRef('#case-studies')
  const activeCase = cases.find((entry) => entry.id === caseId)
  const visibleCases = cases.filter(
    (entry) => category === 'All' || entry.category === category,
  )
  const visibleNotes = notes.filter(
    (entry) => topic === 'All topics' || entry.group === topic,
  )
  const searchResults = searchEntries
    .filter(({ title, summary }) =>
      (title + ' ' + summary)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    )
    .slice(0, 10)

  useEffect(() => {
    function syncHash() {
      const alias = aliases[location.hash]
      if (alias) {
        history.replaceState(null, '', alias)
        if (!alias.startsWith('#case-'))
          document.getElementById(alias.slice(1))?.scrollIntoView()
      }
      if (location.hash.startsWith('#note-')) {
        const slug = location.hash.slice(6)
        if (notes.some(({ id }) => id === slug))
          location.replace(articlePath(slug))
      }
      const match = cases.find(({ id }) => location.hash === '#case-' + id)
      setCaseId(match?.id ?? '')
      if (!match && details.current?.open) details.current.close()
      if (!match && location.hash) returnTo.current = location.hash
    }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    function keyboardSearch(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k' &&
        !details.current?.open
      ) {
        event.preventDefault()
        if (!search.current?.open) search.current?.showModal()
      }
    }
    window.addEventListener('keydown', keyboardSearch)
    return () => {
      window.removeEventListener('hashchange', syncHash)
      window.removeEventListener('keydown', keyboardSearch)
    }
  }, [])

  useEffect(() => {
    const dialog = details.current
    if (activeCase && dialog) {
      if (!dialog.open) dialog.showModal()
      dialog.scrollTop = 0
      dialog.querySelector('h2')?.focus({ preventScroll: true })
    }
  }, [activeCase])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="shell header-row">
          <a
            className="brand"
            href="#home"
            aria-label="Alfred Paul, portfolio home"
          >
            <img src={profile.logo} width="330" height="124" alt="" />
            <span>
              Alfred Paul<small>Engineering portfolio</small>
            </span>
          </a>
          <nav aria-label="Main navigation">
            {navigation.map(([id, label]) => (
              <a key={id} href={'#' + id}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="button compact"
              type="button"
              aria-label="Search portfolio"
              onClick={() => search.current?.showModal()}
            >
              Search
            </button>
            <a
              className="button compact"
              href={profile.resume}
              target="_blank"
              rel="noopener"
            >
              Résumé
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <DeliveryBlueprint>
          <p className="eyebrow">{profile.brand}</p>
          <h1 id="hero-title">
            Alfred <span>Paul</span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-statement">{profile.statement}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="actions">
            <a href="#case-studies" className="button primary">
              View case studies
            </a>
            <a href="#workflow" className="button">
              Explore the workflow
            </a>
          </div>
          <dl className="hero-credentials">
            {impact.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
      </DeliveryBlueprint>

        <section
          className="section"
          id="leadership"
          aria-labelledby="leadership-title"
        >
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  People · Architecture · Intelligence · Execution
                </p>
                <h2 id="leadership-title">How I lead</h2>
              </div>
              <p>
                I work with Product, Service, QA and engineering to set
                priorities, develop people, and make delivery decisions
                together.
              </p>
            </div>
            <div className="leadership-grid">
              {leadership.map((entry) => (
                <article className="card" key={entry.title}>
                  <span className="label">{entry.focus}</span>
                  <h3>{entry.title}</h3>
                  <p>{entry.summary}</p>
                  <a className="text-link" href={targetLink(entry.target)}>
                    {entry.label}
                  </a>
                </article>
              ))}
            </div>
            <aside className="philosophy">
              <img
                src={profile.portrait}
                alt="Portrait of Alfred Paul"
                width="600"
                height="800"
                loading="lazy"
              />
              <div>
                <p className="label">Leadership philosophy</p>
                <h3>{profile.philosophy}</h3>
                <p>{profile.philosophyDetail}</p>
              </div>
            </aside>
          </div>
        </section>

        <section
          className="section impact-section"
          id="impact"
          aria-labelledby="impact-title"
        >
          <div className="shell">
            <div className="section-heading">
              <h2 id="impact-title">Impact in numbers</h2>
            </div>
            <dl className="impact-grid">
              {businessImpact.map(({ value, label, detail }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    <strong>{value}</strong>
                    <span>{detail}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          className="section alternate"
          id="case-studies"
          aria-labelledby="work-title"
        >
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Engineering leadership in practice</p>
                <h2 id="work-title">Selected work</h2>
              </div>
              <p>What I owned, how the team delivered, and what changed.</p>
            </div>
            <div className="filters" aria-label="Case study filters">
              {caseFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={category === filter}
                  onClick={() => setCategory(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            {category === 'All' && (
              <CaseCard entry={visibleCases[0]} featured />
            )}
            <div className="case-grid">
              {(category === 'All' ? visibleCases.slice(1) : visibleCases).map(
                (entry) => (
                  <CaseCard key={entry.id} entry={entry} />
                ),
              )}
            </div>
          </div>
        </section>

        <section className="section" id="ai-lab" aria-labelledby="lab-title">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{profile.philosophy}</p>
                <h2 id="lab-title">AI Knowledge Lab</h2>
              </div>
              <p>
                Practical notes on what makes enterprise AI systems reliable and
                useful.
              </p>
            </div>
            <div className="filters" aria-label="AI Knowledge Lab filters">
              {noteFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={topic === filter}
                  onClick={() => setTopic(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            <div className="note-grid">
              {visibleNotes.map((entry, index) => (
                <article
                  className={index === 0 ? 'card note-feature' : 'card'}
                  key={entry.id}
                >
                  <p className="label">{entry.group}</p>
                  <h3>
                    <a href={articlePath(entry.id)}>{entry.title}</a>
                  </h3>
                  <p>{entry.summary}</p>
                  <a
                    className="text-link"
                    href={articlePath(entry.id)}
                    aria-label={'Read article: ' + entry.title}
                  >
                    Read article
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section alternate"
          id="career"
          aria-labelledby="career-title"
        >
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">LiSEC · Dubai and Austria</p>
                <h2 id="career-title">My journey</h2>
              </div>
              <p>
                From building industrial automation software to leading a
                cross-functional engineering team.
              </p>
            </div>
            <div className="career-grid">
              <div className="timeline">
                {career.map((item) => (
                  <article key={item.title}>
                    <p className="label">{item.period}</p>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.organization}</p>
                      <p>{item.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
              <aside className="card">
                <h3>Engineering practice</h3>
                <dl className="practice">
                  {practice.map(({ title, text }) => (
                    <div key={title}>
                      <dt>{title}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>
            <div id="certifications" className="education">
              <h2>Education and credentials</h2>
              <div className="credential-grid">
                {featuredCredentials.map(
                  ({ title, issuer, year, badge, verifyUrl }) => (
                    <article className="card credential" key={title}>
                      {badge && (
                        <img
                          src={badge}
                          loading="lazy"
                          alt=""
                          width="52"
                          height="52"
                        />
                      )}
                      <p className="label">
                        {issuer}
                        {year ? ' · ' + year : ''}
                      </p>
                      <h3>{title}</h3>
                      {verifyUrl && (
                        <a
                          className="text-link"
                          href={verifyUrl}
                          target="_blank"
                          rel="noopener"
                          aria-label={'View credential: ' + title}
                        >
                          View credential
                        </a>
                      )}
                    </article>
                  ),
                )}
              </div>
              <div className="education-grid">
                {education.map(({ label, title, text }) => (
                  <article className="card" key={label}>
                    <p className="label">{label}</p>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="section"
          id="testimonials"
          aria-labelledby="testimonials-title"
        >
          <div className="shell">
            <div className="section-heading">
              <h2 id="testimonials-title">Recommendations</h2>
            </div>
            <div className="recommendations">
              {TESTIMONIALS.filter(({ featured }) => featured).map((entry) => (
                <figure className="card" key={entry.id}>
                  <blockquote>{entry.content}</blockquote>
                  <figcaption>
                    {entry.name} · {entry.relationship.replace(/ \(.+\)$/, '')}
                  </figcaption>
                  <details>
                    <summary>Full recommendation</summary>
                    {entry.fullContent.split('\n\n').map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </details>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="shell contact-grid">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Let’s shape the future of engineering.</h2>
            <p>{profile.contact}</p>
          </div>
          <div className="actions">
            <a className="button" href={profile.email}>
              Email
            </a>
            <a className="button" href={profile.linkedin}>
              LinkedIn
            </a>
            <a className="button" href={profile.github}>
              GitHub
            </a>
            <a
              className="button"
              href={profile.resume}
              target="_blank"
              rel="noopener"
            >
              Résumé
            </a>
          </div>
        </div>
      </footer>

      <dialog ref={search} aria-labelledby="search-title">
        <div className="dialog-header">
          <h2 id="search-title">Search the portfolio</h2>
          <button
            className="button compact"
            type="button"
            onClick={() => search.current?.close()}
          >
            Close
          </button>
        </div>
        <label htmlFor="portfolio-search">
          Case study, AI topic or section
        </label>
        <input
          id="portfolio-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try leadership, harness or MCP"
          autoFocus
        />
        <ul className="search-results">
          {searchResults.map(({ href, title, summary }) => (
            <li key={href}>
              <a href={href} onClick={() => search.current?.close()}>
                <strong>{title}</strong>
                <span>{summary}</span>
              </a>
            </li>
          ))}
        </ul>
        {!searchResults.length && <p role="status">No matching results.</p>}
      </dialog>
      <dialog
        ref={details}
        aria-labelledby="case-title"
        onClose={() => {
          if (location.hash.startsWith('#case-'))
            history.replaceState(null, '', returnTo.current)
          setCaseId('')
        }}
      >
        {activeCase && (
          <>
            <div className="dialog-header">
              <p className="label">
                {activeCase.category} · {activeCase.status}
              </p>
              <button
                className="button compact"
                type="button"
                onClick={() => details.current?.close()}
              >
                Close
              </button>
            </div>
            <h2 id="case-title" tabIndex={-1}>
              {activeCase.title}
            </h2>
            <p>{activeCase.summary}</p>
            {[
              ['Business challenge', activeCase.challenge],
              ['My responsibility', activeCase.ownership],
              ['Strategy', activeCase.approach],
              ['Execution', activeCase.execution],
              ['Business impact', activeCase.outcome],
              ['Lessons learned', activeCase.lesson],
            ].map(([heading, copy]) => (
              <section className="case-detail" key={heading}>
                <h3>{heading}</h3>
                <p>{copy}</p>
              </section>
            ))}
            <ul className="tag-list">
              {activeCase.stack.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="related">
              {activeCase.related.map((target) => (
                <a key={target} className="text-link" href={targetLink(target)}>
                  {targetTitle(target)}
                </a>
              ))}
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
