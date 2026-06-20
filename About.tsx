import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const stats = [
  { number: '500+', label: 'Member Miners' },
  { number: '12', label: 'Mineral Types' },
  { number: '3', label: 'Export Markets' },
]

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const text = textRef.current
    const image = imageRef.current
    const statsEl = statsRef.current

    if (!section || !text || !image || !statsEl) return

    const ctx = gsap.context(() => {
      // Text fade in
      gsap.from(text.children, {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          end: 'top 30%',
          toggleActions: 'play none none none',
        },
      })

      // Image slide in
      gsap.from(image, {
        x: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
          toggleActions: 'play none none none',
        },
      })

      // Stats counter animation
      gsap.from(statsEl.children, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: statsEl,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        backgroundColor: '#F5F0EB',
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
        {/* Text Content */}
        <div ref={textRef} style={{ order: 1 }}>
          <span className="section-label" style={{ display: 'block', marginBottom: '16px' }}>
            ABOUT US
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
            A Cooperative Built on Trust, Transparency, and Shared Prosperity
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '18px',
              fontWeight: 400,
              lineHeight: 1.65,
              color: '#4A4A4A',
              marginBottom: '48px',
            }}
          >
            Depacom Mining and Marketing Cooperative Society brings together artisanal and
            small-scale miners to create a unified force in the market. Through collective action,
            we transform fragmented production into consolidated strength — negotiating better
            prices, accessing formal markets, and ensuring fair profit distribution to all members. Our 
            Our mission is to help transform Kenya's mining sector into a major driver of           national economic growth by promoting responsible, innovative, and inclusive mining practices. 
            We seek to support strategic initiatives that can significantly increase the sector's contribution to Kenya's economy while creating sustainable opportunities for investors, communities, and future generations.

            Our Key Focus Areas

Policy and Regulatory Reform – Promote transparent policies and efficient licensing systems that encourage investment and responsible mining.

Infrastructure Development – Advocate for improved transport networks, reliable energy, and essential infrastructure that supports mining operations.

Technology and Skills Development – Encourage the adoption of modern mining technologies while building the capacity of local professionals through training.

Community Partnership and Inclusion – Foster meaningful engagement with mining communities, ensuring shared benefits through partnerships and social investment.

Access to Finance and Investment – Support financial solutions, incentives, and investment opportunities that empower both small-scale and large-scale mining enterprises.

Sustainable and Responsible Mining – Promote environmentally responsible mining practices, rehabilitation of mined areas, and compliance with international standards.

Mineral Exploration and Diversification – Encourage geological exploration, value addition, and strategic partnerships to unlock Kenya's diverse mineral potential.


Our Vision is to see Kenya become a globally competitive mining destination where responsible resource development creates prosperity, protects the environment, and improves the livelihoods of all stakeholders.
          </p>

          {/* Stats */}
          <div
            ref={statsRef}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '24px',
            }}
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '48px',
                    fontWeight: 700,
                    color: '#C17817',
                    lineHeight: 1,
                    marginBottom: '8px',
                  }}
                >
                  {stat.number}
                </div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    fontWeight: 500,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: '#4A4A4A',
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div
          ref={imageRef}
          style={{
            order: 2,
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: '0 8px 40px rgba(0,0,0,0.1)',
          }}
        >
          <img
            src="/images/about-cooperative.jpg"
            alt="Depacom cooperative miners working together"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
            }}
          />
        </div>
      </div>
    </section>
  )
}
