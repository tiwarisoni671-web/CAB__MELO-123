import React from 'react';
import SearchForm from '../components/SearchForm';

function SearchRide() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '40px',
      fontFamily: 'sans-serif'
    }}>
      <h1 style={{ color: '#f59e0b', fontSize: '3rem', margin: '0 0 20px 0' }}>
        Hello SearchRide Page
      </h1>
      <p style={{ color: '#f8fafc', fontSize: '18px', marginBottom: '20px' }}>
        Find the nearest cab around you.
      </p>
      <SearchForm />
    </div>
  );
}

export default SearchRide;
