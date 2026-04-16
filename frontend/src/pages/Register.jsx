import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import bg1 from '../assets/bg1.jpg';
import { UserPlus } from 'lucide-react';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Register = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  console.log('🔧 [Register] Component mounted');
  console.log('🔑 [Register] Google Client ID:', GOOGLE_CLIENT_ID);
  console.log('🌐 [Register] API URL:', API_URL);

  const handleGoogleSuccess = async (credentialResponse) => {
    console.log('🎯 [Register] Google sign-in success callback triggered');
    console.log('📦 [Register] Credential response:', credentialResponse);
    
    try {
      setLoading(true);
      setError('');
      
      console.log('🚀 [Register] Sending credential to backend:', `${API_URL}/api/auth/google/callback`);
      
      // Send Google token to backend
      const response = await fetch(`${API_URL}/api/auth/google/callback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          credential: credentialResponse.credential
        })
      });

      console.log('📡 [Register] Response status:', response.status);
      console.log('📡 [Register] Response headers:', Object.fromEntries(response.headers.entries()));

      const data = await response.json();
      console.log('📦 [Register] Response data:', data);

      if (!response.ok) {
        console.error('❌ [Register] Authentication failed:', data.error);
        throw new Error(data.error || 'Google authentication failed');
      }

      // Store token
      console.log('💾 [Register] Storing token and user data');
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // Redirect to dashboard
      console.log('✅ [Register] Authentication successful, redirecting to dashboard');
      navigate('/dashboard');
    } catch (err) {
      console.error('❌ [Register] Error during Google authentication:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleError = () => {
    console.error('❌ [Register] Google authentication error callback triggered');
    setError('Google authentication failed. Please try again.');
  };

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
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

        {/* Register Content */}
        <div 
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            maxWidth: '450px',
            margin: '0 auto',
            padding: '2rem 1rem'
          }}
        >
          <div 
            className="animate-fade-in-up"
            style={{
              padding: '3rem 2rem',
              borderRadius: '1.5rem',
              background: 'rgba(245, 230, 200, 0.98)',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
              border: '2px solid var(--gold-primary)'
            }}
          >
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <div 
                style={{
                  display: 'inline-flex',
                  padding: '1.25rem',
                  borderRadius: '50%',
                  background: 'var(--gold-gradient)',
                  marginBottom: '1.5rem'
                }}
              >
                <UserPlus size={56} style={{ color: 'var(--wood-dark)' }} strokeWidth={2.5} />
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
                Join the Quest
              </h1>
              <p 
                style={{
                  fontSize: 'clamp(1.125rem, 2.5vw, 1.375rem)',
                  color: 'var(--ink)',
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  lineHeight: '1.6'
                }}
              >
                Sign up with Google to start your treasure hunting adventure
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div 
                style={{
                  padding: '1rem',
                  marginBottom: '1.5rem',
                  borderRadius: '0.5rem',
                  background: 'rgba(139, 0, 0, 0.1)',
                  border: '2px solid var(--blood-red)',
                  color: 'var(--blood-red)',
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  textAlign: 'center',
                  fontSize: '0.95rem'
                }}
              >
                {error}
              </div>
            )}

            {/* Google OAuth Button */}
            <div 
              style={{ 
                marginBottom: '2rem', 
                display: 'flex', 
                justifyContent: 'center',
                opacity: loading ? 0.6 : 1,
                pointerEvents: loading ? 'none' : 'auto'
              }}
            >
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
                text="signup_with"
                shape="pill"
                size="large"
                width="320"
                logo_alignment="left"
              />
            </div>

            {/* Login Link */}
            <div style={{ textAlign: 'center', paddingTop: '1rem', borderTop: '1px solid var(--gold-primary)' }}>
              <p 
                style={{
                  fontSize: '1rem',
                  color: 'var(--ink)',
                  fontFamily: 'Georgia, "Times New Roman", serif'
                }}
              >
                Already have an account?{' '}
                <Link 
                  to="/login"
                  style={{
                    color: 'var(--gold-dark)',
                    fontWeight: 'bold',
                    textDecoration: 'none',
                    transition: 'color 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = 'var(--gold-bright)';
                    e.target.style.textDecoration = 'underline';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = 'var(--gold-dark)';
                    e.target.style.textDecoration = 'none';
                  }}
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </GoogleOAuthProvider>
  );
};

export default Register;
