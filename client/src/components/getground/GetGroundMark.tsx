/** Small mark for the bottom tab. The real GetGround wordmark is used on their screens. */
export function GetGroundMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      aria-hidden="true"
      fill="currentColor"
    >
      <rect x="1" y="8.5" width="6" height="6" rx="1" opacity="0.55" />
      <rect x="9" y="3.5" width="6" height="11" rx="1" />
    </svg>
  );
}
