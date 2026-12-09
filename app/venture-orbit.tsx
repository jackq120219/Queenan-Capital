'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import styles from './venture-orbit-v2.module.css';

type Venture = {
  key: 'prudent' | 'coeus' | 'endeavour' | 'waterline' | 'ownership';
  short: string;
  name: string;
  status: string;
  lead: string;
  type: string;
  focus: string;
  horizon: string;
  href: string;
  action: string;
  stage: 'operating' | 'development' | 'mandate';
};

const ventures: Venture[] = [
  {
    key: 'prudent',
    short: 'PS',
    name: 'Prudent Systems',
    status: 'In development',
    lead: 'A proposed Queenan Capital technology brand focused on examining financial calculations against explicit mathematical references. Endeavour is its first application.',
    type: 'Computational technology brand',
    focus: 'Financial applications',
    horizon: 'Build + validate',
    href: '/companies',
    action: 'Explore Prudent Systems',
    stage: 'development',
  },
  {
    key: 'coeus',
    short: 'CO',
    name: 'COEUS',
    status: 'In development',
    lead: 'Our internal research and engineering program, developing and evaluating technology intended to support Prudent Systems and Endeavour.',
    type: 'Research and engineering',
    focus: 'Local AI + engineering',
    horizon: 'Build + verify',
    href: '/companies',
    action: 'About COEUS',
    stage: 'development',
  },
  {
    key: 'endeavour',
    short: 'EN',
    name: 'Endeavour',
    status: 'Technical development',
    lead: 'The first application of Prudent Systems, a developing financial software assurance workbench for numerical reference comparison and exception reporting.',
    type: 'Computational technology',
    focus: 'Computation + verification',
    horizon: 'Research + validate',
    href: '/companies',
    action: 'About Endeavour',
    stage: 'development',
  },
  {
    key: 'waterline',
    short: 'WI',
    name: 'Waterline Intel',
    status: 'Operating product',
    lead: 'Our original freight intelligence product, helping shippers examine routes, market information and logistics decisions.',
    type: 'Freight intelligence',
    focus: 'Shipping decision support',
    horizon: 'Maintain + develop',
    href: 'https://waterlineintel.com/',
    action: 'Visit Waterline Intel',
    stage: 'operating',
  },
  {
    key: 'ownership',
    short: 'OWN',
    name: 'Long-term ownership',
    status: 'Open mandate',
    lead: 'Queenan Capital is interested in understandable businesses with useful products or services, repeat customers, sound economics, and a reason to own them for years rather than quarters.',
    type: 'Selective acquisition',
    focus: 'Operating businesses',
    horizon: 'Long-term ownership',
    href: 'mailto:contact@queenancapital.com?subject=Business%20Owner%20Inquiry',
    action: 'Start a conversation',
    stage: 'mandate',
  },
];

const companyVentures = ventures.filter((venture): venture is Venture & { key: Exclude<Venture['key'], 'ownership'> } => venture.key !== 'ownership');
const ownership = ventures.find((venture) => venture.key === 'ownership')!;

const paths: Record<Exclude<Venture['key'], 'ownership'>, string> = {
  prudent: 'M500 312 C430 240 320 170 240 162',
  coeus: 'M500 312 C570 240 680 170 760 162',
  endeavour: 'M500 312 C430 385 320 455 240 455',
  waterline: 'M500 312 C570 385 680 455 760 455',
};

const positions = {
  prudent: styles.prudentNode,
  coeus: styles.coeusNode,
  endeavour: styles.endeavourNode,
  waterline: styles.waterlineNode,
};

