interface HeroOverlayProps {
  onScrollToAbout: () => void
}

export default function HeroOverlay({ onScrollToAbout }: HeroOverlayProps) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        padding: '0 24px',
      }}
    >
      <h1
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(36px, 5vw, 72px)',
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          color: '#FFFFFF',
          textAlign: 'center',
          maxWidth: '900px',
          textShadow: '0 2px 40px rgba(0,0,0,0.3)',
          marginBottom: '24px',
        }}
      >
        Empowering Communities Through Responsible Mining
      </h1>

      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 'clamp(16px, 1.5vw, 20px)',
          fontWeight: 400,
          lineHeight: 1.6,
          color: '#FFFFFF',
          textAlign: 'center',
          maxWidth: '600px',
          textShadow: '0 1px 20px rgba(0,0,0,0.3)',
          marginBottom: '48px',
        }}
      >
        Depacom Mining & Marketing Cooperative Society — Uniting miners, markets, and communities for shared prosperity.
      </p>

      {/* Scroll down indicator */}
      <button
        onClick={onScrollToAbout}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          pointerEvents: 'auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: '#FFFFFF',
          animation: 'pulse-scroll 2s ease-in-out infinite',
        }}
        className="animate-pulse-scroll"
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '12px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            opacity: 0.8,
          }}
        >
          Scroll Down
        </span>
        <div
          style={{
            width: '1px',
            height: '40px',
            backgroundColor: 'rgba(255,255,255,0.5)',
            position: 'relative',
          }}
        >
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.7)',
              position: 'absolute',
              bottom: 0,
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          />
        </div>
      </button>
    </div>
  )
}
