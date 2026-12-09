import Image from 'next/image';
import styles from './current-portfolio-server.module.css';

const portfolio = [
  {
    code: 'PS',
    name: 'Prudent Systems',
    category: 'Financial decision systems',
    question: 'How can financial teams evaluate complex decisions with greater confidence?',
    evidence: 'Financial models · scenario analysis · verifiable results',
    stage: 'In development · commercial validation',
    stageNote: 'Prudent Systems is being developed as the user-facing application for financial analysis and decision support, drawing on research and computation from COEUS and Endeavour. Product and commercial validation are underway.',
    surface: 'Financial modeling · scenario evaluation · decision workflows',
    href: 'https://prudent.systems/',
  },
  {
    code: 'WI',
    name: 'Waterline Intel',
    category: 'Freight intelligence',
    question: 'How can shippers understand and evaluate freight decisions more confidently?',
    evidence: 'Routes · market context · quotes',
    stage: 'Operating product',
    stageNote: 'Waterline focuses on Great Lakes freight decisions, gathering market evidence and offering decision-support tools. Commercial adoption and pricing remain active priorities.',
    surface: 'Route intelligence · vessel context · quote evaluation · freight research',
    href: 'https://waterlineintel.com/',
  },
  {
    code: 'CO',
    name: 'COEUS',
    category: 'AI software and engineering',
    question: 'How can AI tools make research and software development more capable and repeatable?',
    evidence: 'Local AI · knowledge workflows · code verification',
    stage: 'In development',
    stageNote: 'COEUS is our internal research and engineering program, developing and evaluating computational methods and software capabilities intended to support products including Prudent Systems and Endeavour. Autonomous execution and reliability remain engineering goals.',
    surface: 'Local AI · research workspace · engineering missions · verification',
    href: null,
  },
  {
    code: 'QA',
    name: 'Queenan Alpha',
    category: 'Quantitative software',
    question: 'How can market data and predictive models be evaluated in a rigorous software pipeline?',
    evidence: 'Market data · backtests · model evaluation',
    stage: 'Experimental',
    stageNote: 'Queenan Alpha develops market-data pipelines, predictive-model experiments, backtesting, fee-aware evaluation and risk-controlled execution components. Strategies are refined and assessed through ongoing research.',
    surface: 'Signal engineering · model testing · strategy backtests · risk tooling',
    href: null,
  },
  {
    code: 'EN',
    name: 'Project Endeavour',
    category: 'Financial computation and verification',
    question: 'How can complex financial computations be made more efficient and independently verifiable?',
    evidence: 'Computational research · reproducible verification',
    stage: 'Technical development',
    stageNote: 'Endeavour develops financial computation and verification technology, with a focus on reproducible results and computational efficiency. The goal is to support both Prudent Systems and standalone commercial technology offerings; validation continues.',
    surface: 'Financial computation · optimization · verification · developer integration',
    href: null,
  },
];

export default function CurrentPortfolioServer() {
  return (
    <section id="portfolio" className={styles.section} aria-labelledby="portfolio-title">
      <div className={styles.kicker}>04 / CURRENT INITIATIVES</div>
      <div className={styles.head}>
        <h2 id="portfolio-title">Current work. One operating discipline.</h2>
        <p>Our current development focus is financial decision systems and the underlying computational technology. Earlier initiatives remain part of our portfolio, with each described at its actual stage.</p>
      </div>

      <div className={styles.table}>
        {portfolio.map((company) => (
          <details className={styles.item} key={company.code}>
            <summary className={styles.row} aria-label={`${company.name} — expand project details`}>
              <div className={styles.code}>{company.code}</div>
              <div className={styles.company}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  {company.code === 'WI' ? (
                    <Image src="/waterline-mark.svg" alt="" width={34} height={34} style={{ flexShrink: 0 }} />
                  ) : null}
                  <div>
                    <strong>{company.name}</strong>
                    <span>{company.category}</span>
                  </div>
                </div>
              </div>
              <div className={styles.question}>{company.question}</div>
              <div className={styles.evidence}>
                <span>{company.evidence}</span>
                <small>{company.stage}</small>
              </div>
              <div className={styles.toggle} aria-hidden="true"><span>+</span></div>
            </summary>

            <div className={styles.expanded}>
              <div className={styles.detailBlock}>
                <span className={styles.detailLabel}>Operating view</span>
                <p>{company.stageNote}</p>
              </div>
              <div className={styles.detailBlock}>
                <span className={styles.detailLabel}>Current surface</span>
                <p>{company.surface}</p>
              </div>
              <div className={styles.detailAction}>
                {company.href ? <a href={company.href} target="_blank" rel="noreferrer">Open {company.name} <span aria-hidden="true">↗</span></a> : <span>Internal work — no public product page</span>}
              </div>
            </div>
          </details>
        ))}
      </div>

      <div className={styles.foot}>
        <p><b>Operating standard.</b> Source-backed evidence stays separate from modeled assumptions, products stay focused on a specific decision, and development follows usefulness rather than feature count.</p>
        <div><a href="/companies">Company profiles</a><a href="/research-standards">Research standards</a><a href="/operating-notes">Operating notes</a></div>
      </div>
    </section>
  );
}
