import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import bg1 from '../assets/bg1.jpg';
import { Trophy, Map, LogOut, User } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('🔧 [Dashboard] Component mounted');
    
    // Get user from localStorage
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    console.log('💾 [Dashboard] Stored user:', storedUser);
    console.log('🔑 [Dashboard] Token exists:', !!token);

    if (!token || !storedUser) {
      console.log('❌ [Dashboard] No auth data, redirecting to login');
      navigate('/login');
      return;
    }

    try {
      const userData = JSON.parse(storedUser);
      console.log('✅ [Dashboard] User data loaded:', userData);
      setUser(userData);
    } catch (error) {
      console.error('❌ [Dashboard] Error parsing user data:', error);
      navigate('/login');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  const handleLogout = async () => {
    console.log('🚪 [Dashboard] Logout initiated');
    
    try {
      await fetch(`${API_URL}/api/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      });
      console.log('✅ [Dashboard] Logout successful');
    } catch (error) {
      console.error('❌ [Dashboard] Logout error:', error);
    }

    localStorage.removeItem('token');
    localStorage.removeItem('user');
    console.log('🗑️ [Dashboard] Local storage cleared');
    navigate('/login');
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#2C1810'
      }}>
        <p style={{ color: 'var(--gold-primary)', fontSize: '1.5rem' }}>Loading...</p>
      </div>
    );
  }

  return (
    <section 
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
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

      {/* Dashboard Content */}
      <div 
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '2rem 1rem',
          minHeight: '100vh'
        }}
      >
        {/* Header */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '3rem',
            padding: '1.5rem',
            borderRadius: '1rem',
            background: 'rgba(245, 230, 200, 0.95)',
            border: '2px solid var(--gold-primary)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div 
              style={{
                padding: '0.75rem',
                borderRadius: '50%',
                background: 'var(--gold-gradient)'
              }}
            >
              <User size={32} style={{ color: 'var(--wood-dark)' }} />
            </div>
            <div>
              <h2 
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  color: 'var(--wood-dark)',
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  marginBottom: '0.25rem'
                }}
              >
                {user?.username || 'Treasure Hunter'}
              </h2>
              <p 
                style={{
                  fontSize: '0.95rem',
                  color: 'var(--ink)',
                  fontFamily: 'Georgia, "Times New Roman", serif'
                }}
              >
                {user?.email}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              background: 'var(--wood-dark)',
              color: 'var(--gold-primary)',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: '1rem',
              fontWeight: 'bold',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'var(--wood-medium)';
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'var(--wood-dark)';
              e.target.style.transform = 'scale(1)';
            }}
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>

        {/* Welcome Message */}
        <div 
          className="animate-fade-in-up"
          style={{
            padding: '3rem 2rem',
            borderRadius: '1.5rem',
            background: 'rgba(245, 230, 200, 0.98)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
            border: '2px solid var(--gold-primary)',
            textAlign: 'center',
            marginBottom: '2rem'
          }}
        >
          <div 
            style={{
              display: 'inline-flex',
              padding: '1.25rem',
              borderRadius: '50%',
              background: 'var(--gold-gradient)',
              marginBottom: '1.5rem'
            }}
          >
            <Trophy size={56} style={{ color: 'var(--wood-dark)' }} strokeWidth={2.5} />
          </div>
          <h1 
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 3.5rem)',
              fontWeight: 'bold',
              color: 'var(--wood-dark)',
              fontFamily: 'Georgia, "Times New Roman", serif',
              marginBottom: '1rem'
            }}
          >
            Welcome to KeyHunter!
          </h1>
          <p 
            style={{
              fontSize: 'clamp(1.125rem, 2.5vw, 1.375rem)',
              color: 'var(--ink)',
              fontFamily: 'Georgia, "Times New Roman", serif',
              lineHeight: '1.6',
              marginBottom: '2rem'
            }}
          >
            Your treasure hunting adventure begins here. Solve puzzles, collect encrypted letters, and unlock the final vault!
          </p>
          <div 
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '1rem',
              padding: '1rem',
              borderRadius: '0.75rem',
              background: 'rgba(212, 175, 55, 0.2)',
              border: '2px solid var(--gold-primary)'
            }}
          >
            <Trophy size={32} style={{ color: 'var(--gold-primary)' }} />
            <div style={{ textAlign: 'left' }}>
              <p 
                style={{
                  fontSize: '0.9rem',
                  color: 'var(--ink)',
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  marginBottom: '0.25rem'
                }}
              >
                Current Score
              </p>
              <p 
                style={{
                  fontSize: '2rem',
                  fontWeight: 'bold',
                  color: 'var(--gold-dark)',
                  fontFamily: 'Georgia, "Times New Roman", serif'
                }}
              >
                {user?.score || 0}
              </p>
            </div>
          </div>
        </div>

        {/* Coming Soon Section */}
        <div 
          style={{
            padding: '2rem',
            borderRadius: '1rem',
            background: 'rgba(245, 230, 200, 0.95)',
            border: '2px solid var(--gold-primary)',
            textAlign: 'center'
          }}
        >
          <Map size={48} style={{ color: 'var(--gold-primary)', marginBottom: '1rem' }} />
          <h3 
            style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: 'var(--wood-dark)',
              fontFamily: 'Georgia, "Times New Roman", serif',
              marginBottom: '0.5rem'
            }}
          >
            Campaigns Coming Soon
          </h3>
          <p 
            style={{
              fontSize: '1rem',
              color: 'var(--ink)',
              fontFamily: 'Georgia, "Times New Roman", serif'
            }}
          >
            Get ready to embark on exciting treasure hunting campaigns!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
