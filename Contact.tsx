import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const contactInfo = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#C17817" strokeWidth="2">
        <path d="M10 2C6.686 2 4 4.686 4 8C4 12.5 10 18 10 18C10 18 16 12.5 16 8C16 4.686 13.314 2 10 2Z" />
        <circle cx="10" cy="8" r="2" />
      </svg>
    ),
    text: 'Migori,South Nyanza, Kenya',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#C17817" strokeWidth="2">
        <rect x="2" y="4" width="16" height="12" rx="2" />
        <path d="M2 6L10 11L18 6" />
      </svg>
    ),
    text: 'info@depacom.co.ke',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#C17817" strokeWidth="2">
        <path d="M3 5C3 3.89543 3.89543 3 5 3H6.5L8 6H12L13.5 3H15C16.1046 3 17 3.89543 17 5V15C17 16.1046 16.1046 17 15 17H5C3.89543 17 3 16.1046 3 15V5Z" />
      </svg>
    ),
    text: '+260 211 XXX XXX',
  },
]

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const text = textRef.current
    const form = formRef.current

    if (!section || !text || !form) return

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

      gsap.from(form, {
        x: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 55%',
          toggleActions: 'play none none none',
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 16px',
    backgroundColor: '#F5F0EB',
    border: '1px solid #D4A574',
    borderRadius: '4px',
    fontFamily: "'Inter', sans-serif",
    fontSize: '16px',
    color: '#1A1A1A',
    outline: 'none',
    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        backgroundColor: '#E8E0D8',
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
          gap: '64px',
          alignItems: 'start',
        }}
        className="md:!grid-cols-2"
      >
        {/* Text Content */}
        <div ref={textRef}>
          <span className="section-label" style={{ display: 'block', marginBottom: '16px' }}>
            CONTACT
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
            Join the Cooperative Movement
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
            Whether you are a miner looking to pool resources, a buyer seeking ethical minerals,
            or a partner interested in sustainable mining — we would love to hear from you.
          </p>

          {/* Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {contactInfo.map((item) => (
              <div
                key={item.text}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: '#F5F0EB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '16px',
                    color: '#4A4A4A',
                  }}
                >
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          style={{
            backgroundColor: '#F5F0EB',
            padding: '40px',
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {submitted ? (
            <div
              style={{
                textAlign: 'center',
                padding: '40px 0',
              }}
            >
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  backgroundColor: '#C17817',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                }}
              >
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M6 14L12 20L22 8" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '24px',
                  fontWeight: 600,
                  color: '#1A1A1A',
                  marginBottom: '8px',
                }}
              >
                Message Sent!
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '16px',
                  color: '#4A4A4A',
                }}
              >
                Thank you for reaching out. We will get back to you soon.
              </p>
            </div>
          ) : (
            <>
              <input
                type="text"
                placeholder="Your Name"
                required
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = '#C17817'
                  e.target.style.boxShadow = '0 0 0 3px rgba(193, 120, 23, 0.15)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#D4A574'
                  e.target.style.boxShadow = 'none'
                }}
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = '#C17817'
                  e.target.style.boxShadow = '0 0 0 3px rgba(193, 120, 23, 0.15)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#D4A574'
                  e.target.style.boxShadow = 'none'
                }}
              />
              <select
                required
                style={{
                  ...inputStyle,
                  appearance: 'none',
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M3 5L6 8L9 5' stroke='%234A4A4A' stroke-width='1.5' fill='none'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 16px center',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#C17817'
                  e.target.style.boxShadow = '0 0 0 3px rgba(193, 120, 23, 0.15)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#D4A574'
                  e.target.style.boxShadow = 'none'
                }}
                defaultValue=""
              >
                <option value="" disabled>
                  Select Subject
                </option>
                <option value="membership">Membership</option>
                <option value="buying">Buying Minerals</option>
                <option value="partnership">Partnership</option>
                <option value="general">General Inquiry</option>
              </select>
              <textarea
                placeholder="Your Message"
                rows={5}
                required
                style={{
                  ...inputStyle,
                  resize: 'vertical',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#C17817'
                  e.target.style.boxShadow = '0 0 0 3px rgba(193, 120, 23, 0.15)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#D4A574'
                  e.target.style.boxShadow = 'none'
                }}
              />
              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '16px',
                  backgroundColor: '#C17817',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '4px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '16px',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'background-color 0.3s ease, transform 0.15s ease',
                }}
                onMouseEnter={(e) => {
                  ;(e.target as HTMLButtonElement).style.backgroundColor = '#A86512'
                }}
                onMouseLeave={(e) => {
                  ;(e.target as HTMLButtonElement).style.backgroundColor = '#C17817'
                }}
                onMouseDown={(e) => {
                  ;(e.target as HTMLButtonElement).style.transform = 'scale(0.98)'
                }}
                onMouseUp={(e) => {
                  ;(e.target as HTMLButtonElement).style.transform = 'scale(1)'
                }}
              >
                Send Message
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}
