'use client';
import React from 'react';
import { Link } from '../lib/navigation';
import { PUBLICATIONS_DATA, ZENODO_PUBLICATIONS } from '../data/researchData';
import TrustBar from '../components/TrustBar';
import SEO from '../components/SEO';

const ZENODO_COMMUNITY_URL = 'https://zenodo.org/communities/nidomontessoripreschool/records';

export default function PublicationsPage() {
  return (
    <div style={{ backgroundColor: '#FAF8F5', minHeight: '100vh', paddingTop: '1.5rem', paddingBottom: '4rem' }}>
      <SEO
        title="Montessori Publications & Longitudinal Research Papers"
        description="Browse peer-reviewed early childhood observational research, preprints, and the Founding Case Study of Nido Montessori Preschool Bachupally."
        keywords="Montessori Publications, Early Childhood Research Papers, Montessori Case Study Hyderabad, Shobha Goyal Research, Child Development Studies, Open Access Montessori Journal"
      />
      <div className="container-standard">

        {/* Breadcrumbs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#7E766D', marginBottom: '1.25rem' }}>
          <Link to="/" style={{ color: '#554F47', textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <span style={{ color: '#234338', fontWeight: 600 }}>Publications</span>
        </div>

        {/* Hero Header */}
        <div style={{
          backgroundColor: 'transparent',
          border: 'none',
          boxShadow: 'none',
          padding: '0.5rem 0 1.5rem 0',
          marginBottom: '1.5rem'
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#234338',
            backgroundColor: '#EEF4F0',
            padding: '0.3rem 0.75rem',
            borderRadius: '9999px',
            border: '1px solid #D6E4DB',
            marginBottom: '0.75rem'
          }}>
            <span>{PUBLICATIONS_DATA.hero.eyebrow}</span>
          </div>
          <h1 style={{ fontFamily: "'Newsreader', serif", fontSize: 'clamp(2.2rem, 4vw, 3rem)', fontWeight: 700, color: '#234338', lineHeight: 1.2, margin: '0 0 1rem 0' }}>
            {PUBLICATIONS_DATA.hero.heading}
          </h1>
          <p style={{ fontSize: '1rem', color: '#1A1714', maxWidth: '860px', lineHeight: 1.7, marginBottom: '1.25rem' }}>
            {PUBLICATIONS_DATA.hero.intro}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem' }}>
            {PUBLICATIONS_DATA.hero.bullets.map((b, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.94rem', color: '#1A1714' }}>
                <span style={{ color: '#234338', fontWeight: 700 }}>•</span>
                <span>{b}</span>
              </div>
            ))}
          </div>

          <div style={{ fontSize: '0.95rem', fontStyle: 'italic', color: '#C88528', fontWeight: 500 }}>
            {PUBLICATIONS_DATA.hero.closing}
          </div>
        </div>

        {/* Clean Publications List (No Boxes or Cards) */}
        <section aria-label="Published Research Papers" style={{ maxWidth: '880px', marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            <h2 style={{ fontFamily: "'Newsreader', serif", fontSize: 'clamp(1.4rem, 2.4vw, 1.75rem)', fontWeight: 600, color: '#234338', margin: 0 }}>
              Published Papers &amp; Preprints
            </h2>
            <span style={{ fontSize: '0.84rem', color: '#7E766D' }}>
              {ZENODO_PUBLICATIONS.length} Published Preprints
            </span>
          </div>

          <div>
            {ZENODO_PUBLICATIONS.map((paper, index) => (
              <article
                key={paper.doi}
                style={{
                  padding: '1.35rem 0',
                  borderTop: index === 0 ? '1px solid #E5DFD2' : 'none',
                  borderBottom: '1px solid #E5DFD2'
                }}
              >
                {/* Line 1: Bold title link */}
                <h3 style={{
                  fontFamily: "'Newsreader', Georgia, serif",
                  fontSize: 'clamp(1.08rem, 2vw, 1.24rem)',
                  fontWeight: 700,
                  lineHeight: 1.38,
                  margin: '0 0 0.45rem 0'
                }}>
                  <a
                    href={paper.titleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#1A1714',
                      textDecoration: 'none'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#234338';
                      e.currentTarget.style.textDecoration = 'underline';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#1A1714';
                      e.currentTarget.style.textDecoration = 'none';
                    }}
                  >
                    {paper.title}
                  </a>
                </h3>

                {/* Line 2: Authors · month and year · Preprint */}
                <div style={{
                  fontSize: '0.92rem',
                  color: '#3A3631',
                  lineHeight: 1.5,
                  marginBottom: '0.45rem'
                }}>
                  {paper.authors} · {paper.date} · Preprint
                </div>

                {/* Line 3: Available on: Zenodo (+ optional highlighted Also on ... pill) */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '0.4rem 0.55rem',
                  fontSize: '0.9rem',
                  color: '#3A3631',
                  lineHeight: 1.5,
                  marginBottom: '0.35rem'
                }}>
                  <span>
                    Available on:{' '}
                    <a
                      href={paper.zenodoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: '#234338',
                        fontWeight: 600,
                        textDecoration: 'underline',
                        textUnderlineOffset: '3px'
                      }}
                    >
                      Zenodo
                    </a>
                  </span>

                  {paper.alsoOn && (
                    <>
                      <span aria-hidden="true" style={{ color: '#7E766D' }}>·</span>
                      <a
                        href={paper.alsoOn.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          backgroundColor: '#F3D999',
                          color: '#1A1714',
                          border: '1px solid #C88528',
                          borderRadius: '9999px',
                          padding: '0.18rem 0.65rem',
                          fontSize: '0.76rem',
                          fontWeight: 700,
                          lineHeight: 1.35,
                          textDecoration: 'none',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        {paper.alsoOn.label}
                      </a>
                    </>
                  )}
                </div>

                {/* Line 4: Full DOI in small grey text */}
                <div style={{
                  fontSize: '0.8rem',
                  color: '#7E766D',
                  lineHeight: 1.45,
                  overflowWrap: 'anywhere',
                  wordBreak: 'break-word'
                }}>
                  DOI: {paper.doi}
                </div>
              </article>
            ))}
          </div>

          {/* Bottom link under the list */}
          <div style={{ marginTop: '1.5rem', fontSize: '0.94rem' }}>
            <a
              href={ZENODO_COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#234338',
                fontWeight: 600,
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
                overflowWrap: 'anywhere'
              }}
            >
              See all our records on Zenodo →
            </a>
          </div>
        </section>

      </div>

      <div style={{ marginTop: '3rem' }}>
        <TrustBar />
      </div>
    </div>
  );
}
