import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const services = [
  {
    title: 'Production Pooling',
    description:
      'We aggregate mineral output from multiple miners into unified, high-volume lots that meet the demands of large-scale buyers and exporters.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <rect x="4" y="20" width="10" height="16" rx="2" stroke="#C17817" strokeWidth="2" fill="none" />
        <rect x="15" y="12" width="10" height="24" rx="2" stroke="#C17817" strokeWidth="2" fill="none" />
        <rect x="26" y="4" width="10" height="32" rx="2" stroke="#C17817" strokeWidth="2" fill="none" />
      </svg>
    ),
  },
  {
    title: 'Quality Standardization',
    description:
      'Our standardized grading systems and measurement protocols ensure consistent, reliable product quality that commands premium prices.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="14" stroke="#C17817" strokeWidth="2" fill="none" />
        <path d="M14 20L18 24L26 16" stroke="#C17817" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  {
    title: 'Market Access',
    description:
      'We negotiate directly with licensed exporters, refiners, and industrial buyers — eliminating middlemen and securing better terms for members.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M8 32L20 8L32 32H8Z" stroke="#C17817" strokeWidth="2" fill="none" />
        <circle cx="20" cy="26" r="2" fill="#C17817" />
        <line x1="20" y1="16" x2="20" y2="22" stroke="#C17817" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Training & Support',
    description:
      'From financial literacy to safety protocols and sustainable mining practices, we equip our members with the skills to thrive.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M20 6L6 14V20C6 29 12 35 20 37C28 35 34 29 34 20V14L20 6Z" stroke="#C17817" strokeWidth="2" fill="none" />
        <path d="M14 20L18 24L26 16" stroke="#C17817" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const cards = cardsRef.current

    if (!section || !cards) return

    const ctx = gsap.context(() => {
      // Cards stagger animation
      gsap.from(cards.children, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
          toggleActions: 'play none none none',
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{
        backgroundColor: '#E8E0D8',
        padding: '120px 24px',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="section-label" style={{ display: 'block', marginBottom: '16px' }}>
            WHAT WE DO
          </span>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px, 3.5vw, 48px)',
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: '-0.01em',
              color: '#1A1A1A',
            }}
          >
            Our Services
          </h2>
        </div>

        {/* Service Cards Grid */}
        <div
          ref={cardsRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '32px',
          }}
        >
          {services.map((service) => (
            <div
              key={service.title}
              style={{
                backgroundColor: '#F5F0EB',
                borderRadius: '8px',
                padding: '40px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                transition: 'transform 0.4s ease, box-shadow 0.4s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget
                el.style.transform = 'translateY(-8px)'
                el.style.boxShadow = '0 12px 40px rgba(0,0,0,0.12)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)'
              }}
            >
              <div style={{ marginBottom: '24px' }}>{service.icon}</div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '24px',
                  fontWeight: 600,
                  lineHeight: 1.3,
                  color: '#1A1A1A',
                  marginBottom: '12px',
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '16px',
                  fontWeight: 400,
                  lineHeight: 1.65,
                  color: '#4A4A4A',
                }}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
