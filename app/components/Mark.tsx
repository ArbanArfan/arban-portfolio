/** Arban's mark: a chess knight. */
export function Mark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#ff6426" />
      <path fill="#fff" d="M33.5 38h-20c-.5-5 6-7 7-13-2.400 1.900-5 2.900-7.800 3.700-2.400.7-4.600-.8-5-3-.4-2 1.400-3.400 2.400-5.400 1.600-4.400 3.200-7.200 7.200-9.600l.2-4.900 3.900 3.600C32 8.800 38 20 33.500 38Z" transform="translate(1.500 1.500) scale(.94)" />
    </svg>
  );
}
