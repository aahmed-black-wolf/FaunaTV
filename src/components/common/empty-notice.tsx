export function EmptyNotice({ children }: { children: React.ReactNode }) {
  return (
    <p
      role="status"
      className="mt-16 rounded-panel border border-edge-hairline bg-surface px-6 py-14 text-center text-body text-neutral-400"
    >
      {children}
    </p>
  );
}
