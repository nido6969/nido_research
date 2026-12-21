'use client';
import React from 'react';
import { Link, useNavigate } from '../lib/navigation';
import { ArrowRight } from 'lucide-react';
import { FEATURED_STUDIES, PUBLICATIONS_DATA } from '../data/researchData';
import BorderGlow from '../components/BorderGlow';
import TrustBar from '../components/TrustBar';
import SEO from '../components/SEO';

function normalizeKey(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&#038;|&amp;/g, '&')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '');
}

function isSamePublication(a, b) {
  const aKeys = [a.slug, a.id].filter(Boolean).map((key) => String(key).toLowerCase());
  const bKeys = [b.slug, b.id].filter(Boolean).map((key) => String(key).toLowerCase());
  if (aKeys.some((key) => bKeys.includes(key))) return true;
  const aTitle = normalizeKey(a.title);
  const bTitle = normalizeKey(b.title);
  return aTitle.length > 12 && aTitle === bTitle;
}

export default function PublicationsPage({ cmsStudies = [] }) {
  const navigate = useNavigate();
  const extraCmsStudies = (Array.isArray(cmsStudies) ? cmsStudies : []).filter(
    (study) => !FEATURED_STUDIES.some((featured) => isSamePublication(study, featured)),
  );
  const catalog = [...FEATURED_STUDIES, ...extraCmsStudies];

  return (
    <div style={{ backgroundColor: '#FAF8F5', minHeight: '100vh', paddingTop: '1.5rem', paddingBottom: '4rem' }}>
      <SEO 
        title="Montessori Publications & Longitudinal Research Papers"
        description="Browse peer-reviewed early childhood observational research, empirical monographs, and the Founding Case Study of Nido Montessori Preschool Bachupally."
        keywords="Montessori Publications, Early Childhood Research Papers, Montessori Case Study Hyderabad, Shobha Goyal Research, Child Development Studies, Open Access Montessori Journal"
      />
      <div className="container-standard">
        
        {/* Breadcrumbs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#7E766D', marginBottom: '1.25rem' }}>
          <Link to="/" style={{ color: '#554F47', textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <span style={{ color: '#234338', fontWeight: 600 }}>Publications</span>
        </div>

        {/* Hero Header (Seamless, Transparent) */}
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

        {/* Featured Research Studies Catalog */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ fontFamily: "'Newsreader', serif", fontSize: 'clamp(1.4rem, 2.4vw, 1.75rem)', fontWeight: 600, color: '#234338' }}>
              Featured Publications
            </h2>
            <span style={{ fontSize: '0.82rem', color: '#7E766D' }}>
              Showing {catalog.length} Publications
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.25rem' }}>
            {catalog.map((study, index) => {
              const isOriginal = index === 0 || study.id === 'study-founding-case-study';
              const isExternalPreprint = Boolean(study.isPublishedPreprint && study.externalUrl);
              const isCmsStudy = Boolean(study.fromCms);
              const isClickable = isOriginal || isExternalPreprint || isCmsStudy;
              const cleanedStatus = study.status
                ? study.status.replace(/\bpublished\b/gi, '').replace(/\s+/g, ' ').trim()
                : '';
              const handleStudyClick = () => {
                if (isExternalPreprint) {
                  window.open(study.externalUrl, '_blank', 'noopener,noreferrer');
                } else {
                  navigate(`/research-studies/${study.slug}`);
                }
              };

              return (
                <BorderGlow
                  key={study.id}
                  borderRadius={12}
                  backgroundColor="#FFFFFF"
                  edgeSensitivity={28}
                  glowRadius={30}
                  colors={['#234338', '#DDBB7B', '#4D8A74']}
                  className={`study-card ${isClickable ? 'hover-lift' : ''}`}
                  onClick={isClickable ? handleStudyClick : undefined}
                  style={{ cursor: isClickable ? 'pointer' : 'default' }}
                >
                  <div 
                    style={{
                      cursor: isClickable ? 'pointer' : 'default',
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%'
                    }}
                  >
                    {/* Photo */}
                    <div style={{ height: '165px', position: 'relative', overflow: 'hidden', backgroundColor: '#EDE8DE', borderRadius: '12px 12px 0 0' }}>
                      <img 
                        src={study.image} 
                        alt={study.title}
                        width={360}
                        height={165}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <span style={{
                        position: 'absolute',
                        top: '0.75rem',
                        left: '0.75rem',
                        backgroundColor: isExternalPreprint ? '#234338' : '#FFFFFF',
                        color: isExternalPreprint ? '#FFFFFF' : '#1A1714',
                        border: isExternalPreprint ? '1px solid #C88528' : 'none',
                        fontSize: '0.62rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.12)'
                      }}>
                        {study.badge || 'PUBLISHED'}
                      </span>
                    </div>

                    {/* Content */}
                    <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                      <div style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', color: isExternalPreprint ? '#234338' : '#C99428', marginBottom: '0.35rem' }}>
                        {study.metaLine || (isExternalPreprint ? study.date : [cleanedStatus, study.date].filter(Boolean).join(' | '))}
                      </div>
                      <h3 style={{ fontFamily: "'Newsreader', serif", fontSize: '1.15rem', fontWeight: 600, color: '#1A1714', lineHeight: 1.3, marginBottom: study.authorLine ? '0.35rem' : '0.5rem' }}>
                        {study.title}
                      </h3>
                      {study.authorLine && (
                        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#C88528', marginBottom: '0.5rem' }}>
                          {study.authorLine}
                        </div>
                      )}
                      <p style={{ fontSize: '0.84rem', color: '#5C564E', lineHeight: 1.5, marginBottom: '1rem', flex: 1 }}>
                        {study.summary}
                      </p>
                      {isExternalPreprint ? (
                        <a
                          href={study.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.84rem', fontWeight: 700, color: '#234338', textDecoration: 'none' }}
                        >
                          <span>{study.externalButtonLabel || 'Read Preprint on OSF ↗'}</span>
                        </a>
                      ) : isOriginal || isCmsStudy ? (
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.84rem', fontWeight: 600, color: '#234338' }}>
                          <span>Read Publication</span>
                          <ArrowRight size={13} />
                        </div>
                      ) : (
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontSize: '0.82rem',
                            fontWeight: 600,
                            color: '#8C857B',
                            userSelect: 'none'
                          }}
                        >
                          <span>{study.inProgressLabel || 'Study in Progress'}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </BorderGlow>
              );
            })}
          </div>
        </div>

        {/* Academic Preprint Citation Entry */}
        <BorderGlow borderRadius={12} backgroundColor="#FFFFFF" colors={['#234338', '#C88528', '#5A9B80']} style={{ marginBottom: '2.5rem' }}>
          <div className="card-pad-standard">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                backgroundColor: '#234338',
                color: '#FFFFFF',
                border: '1px solid #C88528',
                padding: '0.24rem 0.65rem',
                borderRadius: '4px'
              }}>
                PUBLISHED PREPRINT
              </span>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#234338' }}>
                NOVEMBER 2026 · EDARXIV / OSF
              </span>
            </div>

            <h3 style={{ fontFamily: "'Newsreader', serif", fontSize: '1.25rem', fontWeight: 600, color: '#1A1714', lineHeight: 1.35, marginBottom: '0.65rem' }}>
              Functional Daily Protocols in Hyderabad Montessori Preschools: A Comparative Review of Website-Published Schedules and Routines (Ages 14 Months–6 Years)
            </h3>

            <div style={{
              backgroundColor: '#FAF3E2',
              border: '1px solid #E5DFD2',
              borderLeft: '4px solid #234338',
              borderRadius: '6px',
              padding: '0.95rem 1.15rem',
              fontSize: '0.92rem',
              color: '#1A1714',
              lineHeight: 1.6,
              marginBottom: '0.9rem'
            }}>
              <strong>Citation:</strong>{' '}
              Goyal, S. (2026). Functional Daily Protocols in Hyderabad Montessori Preschools: A Comparative Review of Website-Published Schedules and Routines (Ages 14 Months–6 Years). EdArXiv / OSF Preprints.{' '}
              <a
                href="https://doi.org/10.35542/osf.io/3e95a_v1"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#234338', fontWeight: 600, textDecoration: 'underline', overflowWrap: 'anywhere', wordBreak: 'break-word' }}
              >
                https://doi.org/10.35542/osf.io/3e95a_v1
              </a>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ fontSize: '0.86rem', color: '#554F47', minWidth: 0 }}>
                <strong style={{ color: '#1A1714' }}>Author ORCID:</strong>{' '}
                <a
                  href="https://orcid.org/0009-0002-8830-5476"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#234338', fontWeight: 600, textDecoration: 'underline', overflowWrap: 'anywhere', wordBreak: 'break-word' }}
                >
                  https://orcid.org/0009-0002-8830-5476
                </a>
              </div>

              <a
                href="https://doi.org/10.35542/osf.io/3e95a_v1"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  backgroundColor: '#234338',
                  color: '#FFFFFF',
                  padding: '0.55rem 1.1rem',
                  borderRadius: '6px',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  border: '1px solid #C88528'
                }}
              >
                <span>View Full Preprint (OSF) ↗</span>
              </a>
            </div>
          </div>
        </BorderGlow>

        {/* 5 Publication Categories */}
        <BorderGlow borderRadius={12} backgroundColor="#FFFFFF" colors={['#234338', '#C99428', '#386684']} style={{ marginBottom: '2rem' }}>
          <div className="card-pad-standard">
            <h2 style={{ fontFamily: "'Newsreader', serif", fontSize: 'clamp(1.4rem, 2.2vw, 1.65rem)', fontWeight: 600, color: '#234338', marginBottom: '1.25rem' }}>
              Publication Categories
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1rem' }}>
              {PUBLICATIONS_DATA.categories.map((cat, idx) => (
                <BorderGlow key={idx} borderRadius={8} backgroundColor="#FAF3E2" colors={['#234338', '#DDBB7B', '#5A9B80']}>
                  <div style={{ padding: '1rem' }}>
                    <h4 style={{ fontFamily: "'Newsreader', serif", fontSize: '1.05rem', fontWeight: 600, color: '#1A1714', marginBottom: '0.3rem' }}>
                      {cat.title}
                    </h4>
                    <p style={{ fontSize: '0.82rem', color: '#5C564E', lineHeight: 1.45, margin: 0 }}>
                      {cat.description}
                    </p>
                  </div>
                </BorderGlow>
              ))}
            </div>
          </div>
        </BorderGlow>

        {/* Note About Publications */}
        <div style={{
          backgroundColor: '#FAF8F5',
          borderRadius: '12px',
          border: '1px solid #E5DFD2',
          borderLeft: '4px solid #C88528',
          padding: '1.5rem 1.85rem',
          marginBottom: '2rem'
        }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#234338', marginBottom: '0.35rem' }}>
            {PUBLICATIONS_DATA.note.title}
          </div>
          <h3 style={{
            fontFamily: "'Newsreader', serif",
            fontSize: '1.25rem',
            fontStyle: 'italic',
            fontWeight: 600,
            color: '#C88528',
            marginBottom: '0.65rem'
          }}>
            "{PUBLICATIONS_DATA.note.heading}"
          </h3>
          <p style={{ fontSize: '0.92rem', color: '#1A1714', lineHeight: 1.65, margin: 0 }}>
            {PUBLICATIONS_DATA.note.text}
          </p>
        </div>

      </div>

      <div style={{ marginTop: '3rem' }}>
        <TrustBar />
      </div>
    </div>
  );
}
