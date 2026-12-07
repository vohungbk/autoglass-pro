/** Arrow inside a button or link that moves right while its `group` parent is hovered. */
export function ArrowNudge() {
  return (
    <span
      aria-hidden="true"
      className="transition-emphasis inline-block motion-safe:group-hover:translate-x-1"
    >
      →
    </span>
  );
}
