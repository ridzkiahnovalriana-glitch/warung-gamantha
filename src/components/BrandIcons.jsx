// src/components/BrandIcons.jsx
import React from 'react';

export const GamanthaLogoSvg = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="12" fill="url(#gamantha_grad)" />
    <path d="M10 16L13 10H27L30 16H10Z" fill="#FFE4E6" fillOpacity="0.9" />
    <path d="M10 16C10 17.6569 11.3431 19 13 19C14.6569 19 16 17.6569 16 16C16 17.6569 17.3431 19 19 19C20.6569 19 22 17.6569 22 16C22 17.6569 23.3431 19 25 19C26.6569 19 28 17.6569 28 16H30V28C30 29.1046 29.1046 30 28 30H12C10.8954 30 10 29.1046 10 28V16Z" fill="white" />
    <rect x="17" y="22" width="6" height="8" rx="1.5" fill="#9F1239" />
    <defs>
      <linearGradient id="gamantha_grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop stopColor="#E11D48" />
        <stop offset="1" stopColor="#881337" />
      </linearGradient>
    </defs>
  </svg>
);

export const CategoryIconSvg = ({ category, className = "w-4 h-4" }) => {
  switch (category) {
    case 'Sembako':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <path d="M6 8h12l1 12H5L6 8z" strokeLinejoin="round" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
          <path d="M10 13h4" strokeLinecap="round" />
        </svg>
      );
    case 'Minuman':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <path d="M8 2h8l-1 18H9L8 2z" strokeLinejoin="round" />
          <path d="M12 2v4m-3 4h6" strokeLinecap="round" />
        </svg>
      );
    case 'Rokok':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <rect x="3" y="13" width="18" height="4" rx="1" />
          <path d="M8 13v4M17 10c0-1.5 1.5-2 1.5-3.5S17 4 17 4M20 10c0-1.5 1.5-2 1.5-3.5S20 4 20 4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <path d="M3 9l9-6 9 6v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z" strokeLinejoin="round" />
          <path d="M9 22V12h6v10" strokeLinejoin="round" />
        </svg>
      );
  }
};