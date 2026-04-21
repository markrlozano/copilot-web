import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  return (
    <div style={{ textAlign: 'center', padding: '50px', marginTop: '50px' }}>
      <h1>Welcome to Full-Stack App</h1>
      <p>A complete web application with authentication and persistent storage</p>
      <div style={{ marginTop: '30px' }}>
        {token ? (
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              cursor: 'pointer',
              marginRight: '10px',
            }}
          >
            Go to Dashboard
          </button>
        ) : (
          <>
            <button
              onClick={() => navigate('/login')}
              style={{
                padding: '12px 24px',
                fontSize: '16px',
                cursor: 'pointer',
                marginRight: '10px',
              }}
            >
              Login
            </button>
            <button
              onClick={() => navigate('/register')}
              style={{
                padding: '12px 24px',
                fontSize: '16px',
                cursor: 'pointer',
              }}
            >
              Register
            </button>
          </>
        )}
      </div>
    </div>
  );
}
