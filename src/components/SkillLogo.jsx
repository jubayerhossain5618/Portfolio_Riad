import React, { useId } from 'react';

export default function SkillLogo({ id, className = 'w-6 h-6' }) {
  const uid = useId();
  const fxId = `${uid}-fx`;
  const metaId = `${uid}-meta`;
  const igId = `${uid}-ig`;
  const canvaId = `${uid}-canva`;

  switch (id) {
    /* Microsoft Excel — Iconic Green Layered Sheet + X Badge */
    case 'excel':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="10" y="5" width="18" height="22" rx="2.5" fill="#185C37" />
          <path d="M10 11H28V17H10V11Z" fill="#21A366" />
          <path d="M19 5H25.5C26.88 5 28 6.12 28 7.5V11H19V5Z" fill="#33C481" />
          <path d="M10 17H19V27H12.5C11.12 27 10 25.88 10 24.5V17Z" fill="#107C41" />
          <rect x="4" y="9" width="14" height="14" rx="2.5" fill="#107C41" stroke="#33C481" strokeWidth="0.6" />
          <path d="M8.3 12.6L11 16L8.2 19.4H10.1L11.9 17L13.7 19.4H15.6L12.8 16L15.5 12.6H13.6L11.9 14.9L10.2 12.6H8.3Z" fill="#FFFFFF" />
        </svg>
      );

    /* XLOOKUP / Formula fx Badge */
    case 'xlookup':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={fxId} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9333EA" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="24" height="24" rx="6" fill={`url(#${fxId})`} />
          <path
            d="M14.5 10.5C13.2 10.5 12.6 11.3 12.3 12.8L10.7 21.8C10.5 23 9.7 23.6 8.5 23.6"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path d="M9.5 15.2H14.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <path d="M17.2 15.2L22.5 21.6M22.5 15.2L17.2 21.6" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    /* PivotTables — Structured Grid + Analytics Bars */
    case 'pivot':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="5" width="24" height="22" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.6" />
          <rect x="4" y="5" width="24" height="6" rx="3" fill="#0284C7" />
          <rect x="8" y="18" width="3.5" height="6" rx="1" fill="#38BDF8" />
          <rect x="14" y="15" width="3.5" height="9" rx="1" fill="#22C55E" />
          <rect x="20" y="13" width="3.5" height="11" rx="1" fill="#A855F7" />
        </svg>
      );

    /* Meta Ads Manager — Iconic Vibrant Blue Infinity Loop */
    case 'meta':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={metaId} x1="3" y1="16" x2="29" y2="16" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0064E0" />
              <stop offset="50%" stopColor="#0082FB" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <path
            d="M7.8 22.5C5.2 22.5 3.6 20.4 3.6 17.5C3.6 13.4 6.5 9.5 10.1 9.5C12.7 9.5 14.4 11.4 16 14C17.6 11.4 19.3 9.5 21.9 9.5C25.5 9.5 28.4 13.4 28.4 17.5C28.4 20.4 26.8 22.5 24.2 22.5C21.6 22.5 20.1 20.7 17.9 17.2L16 14.2L14.1 17.2C11.9 20.7 10.4 22.5 7.8 22.5Z"
            stroke={`url(#${metaId})`}
            strokeWidth="3.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    /* Google Sheets — Iconic Folded Emerald Sheet + Grid */
    case 'sheets':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M8 4H19L25 10V26C25 27.1 24.1 28 23 28H8C6.9 28 6 27.1 6 26V6C6 4.9 6.9 4 8 4Z" fill="#0F9D58" />
          <path d="M19 4V10H25L19 4Z" fill="#87CEAC" />
          <rect x="9.5" y="14" width="12" height="9.5" rx="1" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M9.5 18.7H21.5M15.5 14V23.5" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );

    /* Audit & Operational Monitoring — Golden Shield + Check */
    case 'audit':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 4L26 8V15.5C26 21.6 21.7 26.3 16 28C10.3 26.3 6 21.6 6 15.5V8L16 4Z"
            fill="#F59E0B"
            fillOpacity="0.22"
            stroke="#FBBF24"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M11.5 16.2L14.6 19.3L20.8 13" stroke="#FDE68A" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* Client CRM — Connected Users Emblem */
    case 'crm':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="13" cy="11.5" r="4" fill="#EC4899" />
          <path d="M6.5 24C6.5 20.4 9.4 17.8 13 17.8C16.6 17.8 19.5 20.4 19.5 24" stroke="#F472B6" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="22" cy="13" r="3" fill="#C084FC" />
          <path d="M20.5 23.5C21.2 21.1 23 19.5 25.5 19.5" stroke="#C084FC" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    /* Microsoft Word — Iconic Royal Blue Document + W Badge */
    case 'word':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="10" y="5" width="18" height="22" rx="2.5" fill="#185ABD" />
          <path d="M10 5H25.5C26.88 5 28 6.12 28 7.5V10.5H10V5Z" fill="#41A5EE" />
          <path d="M10 10.5H28V16H10V10.5Z" fill="#2B7CD3" />
          <rect x="4" y="9" width="14" height="14" rx="2.5" fill="#185ABD" stroke="#41A5EE" strokeWidth="0.6" />
          <path d="M6.8 12.6L8.3 19.4H9.8L11 14.8L12.2 19.4H13.7L15.2 12.6H13.6L12.8 17L11.7 12.6H10.3L9.2 17L8.4 12.6H6.8Z" fill="#FFFFFF" />
        </svg>
      );

    /* Microsoft PowerPoint — Iconic Coral-Orange Pie Slide + P Badge */
    case 'ppt':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="18.5" cy="16" r="9.5" fill="#D24726" />
          <path d="M18.5 6.5A9.5 9.5 0 0 1 28 16H18.5V6.5Z" fill="#FF8F6B" />
          <path d="M18.5 6.5A9.5 9.5 0 0 0 9 16H18.5V6.5Z" fill="#ED6C47" />
          <rect x="4" y="9" width="14" height="14" rx="2.5" fill="#C43E1C" stroke="#FF8F6B" strokeWidth="0.6" />
          <path d="M8.5 19.4V12.5H11.5C13.1 12.5 14 13.4 14 14.8C14 16.2 13.1 17.1 11.5 17.1H10.2V19.4H8.5ZM10.2 15.7H11.3C12 15.7 12.4 15.3 12.4 14.8C12.4 14.2 12 13.9 11.3 13.9H10.2V15.7Z" fill="#FFFFFF" />
        </svg>
      );

    /* Meta Business Suite — Facebook + Instagram Dual Gradient Emblem */
    case 'mbs':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={igId} x1="17" y1="21" x2="27" y2="11" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="16" r="7.5" fill="#1877F2" />
          <path d="M13.5 16.5H15.2L15.6 14.3H13.5V13.2C13.5 12.6 13.8 12.2 14.7 12.2H15.7V10.3C15.2 10.2 14.5 10.1 13.8 10.1C11.9 10.1 10.8 11.2 10.8 13V14.3H9.2V16.5H10.8V22H13.5V16.5Z" fill="#FFFFFF" />
          <rect x="16.5" y="10.5" width="11" height="11" rx="3.2" fill={`url(#${igId})`} stroke="#1A0B2E" strokeWidth="1.2" />
          <circle cx="22" cy="16" r="2.3" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="25" cy="13.2" r="0.7" fill="#FFFFFF" />
        </svg>
      );

    /* Canva — Iconic Teal-to-Violet Circle + Script C */
    case 'canva':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={canvaId} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="55%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="16" r="12" fill={`url(#${canvaId})`} />
          <path
            d="M20.4 12.4C19.6 10.9 18 10.2 16.3 10.5C13.2 11 11 14.2 11.4 17.5C11.7 20.2 13.8 21.8 16.3 21.5C18.3 21.3 19.7 20 20.5 18.4"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );

    /* CapCut — Iconic Clean Intersecting Video Cut Mark */
    case 'capcut':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#0B0914" stroke="#E2E8F0" strokeWidth="1.4" />
          <path
            d="M9 11.5L21 17.5V20.5C21 21.3 20.3 22 19.5 22H10.5C9.7 22 9 21.3 9 20.5V18.5"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 20.5L21 14.5V11.5C21 10.7 20.3 10 19.5 10H10.5C9.7 10 9 10.7 9 11.5V13.5"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M21 14.5L24.5 12.5M21 17.5L24.5 19.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    /* Economics & Banking Analytics */
    case 'analytics':
    default:
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M6 24H26" stroke="#C084FC" strokeWidth="2" strokeLinecap="round" />
          <path d="M8 20L13 14.5L17.5 17.5L24 9.5" stroke="#E879F9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 9.5H24V13" stroke="#E879F9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="13" cy="14.5" r="1.8" fill="#FFFFFF" />
          <circle cx="17.5" cy="17.5" r="1.8" fill="#FFFFFF" />
        </svg>
      );
  }
}
