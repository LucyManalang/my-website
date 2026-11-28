'use client';

import React from 'react';

import '../../styles/globals.css';
import Navigation from '../../components/navigation';

// Placeholder for the ceramics portfolio. Replace this page on the art branch.
const Art = () => {
  return (
    <>
      <div className="section min-h-screen">
        <h1>Art:</h1> <br />
        <h2>Ceramics</h2>
        <p>
          Ceramics is a big hobby of mine. A gallery of my work is coming soon.
        </p>
      </div>
      <Navigation />
    </>
  );
};

export default Art;
