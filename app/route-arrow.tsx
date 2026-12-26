const STOPS = [5, 23, 41, 59, 77];

/* Five stops, one per day in the section. The first is filled because the
   link opens that day; hovering the card fills the rest in order. */
export function RouteArrow() {
  return (
    <svg className="route-arrow" viewBox="0 0 98 14" width="98" height="14" fill="none" aria-hidden="true">
      <path d="M5 7h90M90 2l5.5 5L90 12" />
      {STOPS.map((x) => (
        <circle key={x} cx={x} cy="7" r="3.6" />
      ))}
    </svg>
  );
}
