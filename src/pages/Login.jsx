import React from 'react';

function Login() {
  return (
    <div style={{
      backgroundColor: '#1e293b',
      border: '2px solid #f59e0b',
      borderRadius: '8px',
      padding: '40px',
      textAlign: 'center',
      fontFamily: 'sans-serif',
      maxWidth: '400px',
      margin: '20px auto'
    }}>
      <h1 style={{ color: '#f8fafc', fontSize: '2.5rem', marginBottom: '16px' }}>
        Hello Login Page
      </h1>
      <p style={{ color: '#f59e0b', fontSize: '16px' }}>
        Please login to book your MeloCab ride.
      </p>
    </div>
  );
}

export default Login;
