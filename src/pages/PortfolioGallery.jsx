import React, { useEffect } from 'react';
import Portfolio from './Portfolio.jsx';

export default function PortfolioGallery() {
  return (
    <>
      <div style={{ background: '#fcfcfc', padding: '10px 0', textAlign: 'center', fontSize: '14px', borderBottom: '1px solid #eee' }}>
        <strong>Portfolio Gallery View</strong> - Rendering full-screen responsive image grid.
      </div>
      <Portfolio />
    </>
  );
}