export default function VentureOrbit() {
  const pathname = usePathname();
  const [mount, setMount] = useState<HTMLElement | null>(null);
  const [activeKey, setActiveKey] = useState<Venture['key'] | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (pathname !== '/') return;
    const masthead = document.querySelector('.masthead');
    if (!masthead) return;
    const existing = document.querySelector<HTMLElement>('[data-venture-orbit-mount]');
    const node = existing || document.createElement('div');
    node.dataset.ventureOrbitMount = '1';
    if (!existing) masthead.insertAdjacentElement('afterend', node);
    setMount(node);
    return () => {
      if (!existing) node.remove();
      setMount(null);
    };
  }, [pathname]);

  const moveField = (event: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const y = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    stage.style.setProperty('--field-x', `${(x * 10).toFixed(2)}px`);
    stage.style.setProperty('--field-y', `${(y * 8).toFixed(2)}px`);
    stage.style.setProperty('--glow-x', `${((x + 0.5) * 100).toFixed(1)}%`);
    stage.style.setProperty('--glow-y', `${((y + 0.5) * 100).toFixed(1)}%`);
  };

  const resetField = () => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty('--field-x', '0px');
    stage.style.setProperty('--field-y', '0px');
    stage.style.setProperty('--glow-x', '50%');
    stage.style.setProperty('--glow-y', '50%');
  };

  if (pathname !== '/' || !mount) return null;
  const active = activeKey ? ventures.find((venture) => venture.key === activeKey) || null : null;

  return createPortal(
    <section id="operating-field" className={styles.section} aria-labelledby="venture-orbit-title">
      <div className={styles.head}>
        <div>
          <div className={styles.kicker}>Operating field / Queenan Capital</div>
          <div className={styles.signal}><i /> Financial technology · Research · Freight intelligence</div>
        </div>
        <div>
          <h2 id="venture-orbit-title">Built to move. <em>Built to compound.</em></h2>
          <p>
            Queenan Capital develops software and intelligence systems around decisions that matter, building shared technical capabilities alongside products and long-term ownership.
          </p>
        </div>
      </div>

      <div className={styles.fieldShell}>
        <div
          ref={stageRef}
          className={styles.stage}
          onPointerMove={moveField}
          onPointerLeave={resetField}
          aria-label="Interactive Queenan Capital initiatives"
        >
          <div className={styles.coordinates} aria-hidden="true"><span>Chicago / operating field</span><span>2026 / forward</span></div>

          <svg className={styles.flow} viewBox="0 0 1000 650" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="qc-live-v2" x1="0" x2="1">
                <stop offset="0" stopColor="#f0e7da" stopOpacity=".14" />
                <stop offset=".52" stopColor="#c99a66" stopOpacity=".95" />
                <stop offset="1" stopColor="#f0e7da" stopOpacity=".24" />
              </linearGradient>
            </defs>
            <path className={styles.fieldLine} d="M-40 467 C175 335 310 472 486 322 S786 105 1040 216" />
            <path className={styles.fieldLine} d="M-70 171 C186 292 320 92 500 326 S792 572 1060 416" />
            <path className={styles.fieldSoft} d="M32 628 C255 505 370 555 502 329 S786 28 985 64" />
            <ellipse className={styles.fieldSoft} cx="500" cy="326" rx="356" ry="260" />
            {companyVentures.map((venture) => (
              <g key={venture.key} className={activeKey === venture.key ? styles.pathActive : styles.pathDormant}>
                <path className={styles.livePath} d={paths[venture.key]} pathLength="100" />
                <circle className={styles.particle} r="3.4">
                  <animateMotion dur={venture.key === 'prudent' ? '6s' : venture.key === 'coeus' ? '6.8s' : '7.5s'} repeatCount="indefinite" path={paths[venture.key]} />
                </circle>
              </g>
            ))}
            <path className={styles.ownershipPath} d="M500 312 C510 410 490 505 500 572" />
            <path className={styles.ownershipTail} d="M500 572 C500 605 500 635 500 665" />
          </svg>

          <button type="button" className={styles.core} onClick={() => setActiveKey(null)} aria-label="Clear selected company">
            <div><strong>QC</strong><span>Queenan Capital</span><small>Holding company</small></div>
          </button>

          {companyVentures.map((venture, index) => (
            <div key={venture.key} className={`${styles.cluster} ${positions[venture.key]}`}>
              <button
                type="button"
                className={`${styles.node} ${activeKey === venture.key ? styles.nodeActive : ''}`}
                onClick={() => setActiveKey(venture.key)}
                aria-pressed={activeKey === venture.key}
                aria-label={`Explore ${venture.name}`}
              >
                <span className={styles.nodeIndex}>0{index + 1}</span>
                <strong>{venture.short}</strong>
                <span className={styles.nodeName}>{venture.name}</span>
                <small className={styles.status}>{venture.status}</small>
              </button>
            </div>
          ))}

          <button
            type="button"
            className={styles.ownershipSatellite}
            onClick={() => setActiveKey('ownership')}
            aria-pressed={activeKey === 'ownership'}
            aria-label="Explore long-term ownership mandate"
          >
            <strong>{ownership.short}</strong>
            <span>Long-term ownership</span>
            <small>{ownership.status}</small>
          </button>

          <div className={styles.legend} aria-hidden="true">
            <span><i className={styles.legendLive} /> Current initiative</span>
            <span><i className={styles.legendCapital} /> Capital connection</span>
            <span><i className={styles.legendOpen} /> Ownership path / open tail</span>
          </div>
        </div>

        {active && (
            <article className={styles.inspector} aria-live="polite">
              <div className={styles.inspectorTop}>
                <span className={styles.eyebrow}>{active.stage === 'mandate' ? 'Ownership mandate' : active.stage === 'development' ? 'Research and development' : 'Operating product'}</span>
                <button type="button" onClick={() => setActiveKey(null)} aria-label="Close details">×</button>
              </div>
              <h3>{active.name}</h3>
              <p>{active.lead}</p>
              <div className={styles.facts}>
                <div><span>Type</span><strong>{active.type}</strong></div>
                <div><span>Focus</span><strong>{active.focus}</strong></div>
                <div><span>Horizon</span><strong>{active.horizon}</strong></div>
              </div>
              <div className={styles.actions}>
                <a className={styles.primary} href={active.href} target={active.href.startsWith('http') ? '_blank' : undefined} rel={active.href.startsWith('http') ? 'noreferrer' : undefined}>{active.action} →</a>
              </div>
            </article>
          )}

      </div>

      <div className={styles.disclosure}>
        <span>OPERATING DISCIPLINE</span>
        <p>Prudent Systems is our proposed technology brand; Endeavour is its first application and COEUS is our internal research program. Waterline Intel remains an operating product; Queenan Alpha remains in the broader portfolio.</p>
      </div>
    </section>,
    mount,
  );
}
