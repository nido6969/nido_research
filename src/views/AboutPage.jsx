'use client';
import React from 'react';
import { Link } from '../lib/navigation';
import { MapPin, ExternalLink, Mail, Phone } from 'lucide-react';
import { ABOUT_DATA, INSTITUTION_INFO } from '../data/researchData';
import BorderGlow from '../components/BorderGlow';
import NidoLogo from '../components/NidoLogo';
import TrustBar from '../components/TrustBar';
import SEO from '../components/SEO';

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: '#FAF8F5', minHeight: '100vh', paddingTop: '1.5rem', paddingBottom: '4rem' }}>
      <SEO 
        title="About NIDO Research Institute | AMI Flagship Montessori in Hyderabad"
        description="Learn about NIDO Research Institute, our founding story at Nido Montessori Preschool Bachupally, our 6 guiding pedagogical principles, and our partnership with Blue Blocks School."
        keywords="About Nido Montessori, Nido Research Institute Background, Shobha Goyal, Bachupally Montessori Campus, AMI Montessori Principles, IMF Flagship School Hyderabad"
      />
      <div className="container-standard">
        
        {/* Breadcrumbs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#7E766D', marginBottom: '1.25rem' }}>
          <Link to="/" style={{ color: '#554F47', textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <span style={{ color: '#234338', fontWeight: 600 }}>About</span>
        </div>

        {/* Hero Header (Seamless, Transparent) */}
        <div style={{
          backgroundColor: 'transparent',
          border: 'none',
          boxShadow: 'none',
          padding: '0.5rem 0 1.5rem 0',
          marginBottom: '1.5rem'
        }}>
          <div style={{ marginBottom: '1.25rem' }}>
            <NidoLogo size="large" />
          </div>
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
            <span>{ABOUT_DATA.hero.eyebrow}</span>
          </div>
          <h1 style={{ fontFamily: "'Newsreader', serif", fontSize: 'clamp(2.2rem, 4vw, 3rem)', fontWeight: 700, color: '#234338', lineHeight: 1.2, margin: '0 0 0.5rem 0' }}>
            {ABOUT_DATA.hero.heading}
          </h1>
          <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#1A1714', marginBottom: '0.85rem' }}>
            {ABOUT_DATA.hero.subheading}
          </div>
          <p style={{ fontSize: '1rem', color: '#1A1714', maxWidth: '860px', lineHeight: 1.7, marginBottom: '1.25rem' }}>
            {ABOUT_DATA.hero.intro}
          </p>

          <div style={{ fontSize: '0.94rem', fontStyle: 'italic', color: '#C88528', backgroundColor: '#FAF3E2', borderLeft: '4px solid #C88528', padding: '0.85rem 1.25rem', borderRadius: '6px', display: 'inline-block' }}>
            "{ABOUT_DATA.hero.startingPoint}"
          </div>
        </div>

        {/* Our Story with BorderGlow */}
        <BorderGlow borderRadius={12} backgroundColor="#FFFFFF" colors={['#234338', '#DDBB7B', '#5A9B80']} style={{ marginBottom: '2rem' }}>
          <div className="card-pad-standard">
            <h2 style={{ fontFamily: "'Newsreader', serif", fontSize: 'clamp(1.4rem, 2.4vw, 1.75rem)', fontWeight: 600, color: '#234338', marginBottom: '0.75rem' }}>
              {ABOUT_DATA.ourStory.title}
            </h2>
            <p style={{ fontSize: '0.98rem', color: '#3A3631', lineHeight: 1.65, margin: 0 }}>
              {ABOUT_DATA.ourStory.content}
            </p>
          </div>
        </BorderGlow>

        {/* Why We Research with BorderGlow */}
        <BorderGlow borderRadius={12} backgroundColor="#FFFFFF" colors={['#234338', '#C99428', '#386684']} style={{ marginBottom: '2rem' }}>
          <div className="card-pad-standard">
            <h2 style={{ fontFamily: "'Newsreader', serif", fontSize: 'clamp(1.4rem, 2.4vw, 1.75rem)', fontWeight: 600, color: '#234338', marginBottom: '0.35rem' }}>
              {ABOUT_DATA.whyWeResearch.title}
            </h2>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C99428', marginBottom: '0.75rem' }}>
              {ABOUT_DATA.whyWeResearch.tagline}
            </div>
            <p style={{ fontSize: '0.98rem', color: '#3A3631', lineHeight: 1.65, margin: 0 }}>
              {ABOUT_DATA.whyWeResearch.content}
            </p>
          </div>
        </BorderGlow>

        {/* Highlighted Callout Card: Why Open-Science Preprints Matter */}
        <BorderGlow borderRadius={12} backgroundColor="#EEF4F0" colors={['#234338', '#5A713C', '#C88528']} style={{ marginBottom: '2rem' }}>
          <div
            className="card-pad-standard"
            style={{
              borderLeft: '4px solid #234338',
              borderRadius: '12px'
            }}
          >
            <h2 style={{ fontFamily: "'Newsreader', serif", fontSize: 'clamp(1.4rem, 2.4vw, 1.75rem)', fontWeight: 600, color: '#234338', marginBottom: '0.85rem' }}>
              Rooted in Open Science &amp; Academic Rigor
            </h2>
            <p style={{ fontSize: '0.98rem', color: '#1A1714', lineHeight: 1.7, marginBottom: '1.15rem', textAlign: 'left' }}>
              Unlike internal school blogs or unverified newsletters, NIDO's research outputs are deposited on{' '}
              <a
                href="https://osf.io/user/xwmpd"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontWeight: 700, color: '#234338', textDecoration: 'underline' }}
              >
                OSF (Open Science Framework), EdArXiv,
              </a>{' '}
              and{' '}
              <a
                href="https://zenodo.org/communities/nidomontessoripreschool/records?q=&l=list&p=1&s=10&sort=newest"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontWeight: 700, color: '#234338', textDecoration: 'underline' }}
              >
                Zenodo
              </a>
              —international open-science repositories used by universities and education researchers worldwide. Every paper undergoes moderation screening, receives a permanent DOI for academic citation, and remains openly verifiable—reflecting our commitment to transparent, evidence-based Montessori practice.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <a
                href="https://osf.io/user/xwmpd"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: '#234338',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #D6E4DB',
                  borderRadius: '8px',
                  padding: '0.4rem 0.8rem',
                  textDecoration: 'none'
                }}
              >
                <span>OSF &amp; EdArXiv Profile</span>
                <ExternalLink size={12} />
              </a>
              <a
                href="https://zenodo.org/communities/nidomontessoripreschool/records?q=&l=list&p=1&s=10&sort=newest"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: '#234338',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #D6E4DB',
                  borderRadius: '8px',
                  padding: '0.4rem 0.8rem',
                  textDecoration: 'none'
                }}
              >
                <span>Zenodo Repository</span>
                <ExternalLink size={12} />
              </a>
              <a
                href="https://orcid.org/0009-0002-8830-5476"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: '#234338',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #D6E4DB',
                  borderRadius: '8px',
                  padding: '0.4rem 0.8rem',
                  textDecoration: 'none'
                }}
              >
                <span>ORCID Registry</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </BorderGlow>

        {/* Our 6 Guiding Principles with BorderGlow */}
        <BorderGlow borderRadius={12} backgroundColor="#FFFFFF" colors={['#234338', '#DDBB7B', '#4D8A74']} style={{ marginBottom: '2rem' }}>
          <div className="card-pad-standard">
            <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C99428', marginBottom: '0.35rem' }}>
              CORE FOUNDATIONS
            </div>
            <h2 style={{ fontFamily: "'Newsreader', serif", fontSize: 'clamp(1.4rem, 2.4vw, 1.75rem)', fontWeight: 600, color: '#234338', marginBottom: '1.25rem' }}>
              Our 6 Guiding Principles
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.25rem' }}>
              {ABOUT_DATA.principles.map((pr, idx) => (
                <BorderGlow key={idx} borderRadius={8} backgroundColor="#FAF3E2" colors={['#234338', '#C99428', '#5A9B80']}>
                  <div style={{ padding: '1.25rem' }}>
                    <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#C99428', marginBottom: '0.25rem' }}>
                      PRINCIPLE {pr.number}
                    </div>
                    <h3 style={{ fontFamily: "'Newsreader', serif", fontSize: '1.15rem', fontWeight: 600, color: '#1A1714', marginBottom: '0.35rem' }}>
                      {pr.title}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: '#1A1714', lineHeight: 1.55, margin: 0 }}>
                      {pr.description.includes('BEING!') ? (
                        <>
                          {pr.description.replace('BEING!', '')}
                          <span style={{ color: '#C88528', fontWeight: 700 }}>BEING!</span>
                        </>
                      ) : (
                        pr.description
                      )}
                    </p>
                  </div>
                </BorderGlow>
              ))}
            </div>
          </div>
        </BorderGlow>

        {/* Our Relationship with Montessori with BorderGlow */}
        <BorderGlow borderRadius={12} backgroundColor="#FFFFFF" colors={['#234338', '#C99428', '#386684']} style={{ marginBottom: '2rem' }}>
          <div className="card-pad-standard">
            <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#234338', marginBottom: '0.35rem' }}>
              {ABOUT_DATA.relationshipWithMontessori.heading}
            </div>
            <h2 style={{ fontFamily: "'Newsreader', serif", fontSize: 'clamp(1.4rem, 2.4vw, 1.75rem)', fontWeight: 600, color: '#234338', marginBottom: '1rem' }}>
              {ABOUT_DATA.relationshipWithMontessori.title}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {ABOUT_DATA.relationshipWithMontessori.paragraphs.map((p, idx) => (
                <p key={idx} style={{ fontSize: '0.96rem', color: '#1A1714', lineHeight: 1.65, margin: 0 }}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </BorderGlow>

        {/* Contact & Inquiries Box with BorderGlow */}
        <BorderGlow
          borderRadius={12}
          backgroundColor="#234338"
          glowColor="42 80 80"
          glowRadius={36}
          colors={['#DDBB7B', '#2E6351', '#FFE39B']}
          fillOpacity={0.3}
        >
          <div className="card-pad-standard" style={{ color: '#FFFFFF' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#DDBB7B', marginBottom: '0.35rem' }}>
              CONTACT
            </div>
            <h2 style={{ fontFamily: "'Newsreader', serif", fontSize: 'clamp(1.4rem, 2.4vw, 1.75rem)', fontWeight: 600, color: '#FFFFFF', marginBottom: '0.5rem' }}>
              {ABOUT_DATA.contact.heading}
            </h2>
            <p style={{ fontSize: '0.94rem', color: '#D4E2DC', marginBottom: '1.5rem', maxWidth: '720px', lineHeight: 1.5 }}>
              {ABOUT_DATA.contact.subheading}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1.25rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#DDBB7B', fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  <MapPin size={15} />
                  <span>Visit</span>
                </div>
                <div style={{ fontSize: '0.9rem', color: '#FFFFFF', lineHeight: 1.45 }}>
                  {ABOUT_DATA.contact.visit}
                </div>
                <a
                  href={ABOUT_DATA.contact.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontSize: '0.82rem',
                    color: '#DDBB7B',
                    marginTop: '0.35rem',
                    textDecoration: 'none'
                  }}
                >
                  <span>View on Google Maps</span>
                  <ExternalLink size={12} />
                </a>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#DDBB7B', fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  <Mail size={15} />
                  <span>Email</span>
                </div>
                <a href={`mailto:${ABOUT_DATA.contact.email}`} style={{ fontSize: '0.9rem', color: '#FFFFFF', textDecoration: 'none' }}>
                  {ABOUT_DATA.contact.email}
                </a>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#DDBB7B', fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  <Phone size={15} />
                  <span>Phone / WhatsApp</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                  <a href={`tel:+91${ABOUT_DATA.contact.phone}`} style={{ fontSize: '0.9rem', color: '#FFFFFF', textDecoration: 'none' }}>
                    {ABOUT_DATA.contact.formattedPhone || `+91 ${ABOUT_DATA.contact.phone}`}
                  </a>
                  <a
                    href={ABOUT_DATA.contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    title="Chat on WhatsApp"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      color: '#25D366',
                      textDecoration: 'none'
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#DDBB7B', fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  <ExternalLink size={15} />
                  <span>Website</span>
                </div>
                <a href="https://www.nidomontessori.in/" target="_blank" rel="noreferrer" style={{ fontSize: '0.9rem', color: '#FFFFFF', textDecoration: 'none' }}>
                  nidomontessori.in ↗
                </a>
              </div>
            </div>
          </div>
        </BorderGlow>

      </div>

      <div style={{ marginTop: '3rem' }}>
        <TrustBar />
      </div>
    </div>
  );
}
