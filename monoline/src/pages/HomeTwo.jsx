import React, { useEffect } from 'react';
import Home from './Home.jsx';

export default function HomeTwo() {
  return (
    <>
      <div style={{ background: '#f9f9f9', padding: '10px 0', textAlign: 'center', fontSize: '14px', borderBottom: '1px solid #eee' }}>
        <strong>Landing Page Variant 2</strong> - Rendering alternative layout options.
      </div>
      <Home />
    </>
  );
}
