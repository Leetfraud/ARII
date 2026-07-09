const base = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };

export function BellIcon({ size = 20, color = '#F7F2E6' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="1.7">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.7 21a2 2 0 0 1-3.4 0" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 17, color = 'rgba(228,197,136,0.9)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="2">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function AlertTriangleIcon({ size = 21, color = '#B4472F' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="1.8">
      <path d="M10.3 3.3 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.3a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  );
}

export function StarIcon({ size = 16, color = '#F7E4B4' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none">
      <path d="M12 2l2.9 6.3 6.9.7-5.1 4.7 1.4 6.8L12 17.8 5.9 20.5l1.4-6.8L2.2 9l6.9-.7z" />
    </svg>
  );
}

export function HomeIcon({ size = 24, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="1.7">
      <path d="M3 10.2 12 3l9 7.2" />
      <path d="M5 9v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9" />
    </svg>
  );
}

export function PropertiesIcon({ size = 24, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="1.7">
      <path d="M3 21h18" />
      <path d="M5 21V7a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v14" />
      <path d="M12 21V11a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v10" />
      <path d="M8 10h1M8 14h1M15 14h1" />
    </svg>
  );
}

export function TasksIcon({ size = 24, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="1.7">
      <rect x="6" y="4" width="12" height="17" rx="2.2" />
      <path d="M9 4V3.2a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V4" />
      <path d="m9.3 13 1.8 1.8L15 11" />
    </svg>
  );
}

export function PaymentsIcon({ size = 24, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="1.7">
      <rect x="2.5" y="5.5" width="19" height="13" rx="2.5" />
      <path d="M2.5 9.5h19" />
      <path d="M6 14.5h3" />
    </svg>
  );
}

export function CommunityIcon({ size = 24, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="1.7">
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
      <path d="M16 6a3 3 0 0 1 0 6" />
      <path d="M15.5 20a5.5 5.5 0 0 0-2-4.3" />
    </svg>
  );
}

export function PlusIcon({ size = 20, color = '#F7F2E6' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="2">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function CloseIcon({ size = 17, color = '#524B43' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="2">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function SendIcon({ size = 20, color = '#FFF8E6' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="2">
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4z" />
    </svg>
  );
}

export function FilterIcon({ size = 13, color = '#7C766B' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="2">
      <path d="M4 12h16M4 6h16M4 18h16" />
    </svg>
  );
}

export function ArrowUpIcon({ size = 18, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="2">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

export function ArrowDownIcon({ size = 18, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="2">
      <path d="M12 5v14M5 12l7 7 7-7" />
    </svg>
  );
}

export function SettingsIcon({ size = 20, color = '#F7F2E6' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color} strokeWidth="1.7">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}
