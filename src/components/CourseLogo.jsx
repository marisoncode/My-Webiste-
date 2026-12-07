import React from 'react';

export default function CourseLogo({ id, className = 'w-7 h-7' }) {
  switch (id) {
    case 'frontend':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-label="Frontend Development">
          <path fill="#E44D26" d="M5.9 27.6L3.6 2h24.8l-2.3 25.6L16 30.4z" />
          <path fill="#F16529" d="M16 28.2l8.1-2.2 1.9-21.8H16z" />
          <path fill="#EBEBEB" d="M16 13.4h-4l-.3-3.2H16V7.1H8.4l.1.9.8 8.6H16zm0 8.2l-.1.1-3.4-.9-.2-2.4H9.1l.4 4.8 6.4 1.8.1-.1z" />
          <path fill="#FFFFFF" d="M16 13.4v3.2h3.7l-.3 3.9-3.4.9v3.3l6.4-1.8.1-.6.7-8.1.1-.8H16zm0-6.3v3.1h7.3l.1-.7.1-1.5.1-.9z" />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-label="JavaScript">
          <rect width="28" height="28" x="2" y="2" rx="4" fill="#F7DF1E" />
          <path
            fill="#18181B"
            d="M19.8 23.6c.5.8 1.2 1.4 2.4 1.4 1 0 1.7-.5 1.7-1.2 0-.9-.7-1.2-1.8-1.7l-.6-.3c-1.8-.8-3-1.7-3-3.8 0-1.9 1.4-3.3 3.7-3.3 1.6 0 2.8.6 3.6 2l-2 1.3c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 4 0 2.3-1.8 3.5-4.2 3.5-2.3 0-3.8-1.1-4.6-2.6l2.1-1.2zm-8.6.2c.4.7.8 1.3 1.6 1.3.8 0 1.4-.3 1.4-1.6v-8.6h2.6v8.7c0 2.6-1.5 3.8-3.8 3.8-2 0-3.2-1-3.8-2.3l2-1.3z"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-label="React">
          <circle cx="16" cy="16" r="2.6" fill="#0EA5E9" />
          <g fill="none" stroke="#0EA5E9" strokeWidth="1.6">
            <ellipse cx="16" cy="16" rx="12" ry="4.6" />
            <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-label="Python">
          <path
            fill="#3776AB"
            d="M15.9 3C9.6 3 10 5.7 10 5.7v2.8h6v.9H7.6S3.5 9 3.5 15.2c0 6.2 3.5 6 3.5 6h2.1v-2.9s-.1-3.5 3.4-3.5h5.9s3.3.1 3.3-3.2V6.3S22.2 3 15.9 3zm-3.2 1.9c.6 0 1.1.5 1.1 1.1s-.5 1.1-1.1 1.1-1.1-.5-1.1-1.1.5-1.1 1.1-1.1z"
          />
          <path
            fill="#FFD43B"
            d="M16.1 29c6.3 0 5.9-2.7 5.9-2.7v-2.8h-6v-.9h8.4s4.1.4 4.1-5.8c0-6.2-3.5-6-3.5-6h-2.1v2.9s.1 3.5-3.4 3.5h-5.9s-3.3-.1-3.3 3.2v5.3S9.8 29 16.1 29zm3.2-1.9c-.6 0-1.1-.5-1.1-1.1s.5-1.1 1.1-1.1 1.1.5 1.1 1.1-.5 1.1-1.1 1.1z"
          />
        </svg>
      );

    case 'python-fastapi':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-label="Python Full Stack with FastAPI">
          <circle cx="16" cy="16" r="13.5" fill="#009688" />
          <path fill="#FFFFFF" d="M17.2 7.5L10.5 17h4.8l-.8 7.5 6.8-9.5h-4.9z" />
        </svg>
      );

    case 'python-genai':
    default:
      return (
        <svg viewBox="0 0 32 32" className={className} aria-label="Python Full Stack with Gen AI">
          <rect width="28" height="28" x="2" y="2" rx="7" fill="#07292B" />
          <path
            fill="#25A727"
            d="M16 6l2.1 5.9L24 14l-5.9 2.1L16 22l-2.1-5.9L8 14l5.9-2.1z"
          />
          <circle cx="23.5" cy="8.5" r="2" fill="#76dc78" />
          <circle cx="8.5" cy="23.5" r="1.5" fill="#76dc78" />
        </svg>
      );
  }
}
