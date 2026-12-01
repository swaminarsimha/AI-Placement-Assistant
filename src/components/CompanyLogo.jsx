import React from 'react';

export default function CompanyLogo({ name = '', className = "w-6 h-6", size = 24 }) {
  const safeName = (name && typeof name === 'string') ? name : String(name || '');
  const normalized = safeName.toLowerCase().trim();

  // Microsoft Logo
  if (normalized.includes('microsoft')) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="1" width="10" height="10" fill="#F25022" />
        <rect x="12" y="1" width="10" height="10" fill="#7FBA00" />
        <rect x="1" y="12" width="10" height="10" fill="#00A4EF" />
        <rect x="12" y="12" width="10" height="10" fill="#FFB900" />
      </svg>
    );
  }

  // Google Logo
  if (normalized.includes('google')) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
      </svg>
    );
  }

  // Amazon Logo
  if (normalized.includes('amazon')) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.96 12.33c-.64.44-1.57.73-2.33.73-1.63 0-2.48-.82-2.48-2.18 0-1.8 1.48-2.58 3.86-2.58h.95v4.03zm1.9-7.33h-1.83v1.44c-.72-.94-1.9-1.44-3.23-1.44-2.82 0-4.94 1.8-4.94 4.54 0 3.12 2.08 4.69 4.97 4.69 1.44 0 2.61-.59 3.25-1.55v1.38c0 1.95-1.04 3.05-2.91 3.05-1.4 0-2.33-.53-2.67-1.38H7.55c.42 1.83 2.08 3.04 4.5 3.04 3.01 0 4.74-1.6 4.74-4.87V7.07c0-.79.35-1.12.96-1.12h.11V5h-2.96zm2.71 14.88c-3.52 2.6-8.62 3.12-13.06.77-.34-.18-.4-.6-.08-.85.32-.25.86-.3 1.2.06 3.86 2.05 8.35 1.6 11.45-.68.36-.26.83.05.49.7z" fill="#FF9900"/>
        <path d="M18.89 18.23c.31-.38 1.35-.15 1.87-.04.52.1.75.25.43.63-.32.38-1.28.98-1.87.87-.59-.11-.75-.38-.43-.76z" fill="#FF9900"/>
      </svg>
    );
  }

  // TCS (Tata Consultancy Services)
  if (normalized.includes('tcs') || normalized.includes('tata')) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="6" fill="#00529B"/>
        <path d="M6 8h12v2.2H13.2v6H10.8v-6H6V8z" fill="#FFFFFF"/>
        <path d="M16 11.5c-1 0-1.8.8-1.8 1.8s.8 1.8 1.8 1.8 1.8-.8 1.8-1.8-.8-1.8-1.8-1.8z" fill="#00A3E0"/>
      </svg>
    );
  }

  // Infosys Logo
  if (normalized.includes('infosys')) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="6" fill="#007CC3"/>
        <path d="M5 7h3v10H5V7zm5 0h3v4h-3V7zm0 6h3v4h-3v-4zm5-6h4v10h-4V7z" fill="#FFFFFF"/>
      </svg>
    );
  }

  // Accenture Logo
  if (normalized.includes('accenture')) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="6" fill="#A100FF"/>
        <path d="M7 16l6-8 5 8h-3l-2-3.5L10.5 16H7z" fill="#FFFFFF"/>
        <path d="M14 6l3.5 3L14 12V6z" fill="#A100FF"/>
      </svg>
    );
  }

  // Deloitte Logo
  if (normalized.includes('deloitte')) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="6" fill="#000000"/>
        <circle cx="17.5" cy="16.5" r="2.5" fill="#86BC25" />
        <path d="M6 7h4c2.5 0 4.5 1.8 4.5 4.5S12.5 16 10 16H6V7zm3.5 6.5h1c1.2 0 2-.8 2-2s-.8-2-2-2h-1v4z" fill="#FFFFFF"/>
      </svg>
    );
  }

  // Wipro Logo
  if (normalized.includes('wipro')) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="6" fill="#1B365D"/>
        <circle cx="8" cy="8" r="2.5" fill="#E40046" />
        <circle cx="16" cy="8" r="2.5" fill="#78BE20" />
        <circle cx="8" cy="16" r="2.5" fill="#00A3E0" />
        <circle cx="16" cy="16" r="2.5" fill="#FFB81C" />
      </svg>
    );
  }

  // Meta Logo
  if (normalized.includes('meta')) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.92 6c-1.84 0-3.32.96-4.52 2.62C11.2 6.96 9.72 6 7.88 6 4.63 6 2 8.7 2 12.05c0 3.35 2.63 6.05 5.88 6.05 1.84 0 3.32-.96 4.52-2.62 1.2 1.66 2.68 2.62 4.52 2.62 3.25 0 5.88-2.7 5.88-6.05C22.8 8.7 20.17 6 16.92 6zm-9.04 9.9c-2.03 0-3.68-1.74-3.68-3.9 0-2.15 1.65-3.9 3.68-3.9 1.34 0 2.45.74 3.1 1.87-1.12 1.62-2.18 3.52-3.1 5.93zm9.04 0c-.92-2.41-1.98-4.31-3.1-5.93.65-1.13 1.76-1.87 3.1-1.87 2.03 0 3.68 1.75 3.68 3.9 0 2.16-1.65 3.9-3.68 3.9z" fill="#0081FB"/>
      </svg>
    );
  }

  // Apple Logo
  if (normalized.includes('apple')) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.67-.82 1.13-1.96.99-3.12-1 .04-2.18.67-2.88 1.49-.6.7-1.13 1.83-.99 2.97 1.11.09 2.22-.52 2.88-1.34z" fill="#A2AAAD"/>
      </svg>
    );
  }

  // Default Company Symbol Badge
  const initial = name.charAt(0).toUpperCase() || 'C';
  return (
    <div className={`${className} rounded-lg bg-amber-500/20 text-amber-400 font-extrabold flex items-center justify-center border border-amber-500/40 text-xs shrink-0`}>
      {initial}
    </div>
  );
}
