import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const badges = [
  {
    label: 'Water Recycling',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path
          d="M16 4C16 4 8 14 8 19C8 23.4183 11.5817 27 16 27C20.4183 27 24 23.4183 24 19C24 14 16 4 16 4Z"
          stroke="#C17817"
          strokeWidth="2"
          fill="none"
        />
        <path d="M12 18C12 18 13.5 20 16 20C18.5 20 20 18 20 18" stroke="#C17817" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M20 12L24 12" stroke="#C17817" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M22 10L22 14" stroke="#C17817" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Progressive Rehabilitation',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M4 24L10 14L16 18L22 8L28 14" stroke="#C17817" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="22" cy="8" r="3" stroke="#C17817" strokeWidth="2" fill="none" />
      </svg>
    ),
  },
  {
    label: 'Mercury-Free Processing',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="10" stroke="#C17817" strokeWidth="2" fill="none" />
        <path d="M11 16H21" stroke="#C17817" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Community Reforestation',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4L8 16H12L6 24H14V28H18V24H26L20 16H24L16 4Z" stroke="#C17817" strokeWidth="2" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
]

export default function Sustainability() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const badgesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    const badgesEl = badgesRef.current

    if (!section || !content || !badgesEl) return

    const ctx = gsap.context(() => {
      gsap.from(content.children, {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
          toggleActions: 'play none none none',
        },
      })

      gsap.from(badgesEl.children, {
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: badgesEl,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="sustainability"
      ref={sectionRef}
      style={{
        backgroundColor: '#F5F0EB',
        padding: '120px 24px',
        position: 'relative',
        zIndex: 5,
        overflow: 'hidden',
      }}
    >
      {/* Background image with low opacity */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'url(/images/sustainability-rehab.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.06,
          zIndex: 0,
        }}
      />

      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
        }}
      >
        <div ref={contentRef}>
          <span className="section-label" style={{ display: 'block', marginBottom: '16px' }}>
            SUSTAINABILITY
          </span>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px, 3.5vw, 48px)',
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: '-0.01em',
              color: '#1A1A1A',
              marginBottom: '24px',
            }}
          >
            Mining Responsibly, Rehabilitating Generously
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '18px',
              fontWeight: 400,
              lineHeight: 1.65,
              color: '#4A4A4A',
              maxWidth: '700px',
              margin: '0 auto 64px',
            }}
          >
            We are committed to minimizing our environmental footprint through progressive
            rehabilitation, water recycling, and mercury-free processing techniques. Our goal
            is to leave the land better than we found it.
          </p>
        </div>

        {/* Sustainability Badges */}
        <div
          ref={badgesRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '32px',
            maxWidth: '700px',
            margin: '0 auto',
          }}
        >
          {badges.map((badge) => (
            <div
              key={badge.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  backgroundColor: '#E8E0D8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {badge.icon}
              </div>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '14px',
                  fontWeight: 500,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  color: '#4A4A4A',
                }}
              >
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
