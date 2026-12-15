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
  <svg width="64" height="36" viewBox="0 0 112 40" fill="none" aria-hidden="true">
    <text
      x="2"
      y="27"
      fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
      fontWeight="700"
      fontSize="21"
      letterSpacing="0.5"
      fill="#554F47"
    >
      ORC
    </text>
    <text
      x="53"
      y="27"
      fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
      fontWeight="700"
      fontSize="21"
      fill="#5A713C"
    >
      ID
    </text>
    <circle cx="56" cy="9" r="3" fill="#5A713C" />
    <circle cx="94" cy="20" r="12" fill="#5A713C" />
    <circle cx="90.5" cy="14.2" r="1.4" fill="#FFFFFF" />
    <rect x="89.4" y="17.2" width="2.2" height="8.6" fill="#FFFFFF" />
    <path
      d="M93.8 17.2H97.2C100.3 17.2 102 19 102 21.5C102 24 100.2 25.8 97.1 25.8H93.8V17.2ZM95.9 19V24H97C98.9 24 99.8 23 99.8 21.5C99.8 20 98.9 19 97 19H95.9Z"
      fill="#FFFFFF"
    />
  </svg>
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

      <style>{`
        .open-science-strip-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        @media (max-width: 900px) {
          .open-science-strip-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
