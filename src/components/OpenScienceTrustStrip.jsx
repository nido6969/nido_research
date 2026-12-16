'use client';
import React from 'react';

const REPOSITORIES = [
  {
    id: 'osf-edarxiv',
    title: 'OSF (Open Science Framework) & EdArXiv',
    sublabel: 'Education Research Preprint Server',
    href: 'https://osf.io/user/xwmpd',
    logoSrc: '/images/osf-logo.svg',
    logoAlt: 'OSF (Open Science Framework) Official Logo',
    logoStyle: { height: '38px', width: '38px', objectFit: 'contain', display: 'block' },
  },
  {
    id: 'zenodo',
    title: 'Zenodo (CERN)',
    sublabel: 'Open-Access Research Repository',
    href: 'https://zenodo.org/communities/nidomontessoripreschool/records?q=&l=list&p=1&s=10&sort=newest',
    logoSrc: '/images/zenodo-logo.svg',
    logoAlt: 'Zenodo Official Logo',
    logoStyle: { height: '30px', width: 'auto', maxWidth: '84px', objectFit: 'contain', display: 'block' },
  },
  {
    id: 'orcid',
    title: 'ORCID',
    sublabel: 'Verified Researcher Registry (https://orcid.org)',
    href: 'https://orcid.org/0009-0002-8830-5476',
    logoSrc: '/images/orcid-logo.svg',
    logoAlt: 'ORCID Official Logo',
    logoStyle: { height: '26px', width: 'auto', maxWidth: '80px', objectFit: 'contain', display: 'block' },
  },
  {
    id: 'ssrn',
    title: 'SSRN (Social Science Research Network)',
    sublabel: 'Elsevier Open-Access Research Repository',
    href: 'https://dx.doi.org/10.2139/ssrn.7773600',
    logoSrc: '/images/ssrn-logo.svg',
    logoAlt: 'SSRN Official Logo',
    logoStyle: { height: '26px', width: 'auto', maxWidth: '72px', objectFit: 'contain', display: 'block' },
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
                gap: '0.85rem',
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
                <img
                  src={repo.logoSrc}
                  alt={repo.logoAlt}
                  style={repo.logoStyle}
                />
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
