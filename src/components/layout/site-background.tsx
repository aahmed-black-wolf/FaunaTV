export function SiteBackground() {
  return (
    <>
      <div aria-hidden="true" className="site-aurora pointer-events-none fixed inset-0 -z-10">
        <div className="luxe-grid absolute inset-0" />
        <div className="luxe-vignette absolute inset-0" />
      </div>
      <div
        aria-hidden="true"
        className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px]"
      />
    </>
  );
}
