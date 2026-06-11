import React from 'react';

function Register() {
  return (
    <div style={{
      textAlign: 'center',
      padding: '40px',
      fontFamily: 'sans-serif'
    }}>
      <h1 style={{ 
        color: '#f59e0b', 
        fontSize: '3rem', 
        marginBottom: '16px',
        borderBottom: '2px solid #f8fafc',
        paddingBottom: '10px',
        display: 'inline-block'
      }}>
        Hello Register Page
      </h1>
      <p style={{ color: '#f8fafc', fontSize: '18px', marginTop: '16px' }}>
        Create an account and ride with MeloCab today.
      </p>
    </div>
  );
}

export default Register;
