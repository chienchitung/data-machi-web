/* Long-shaft arrow; the shaft extends on hover of the parent .read-link-host. */
export function ReadArrow() {
  return (
    <svg className="read-arrow" viewBox="0 0 26 12" width="26" height="12" fill="none" aria-hidden="true">
      <path className="read-arrow-shaft" d="M0 6h24" />
      <path className="read-arrow-head" d="M19 1.5 24.5 6 19 10.5" />
    </svg>
  );
}
