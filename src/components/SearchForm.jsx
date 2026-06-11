import React from 'react';

function SearchForm() {
  return (
    <div style={{
      border: '1px solid #f59e0b',
      borderRadius: '8px',
      padding: '20px',
      margin: '20px 0',
      textAlign: 'center',
      background: '#1e293b',
      fontFamily: 'sans-serif',
      width: '100%',
      maxWidth: '500px'
    }}>
      <h3 style={{ color: '#f59e0b', marginBottom: '10px' }}>Hello from SearchForm Component</h3>
      <p style={{ color: '#f8fafc', fontSize: '14px' }}>This component searches for rides.</p>
    </div>
  );
}

export default SearchForm;
