import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const pillars = [
  {
    title: 'Democratic Structure',
    description:
      'One member, one vote. All leadership positions are elected with term limits and gender-balanced representation.',
  },
  {
    title: 'Transparent Finances',
    description:
      'Monthly public cash counts, three-signature money control, and open access to all financial records.',
  },
  {
    title: 'Fair Profit Sharing',
    description:
      'Revenue distributed based on contributed volume and quality, with 30% shared, 30% reinvested, 30% saved, and 10% for environmental rehabilitation.',
  },
]

export default function Governance() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const pillarsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const text = textRef.current
    const image = imageRef.current
    const pillarsEl = pillarsRef.current

    if (!section || !text || !image || !pillarsEl) return

    const ctx = gsap.context(() => {
      gsap.from(text.children, {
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

      gsap.from(image, {
        x: -60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 55%',
          toggleActions: 'play none none none',
        },
      })

      gsap.from(pillarsEl.children, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: pillarsEl,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="governance"
      ref={sectionRef}
      style={{
        backgroundColor: '#1C1917',
        padding: '120px 24px',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '48px',
          alignItems: 'center',
        }}
        className="md:!grid-cols-2"
      >
        {/* Image */}
        <div
          ref={imageRef}
          style={{
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: '0 8px 40px rgba(0,0,0,0.3)',
            order: 2,
          }}
          className="md:!order-1"
        >
          <img
            src="/images/governance-meeting.jpg"
            alt="Cooperative governance meeting"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
            }}
          />
        </div>

        {/* Text Content */}
        <div ref={textRef} style={{ order: 1 }} className="md:!order-2">
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              fontWeight: 500,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#D4A574',
              display: 'block',
              marginBottom: '16px',
            }}
          >
            GOVERNANCE
          </span>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px, 3.5vw, 48px)',
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: '-0.01em',
              color: '#FFFFFF',
              marginBottom: '24px',
            }}
          >
            Transparent Governance for Sustainable Growth
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '18px',
              fontWeight: 400,
              lineHeight: 1.65,
              color: 'rgba(255,255,255,0.75)',
              marginBottom: '48px',
            }}
          >
            Our cooperative operates on principles of open books, democratic decision-making,
            and accountable leadership. Every member has a voice in major decisions, and our
            financial records are publicly displayed and regularly audited.
          </p>

          {/* Governance Pillars */}
          <div ref={pillarsRef} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                style={{
                  borderTop: '2px solid #C17817',
                  padding: '24px 0 0',
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '22px',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    marginBottom: '8px',
                  }}
                >
                  {pillar.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '16px',
                    fontWeight: 400,
                    lineHeight: 1.65,
                    color: 'rgba(255,255,255,0.65)',
                  }}
                >
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
