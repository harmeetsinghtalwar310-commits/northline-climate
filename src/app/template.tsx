/**
 * Page transition. A template re-mounts on every navigation, so the CSS
 * animations replay: the page lifts in and a warm-to-cool line sweeps the top.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="page-sweep" aria-hidden="true" />
      <div className="page-enter">{children}</div>
    </>
  );
}
