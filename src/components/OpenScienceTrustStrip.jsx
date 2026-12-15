'use client';
import React from 'react';

const OsfLogo = () => (
  <svg width="42" height="42" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <circle cx="32" cy="11" r="5.5" fill="#234338" />
    <circle cx="46.8" cy="17.2" r="5.5" fill="#3B6958" />
    <circle cx="53" cy="32" r="5.5" fill="#234338" />
    <circle cx="46.8" cy="46.8" r="5.5" fill="#3B6958" />
    <circle cx="32" cy="53" r="5.5" fill="#234338" />
    <circle cx="17.2" cy="46.8" r="5.5" fill="#3B6958" />
    <circle cx="11" cy="32" r="5.5" fill="#234338" />
    <circle cx="17.2" cy="17.2" r="5.5" fill="#3B6958" />
  </svg>
);

const ZenodoLogo = () => (
  <svg width="42" height="42" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <rect x="6" y="6" width="52" height="52" rx="12" fill="#EEF4F0" stroke="#D6E4DB" strokeWidth="1.5" />
    <path
      d="M17 39C20.5 31.5 28 24.5 47 21C41 25.5 37.5 30.5 36.5 36.5C33.5 35.5 29.5 36 27 38.5C30 40.5 34.5 41 39 39.5C35.5 44 26 45.5 17 39Z"
      fill="#234338"
    />
    <path
      d="M21 43.5C27 45 34 44 39.5 41.5"
      stroke="#5A713C"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

const OrcidLogo = () => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }} aria-hidden="true">
    <span
      style={{
        fontFamily: "'Plus Jakarta Sans', Arial, sans-serif",
        fontWeight: 700,
        fontSize: '1.05rem',
        letterSpacing: '0.03em',
        color: '#554F47',
        lineHeight: 1,
      }}
    >
      ORC<span style={{ color: '#5A713C' }}>iD</span>
    </span>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="12" fill="#5A713C" />
      <circle cx="8.5" cy="6.2" r="1.4" fill="#FFFFFF" />
      <rect x="7.4" y="9.2" width="2.2" height="8.6" fill="#FFFFFF" />
      <path
        d="M11.8 9.2H15.2C18.3 9.2 20 11 20 13.5C20 16 18.2 17.8 15.1 17.8H11.8V9.2ZM13.9 11V16H15C16.9 16 17.8 15 17.8 13.5C17.8 12 16.9 11 15 11H13.9Z"
        fill="#FFFFFF"
      />
    </svg>
  </div>
);

const REPOSITORIES = [
  {
    id: 'osf-edarxiv',
    title: 'OSF (Open Science Framework) & EdArXiv',
    sublabel: 'Education Research Preprint Server',
    href: 'https://osf.io/user/xwmpd',
    logo: <OsfLogo />,
  },
  {
    id: 'zenodo',
    title: 'Zenodo (CERN)',
    sublabel: 'Open-Access Research Repository',
    href: 'https://zenodo.org/communities/nidomontessoripreschool/records?q=&l=list&p=1&s=10&sort=newest',
    logo: <ZenodoLogo />,
  },
  {
    id: 'orcid',
    title: 'ORCID',
    sublabel: 'Verified Researcher Registry (https://orcid.org)',
    href: 'https://orcid.org/0009-0002-8830-5476',
    logo: <OrcidLogo />,
  },
];

export default function OpenScienceTrustStrip() {
  return (
    <section
      aria-label="Open Science and Permanent Archiving"
      style={{
        backgroundColor: '#FAF3E2',
        borderTop: '1px solid #ECE7DF',
        borderBottom: '1px solid #ECE7DF',
        padding: '1.75rem 0',
      }}
    >
      <div className="container-standard">
        <div
          style={{
            fontSize: '0.74rem',
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#234338',
            marginBottom: '1rem',
          }}
        >
          OPEN SCIENCE &amp; PERMANENT ARCHIVING
        </div>

        <div className="open-science-strip-grid">
          {REPOSITORIES.map((repo) => (
            <a
              key={repo.id}
              href={repo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-lift"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.9rem',
                textDecoration: 'none',
                padding: '0.75rem 1rem',
                borderRadius: '10px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5DFD2',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                transition: 'all 0.2s ease',
                minWidth: 0,
              }}
            >
              <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>
                {repo.logo}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.28, minWidth: 0 }}>
                <span
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: '#1A1714',
                    letterSpacing: '0.01em',
                  }}
                >
                  {repo.title}
                </span>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 500,
                    color: '#5A713C',
                    marginTop: '0.2rem',
                    wordBreak: 'break-word',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {repo.sublabel}
                </span>
              </div>
            </a>
          ))}
        </div>

        <p
          style={{
            fontSize: '0.84rem',
            color: '#554F47',
            lineHeight: 1.55,
            margin: '1rem 0 0 0',
            textAlign: 'left',
          }}
        >
          All NIDO research papers undergo moderation screening and are permanently archived with Digital Object Identifiers (DOIs) on globally recognized open-science repositories—ensuring transparency, academic citability, and open access for educators and families worldwide.
        </p>
      </div>
    </section>
  );
}
