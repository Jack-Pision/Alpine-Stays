export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16 2L4 28h6l6-14 6 14h6L16 2z"
        fill="currentColor"
      />
      <path
        d="M16 2L4 28h6l6-14"
        fill="currentColor"
        opacity="0.6"
      />
    </svg>
  );
}
