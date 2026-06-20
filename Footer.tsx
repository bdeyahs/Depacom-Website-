interface FooterProps {
  onNavClick: (id: string) => void
}

const quickLinks = [
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Governance', id: 'governance' },
  { label: 'Sustainability', id: 'sustainability' },
  { label: 'Contact', id: 'contact' },
]

const socialIcons = [
  {
    name: 'Facebook',
    svg: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
        <path d="M9.001 1C4.584 1 1 4.584 1 9.001c0 3.99 2.924 7.298 6.75 7.906v-5.59H5.563V9.001h2.188V7.316c0-2.16 1.288-3.354 3.256-3.354.943 0 1.93.168 1.93.168v2.122h-1.087c-1.071 0-1.404.665-1.404 1.346v1.403h2.39l-.382 2.317h-2.008v5.59c3.826-.608 6.75-3.916 6.75-7.906C17.002 4.584 13.418 1 9.001 1z" />
      </svg>
    ),
  },
  {
    name: 'Twitter',
    svg: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
        <path d="M14.115 1h-2.725l-2.67 3.764L5.85 1H1l6.015 8.316L1.15 17h2.725l2.95-4.16L12.15 17H17l-6.24-8.626L14.115 1zm-1.8 14.3h-1.51L4.69 2.7h1.51l5.115 12.6z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    svg: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
        <path d="M16.667 0H1.333C.597 0 0 .597 0 1.333v15.334C0 17.403.597 18 1.333 18h15.334c.736 0 1.333-.597 1.333-1.333V1.333C18 .597 17.403 0 16.667 0zM5.333 14.667H2.667V6.667h2.666v8zM4 5.433a1.544 1.544 0 110-3.088 1.544 1.544 0 010 3.088zm11.667 9.234h-2.667V10.4c0-1.03-.02-2.357-1.436-2.357-1.437 0-1.657 1.122-1.657 2.28v4.344H7.333V6.667h2.557v1.18h.037c.356-.674 1.227-1.385 2.523-1.385 2.698 0 3.217 1.776 3.217 4.085v4.12z" />
      </svg>
    ),
  },
]

export default function Footer({ onNavClick }: FooterProps) {
  return (
    <footer
      style={{
        backgroundColor: '#1C1917',
        padding: '80px 24px 32px',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '48px',
          marginBottom: '48px',
        }}
      >
        {/* Logo & Tagline */}
        <div>
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '24px',
              fontWeight: 700,
              color: '#FFFFFF',
              marginBottom: '12px',
            }}
          >
            DEPACOM
          </div>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.6,
              marginBottom: '24px',
            }}
          >
            Mining Together, Growing Together
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            {socialIcons.map((icon) => (
              <a
                key={icon.name}
                href="#"
                aria-label={icon.name}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'rgba(255,255,255,0.5)',
                  transition: 'background-color 0.3s ease, color 0.3s ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget
                  el.style.backgroundColor = '#C17817'
                  el.style.color = '#FFFFFF'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget
                  el.style.backgroundColor = 'rgba(255,255,255,0.1)'
                  el.style.color = 'rgba(255,255,255,0.5)'
                }}
              >
                {icon.svg}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#FFFFFF',
              marginBottom: '20px',
            }}
          >
            Quick Links
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {quickLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavClick(link.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '14px',
                  color: 'rgba(255,255,255,0.5)',
                  textAlign: 'left',
                  padding: 0,
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  ;(e.target as HTMLButtonElement).style.color = '#C17817'
                }}
                onMouseLeave={(e) => {
                  ;(e.target as HTMLButtonElement).style.color = 'rgba(255,255,255,0.5)'
                }}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h4
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#FFFFFF',
              marginBottom: '20px',
            }}
          >
            Contact
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                color: 'rgba(255,255,255,0.5)',
              }}
            >
              Migori, South Nyanza Kenya
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                color: 'rgba(255,255,255,0.5)',
              }}
            >
              info@depacom.co.ke
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                color: 'rgba(255,255,255,0.5)',
              }}
            >
              +260 211 XXX XXX
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          paddingTop: '24px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '12px',
            color: 'rgba(255,255,255,0.3)',
          }}
        >
          &copy; 2025 Depacom Mining & Marketing Cooperative Society. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
