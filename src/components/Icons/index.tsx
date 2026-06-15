import React from 'react';

interface IconProps {
    size?: number;
    className?: string;
    color?: string;
}

export const MenuIcon: React.FC<IconProps> = ({ size = 24, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ size = 24, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M4 10h12m0 0l-5-5m5 5l-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const ArrowDownIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M10 4v12m0 0l-5-5m5 5l5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="2" />
        <path d="M13.5 13.5L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const PencilIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
        <path d="M12.5 2.5l3 3L5 16H2v-3l10.5-10.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const TrashIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
        <path d="M3 5h12M7 5V3a1 1 0 011-1h2a1 1 0 011 1v2M6 5v10a1 1 0 001 1h4a1 1 0 001-1V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const EyeIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
        <path d="M1 9s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5z" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
);

export const DownloadIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
        <path d="M9 2v9m0 0l-3.5-3.5M9 11l3.5-3.5M2 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const UploadIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M10 13V3m0 0L6 7m4-4l4 4M3 14v2a1 1 0 001 1h12a1 1 0 001-1v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const ImageIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <rect x="2" y="3" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="7" cy="8" r="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 14l4-4 3 3 4-5 5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const DashboardIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <rect x="2" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="2" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
);

export const PortfolioIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <rect x="2" y="3" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 8h16" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 11h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export const OrderIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M5 2h10l1 4H4l1-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M4 6v10a2 2 0 002 2h8a2 2 0 002-2V6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 10v4M12 10v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export const InvoiceIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M4 2h12a1 1 0 011 1v14l-2-1.5L13 17l-2-1.5L9 17l-2-1.5L5 17V3a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M7 7h6M7 10h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export const SettingsIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M3.4 3.4l1.4 1.4M15.2 15.2l1.4 1.4M3.4 16.6l1.4-1.4M15.2 4.8l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export const LogoutIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M7 17H4a1 1 0 01-1-1V4a1 1 0 011-1h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M13 14l4-4-4-4M17 10H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const UserIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <circle cx="10" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 17c0-3.3 3.1-6 7-6s7 2.7 7 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export const LockIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <rect x="4" y="9" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 9V6a3 3 0 016 0v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="10" cy="13" r="1" fill="currentColor" />
    </svg>
);

export const MailIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 6l8 5 8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const PhoneIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M17 14.5c0 .5-.2 1.3-.5 1.6-.4.4-1.5.7-2.1.7-2.2 0-4.5-1.2-6.3-3C6.3 12 5.2 9.7 5.2 7.5c0-.6.3-1.7.7-2.1.3-.3 1.1-.5 1.6-.5.2 0 .4 0 .5.1l1.3 2.5c.1.2.1.4 0 .6l-.8.9c-.1.1-.1.3 0 .4.8 1.5 2 2.7 3.5 3.5.1.1.3.1.4 0l.9-.8c.2-.1.4-.1.6 0l2.5 1.3c.1.1.1.3.1.5z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
);

export const MapPinIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M10 18s6-5.7 6-10A6 6 0 004 8c0 4.3 6 10 6 10z" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
);

export const ExternalLinkIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
        <path d="M11 2h5v5M16 2L8 10M14 10v5a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const FilterIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
        <path d="M2 4h14M4 9h10M6 14h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export const SortIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
        <path d="M4 6l3 3 3-3M4 12l3-3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
        <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 9l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const StarIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
        <path d="M9 1.5l2.1 4.3 4.7.7-3.4 3.3.8 4.7L9 12.2l-4.2 2.3.8-4.7L2.2 6.5l4.7-.7L9 1.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
);

export const ClockIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
        <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 5v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const GlobeIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 10h16M10 2c-2 2.5-3 5.5-3 8s1 5.5 3 8c2-2.5 3-5.5 3-8s-1-5.5-3-8z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
);

export const LayersIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M10 2l8 4.5-8 4.5-8-4.5L10 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M2 10l8 4.5L18 10M2 14l8 4.5L18 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const CodeIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M7 5L2 10l5 5M13 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11 3l-2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export const ShieldIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M10 2L3 5v5c0 4.4 3 8.5 7 9.5 4-1 7-5.1 7-9.5V5l-7-3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const PaletteIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M10 2a8 8 0 00-2 15.7c.5.2.8-.2.8-.5v-1.4c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 016 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.3.7.8.5A8 8 0 0010 2z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
);

export const WrenchIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M14.7 2.3a4 4 0 00-5.1 5.9L3 14.8a1.4 1.4 0 002 2l6.6-6.6a4 4 0 005.1-5.9l-2 2-1.4-1.4 2-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const MessageIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M3 4h14a1 1 0 011 1v8a1 1 0 01-1 1H7l-4 4V5a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M7 8h6M7 11h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export const WhatsAppIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
        <path d="M9 16.5c-1.2 0-2.3-.3-3.3-.8l-3.7.8 1-3.5C2.5 11.8 2 10.5 2 9 2 5.1 5.1 2 9 2s7 3.1 7 7-3.1 7.5-7 7.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M6.5 7.5c0-.3.2-.8.7-.8.4 0 .6.3.7.5.1.3.4 1.2.5 1.6.1.4.2.7.5.9.2.2.5.2.8.2.8 0 1.4-.5 1.4-1.6 0-1.2-1-1.7-1.8-1.7-.3 0-.5 0-.7.1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="6.5" cy="11" r="0.3" fill="currentColor" />
        <circle cx="11.5" cy="11" r="0.3" fill="currentColor" />
    </svg>
);

export const EyeOffIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
        <path d="M1.5 9s3-5 7.5-5S16.5 9 16.5 9s-3 5-7.5 5S1.5 9 1.5 9z" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 3l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);