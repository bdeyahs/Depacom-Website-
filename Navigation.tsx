import { useState, useEffect } from 'react'

interface NavigationProps {
  scrolled: boolean
  onNavClick: (id: string) => void
}

const navItems = [
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Governance', id: 'governance' },
  { label: 'Sustainability', id: 'sustainability' },
  { label: 'Contact', id: 'contact' },
]

export default function Navigation({ scrolled, onNavClick }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'services', 'governance', 'sustainability', 'contact']
      const scrollPos = window.scrollY + 200

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '72px',
        zIndex: 100,
        backgroundColor: scrolled ? 'rgba(245, 240, 235, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        transition: 'background-color 0.4s ease, backdrop-filter 0.4s ease',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.05)' : 'none',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <button
          onClick={() => onNavClick('hero')}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '22px',
            fontWeight: 700,
            color: scrolled ? '#1A1A1A' : '#FFFFFF',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            transition: 'color 0.4s ease',
          }}
        >
          DEPACOM
        </button>

        {/* Desktop Nav */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '36px',
          }}
          className="hidden md:flex"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavClick(item.id)}
              className="nav-link"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color:
                  activeSection === item.id
                    ? '#C17817'
                    : scrolled
                    ? '#1A1A1A'
                    : '#FFFFFF',
                position: 'relative',
                paddingBottom: '4px',
                transition: 'color 0.3s ease',
              }}
            >
              {item.label}
              {activeSection === item.id && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '2px',
                    backgroundColor: '#C17817',
                  }}
                />
              )}
            </button>
          ))}
          <button
            onClick={() => onNavClick('contact')}
            style={{
              backgroundColor: '#C17817',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '4px',
              padding: '10px 24px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase' as const,
              cursor: 'pointer',
              transition: 'background-color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              ;(e.target as HTMLButtonElement).style.backgroundColor = '#A86512'
            }}
            onMouseLeave={(e) => {
              ;(e.target as HTMLButtonElement).style.backgroundColor = '#C17817'
            }}
          >
            Join Cooperative
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: scrolled ? '#1A1A1A' : '#FFFFFF',
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          style={{
            position: 'absolute',
            top: '72px',
            left: 0,
            width: '100%',
            backgroundColor: 'rgba(245, 240, 235, 0.98)',
            backdropFilter: 'blur(12px)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavClick(item.id)
                setMobileOpen(false)
              }}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: "'Inter', sans-serif",
                fontSize: '16px',
                fontWeight: 500,
                color: activeSection === item.id ? '#C17817' : '#1A1A1A',
                textAlign: 'left',
                padding: '8px 0',
              }}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              onNavClick('contact')
              setMobileOpen(false)
            }}
            style={{
              backgroundColor: '#C17817',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '4px',
              padding: '12px 24px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase' as const,
              cursor: 'pointer',
              marginTop: '8px',
            }}
          >
            Join Cooperative
          </button>
        </div>
      )}
    </header>
  )
}
