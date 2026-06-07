import React from 'react';

export const GingerCat = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="55" rx="40" ry="35" fill="#f97316" />
    <path d="M20 30 L35 45 L15 50 Z" fill="#f97316" stroke="#ea580c" strokeWidth="2" />
    <path d="M80 30 L65 45 L85 50 Z" fill="#f97316" stroke="#ea580c" strokeWidth="2" />
    <circle cx="35" cy="50" r="5" fill="#1e293b" />
    <circle cx="65" cy="50" r="5" fill="#1e293b" />
    <path d="M45 65 Q50 70 55 65" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
    <path d="M40 60 Q35 58 30 60" fill="none" stroke="#ea580c" strokeWidth="1" opacity="0.5" />
    <path d="M60 60 Q65 58 70 60" fill="none" stroke="#ea580c" strokeWidth="1" opacity="0.5" />
  </svg>
);

export const TuxedoCat = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="55" rx="40" ry="35" fill="#1e293b" />
    <path d="M20 30 L35 45 L15 50 Z" fill="#1e293b" />
    <path d="M80 30 L65 45 L85 50 Z" fill="#1e293b" />
    <path d="M50 50 Q50 90 20 90" fill="white" opacity="1" />
    <path d="M50 50 Q50 90 80 90" fill="white" opacity="1" />
    <circle cx="35" cy="50" r="5" fill="#fbbf24" />
    <circle cx="65" cy="50" r="5" fill="#fbbf24" />
    <path d="M45 65 Q50 70 55 65" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
