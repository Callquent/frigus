export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Mon frigo">
      <rect width="48" height="48" rx="13" fill="#0C4A6E" />
      <rect x="12" y="6" width="24" height="36" rx="7" fill="#F0F9FF" />
      <path d="M12 19h24" stroke="#0C4A6E" strokeWidth="2.5" />
      <rect x="16" y="11" width="3" height="4" rx="1.5" fill="#0C4A6E" />
      <rect x="16" y="24" width="3" height="9" rx="1.5" fill="#0C4A6E" />
    </svg>
  );
}
