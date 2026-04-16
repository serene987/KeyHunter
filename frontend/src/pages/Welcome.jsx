import { useNavigate } from 'react-router-dom';
import bg1 from '../assets/bg1.jpg';
import { Map, Key, Trophy, Swords, BookOpen, Lock, Zap, Scroll } from 'lucide-react';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <section 
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: `url(${bg1})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        backgroundColor: '#2C1810'
      }}
    >
      {/* Opacity overlay */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'black',
          opacity: 0.7
        }}
      />

      {/* Hero Content */}
      <div 
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '3rem 1rem'
        }}
      >
        <div style={{ textAlign: 'center' }}>
          
          {/* Title - Centered with Motion */}
          <div 
            className="animate-fade-in-up"
            style={{ marginBottom: '4rem' }}
          >
            <h1 
              className="text-gold-gradient animate-gold-pulse"
              style={{
                fontSize: 'clamp(3rem, 10vw, 8rem)',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                fontFamily: 'Georgia, "Times New Roman", serif',
                textShadow: '0 0 40px rgba(212, 175, 55, 0.5), 0 0 80px rgba(255, 215, 0, 0.3)'
              }}
            >
              KEYHUNTER
            </h1>
          </div>

          {/* Tagline Card */}
          <div 
            className="animate-fade-in-up"
            style={{
              maxWidth: '48rem',
              margin: '0 auto 5rem',
              padding: '2rem',
              borderRadius: '1rem',
              background: 'rgba(245, 230, 200, 0.95)',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
              border: '2px solid var(--gold-primary)',
              animationDelay: '0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              flexWrap: 'wrap'
            }}
          >
            <Scroll size={40} style={{ color: 'var(--gold-dark)', flexShrink: 0 }} strokeWidth={2} />
            <p 
              style={{
                fontSize: 'clamp(1.5rem, 4vw, 3rem)',
                fontStyle: 'italic',
                fontWeight: 'bold',
                color: 'var(--wood-dark)',
                fontFamily: 'Georgia, "Times New Roman", serif',
                margin: 0
              }}
            >
              The Ultimate Treasure Quest
            </p>
            <Scroll size={40} style={{ color: 'var(--gold-dark)', flexShrink: 0 }} strokeWidth={2} />
          </div>

          {/* Description Cards - 3 Cards in Flex */}
          <div 
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '2rem',
              marginBottom: '5rem',
              justifyContent: 'center'
            }}
          >
            {/* Card 1 - Epic Journey */}
            <div 
              className="animate-fade-in-up"
              style={{
                flex: '1 1 300px',
                maxWidth: '400px',
                textAlign: 'center',
                padding: '2.5rem',
                borderRadius: '1rem',
                background: 'rgba(245, 230, 200, 0.95)',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
                border: '2px solid var(--gold-primary)',
                animationDelay: '0.3s',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <div 
                  style={{
                    padding: '1rem',
                    borderRadius: '50%',
                    background: 'var(--gold-gradient)'
                  }}
                >
                  <Map size={56} style={{ color: 'var(--wood-dark)' }} strokeWidth={2.5} />
                </div>
              </div>
              <h3 
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                  fontWeight: 'bold',
                  marginBottom: '1rem',
                  color: 'var(--wood-dark)',
                  fontFamily: 'Georgia, "Times New Roman", serif'
                }}
              >
                Epic Journey
              </h3>
              <p 
                style={{
                  fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                  lineHeight: '1.6',
                  color: 'var(--ink)',
                  fontFamily: 'Georgia, "Times New Roman", serif'
                }}
              >
                Embark on an adventure through <strong>5 mysterious levels</strong> filled with ancient puzzles and secret codes.
              </p>
            </div>

            {/* Card 2 - Magical Keys */}
            <div 
              className="animate-fade-in-up"
              style={{
                flex: '1 1 300px',
                maxWidth: '400px',
                textAlign: 'center',
                padding: '2.5rem',
                borderRadius: '1rem',
                background: 'rgba(245, 230, 200, 0.95)',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
                border: '2px solid var(--gold-primary)',
                animationDelay: '0.4s',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <div 
                  style={{
                    padding: '1rem',
                    borderRadius: '50%',
                    background: 'var(--gold-gradient)'
                  }}
                >
                  <Key size={56} style={{ color: 'var(--wood-dark)' }} strokeWidth={2.5} />
                </div>
              </div>
              <h3 
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                  fontWeight: 'bold',
                  marginBottom: '1rem',
                  color: 'var(--wood-dark)',
                  fontFamily: 'Georgia, "Times New Roman", serif'
                }}
              >
                Magical Keys
              </h3>
              <p 
                style={{
                  fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                  lineHeight: '1.6',
                  color: 'var(--ink)',
                  fontFamily: 'Georgia, "Times New Roman", serif'
                }}
              >
                Collect <strong style={{ color: 'var(--gold-dark)' }}>enchanted keys</strong> by solving challenges and cracking ancient ciphers.
              </p>
            </div>

            {/* Card 3 - Treasure Vault */}
            <div 
              className="animate-fade-in-up"
              style={{
                flex: '1 1 300px',
                maxWidth: '400px',
                textAlign: 'center',
                padding: '2.5rem',
                borderRadius: '1rem',
                background: 'rgba(245, 230, 200, 0.95)',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
                border: '2px solid var(--gold-primary)',
                animationDelay: '0.5s',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <div 
                  style={{
                    padding: '1rem',
                    borderRadius: '50%',
                    background: 'var(--gold-gradient)'
                  }}
                >
                  <Trophy size={56} style={{ color: 'var(--wood-dark)' }} strokeWidth={2.5} />
                </div>
              </div>
              <h3 
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                  fontWeight: 'bold',
                  marginBottom: '1rem',
                  color: 'var(--wood-dark)',
                  fontFamily: 'Georgia, "Times New Roman", serif'
                }}
              >
                Treasure Vault
              </h3>
              <p 
                style={{
                  fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                  lineHeight: '1.6',
                  color: 'var(--ink)',
                  fontFamily: 'Georgia, "Times New Roman", serif'
                }}
              >
                Unlock the <strong>legendary treasure vault</strong> and claim your victory as a master hunter.
              </p>
            </div>
          </div>

          {/* Main Action Card */}
          <div 
            className="animate-fade-in-up"
            style={{
              maxWidth: '80rem',
              margin: '0 auto',
              padding: '3rem 2rem',
              borderRadius: '1.5rem',
              background: 'rgba(245, 230, 200, 0.98)',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
              border: '2px solid var(--gold-primary)',
              animationDelay: '0.6s'
            }}
          >
            <h2 
              style={{
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                fontWeight: 'bold',
                marginBottom: '3rem',
                textAlign: 'center',
                color: 'var(--wood-dark)',
                fontFamily: 'Georgia, "Times New Roman", serif'
              }}
            >
              Ready to Begin?
            </h2>

            {/* Features Grid */}
            <div 
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '2rem',
                marginBottom: '3rem',
                justifyContent: 'center'
              }}
            >
              <div 
                style={{
                  flex: '1 1 200px',
                  maxWidth: '300px',
                  textAlign: 'center',
                  padding: '2rem',
                  borderRadius: '1rem',
                  background: 'var(--parchment-dark)',
                  boxShadow: '0 6px 16px rgba(0,0,0,0.15)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                  <Map size={56} style={{ color: 'var(--gold-dark)' }} strokeWidth={2.5} />
                </div>
                <div style={{ fontSize: 'clamp(1.25rem, 2.5vw, 2rem)', fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--wood-dark)' }}>5 Levels</div>
                <div style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'var(--ink)' }}>Epic Journey</div>
              </div>
              
              <div 
                style={{
                  flex: '1 1 200px',
                  maxWidth: '300px',
                  textAlign: 'center',
                  padding: '2rem',
                  borderRadius: '1rem',
                  background: 'var(--parchment-dark)',
                  boxShadow: '0 6px 16px rgba(0,0,0,0.15)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                  <Key size={56} style={{ color: 'var(--gold-primary)' }} strokeWidth={2.5} />
                </div>
                <div style={{ fontSize: 'clamp(1.25rem, 2.5vw, 2rem)', fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--wood-dark)' }}>Collect Keys</div>
                <div style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'var(--ink)' }}>Unlock Secrets</div>
              </div>
              
              <div 
                style={{
                  flex: '1 1 200px',
                  maxWidth: '300px',
                  textAlign: 'center',
                  padding: '2rem',
                  borderRadius: '1rem',
                  background: 'var(--parchment-dark)',
                  boxShadow: '0 6px 16px rgba(0,0,0,0.15)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                  <Trophy size={56} style={{ color: 'var(--gold-bright)' }} strokeWidth={2.5} />
                </div>
                <div style={{ fontSize: 'clamp(1.25rem, 2.5vw, 2rem)', fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--wood-dark)' }}>Win Treasure</div>
                <div style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'var(--ink)' }}>Claim Victory</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div 
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1.5rem',
                marginBottom: '2rem',
                justifyContent: 'center'
              }}
            >
              <button 
                onClick={() => navigate('/register')}
                style={{
                  flex: '1 1 250px',
                  maxWidth: '400px',
                  padding: '1.5rem 3rem',
                  borderRadius: '9999px',
                  fontWeight: 'bold',
                  fontSize: 'clamp(1.125rem, 2.5vw, 1.875rem)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  background: 'var(--gold-gradient)',
                  color: 'var(--wood-dark)',
                  border: 'none',
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  boxShadow: '0 6px 20px rgba(212, 175, 55, 0.4)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(212, 175, 55, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(212, 175, 55, 0.4)';
                }}
              >
                <Swords size={28} strokeWidth={2.5} />
                <span>Start Quest</span>
              </button>
            </div>

            {/* Login Info */}
            <div 
              style={{
                padding: '1.5rem',
                borderRadius: '0.75rem',
                textAlign: 'center',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
                background: 'rgba(212, 175, 55, 0.25)',
                border: '2px solid var(--gold-primary)'
              }}
            >
              <Lock size={28} style={{ color: 'var(--wood-dark)' }} strokeWidth={2} />
              <p 
                style={{
                  fontSize: 'clamp(0.875rem, 2vw, 1.25rem)',
                  fontWeight: '600',
                  color: 'var(--wood-dark)',
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  margin: 0
                }}
              >
                Login required to save progress and compete on the leaderboard
              </p>
            </div>
          </div>

          {/* Footer */}
          <div 
            style={{
              marginTop: '4rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem'
            }}
          >
            <Zap size={24} style={{ color: 'rgba(245, 230, 200, 0.8)' }} />
            <p 
              style={{
                fontSize: 'clamp(0.875rem, 2vw, 1.25rem)',
                textAlign: 'center',
                color: 'rgba(245, 230, 200, 0.9)',
                fontFamily: 'Georgia, "Times New Roman", serif',
                margin: 0
              }}
            >
               Built for Legendary Hunters
            </p>
            <Zap size={24} style={{ color: 'rgba(245, 230, 200, 0.8)' }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
