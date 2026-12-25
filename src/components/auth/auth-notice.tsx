export function AuthNotice({ message }: { message: string | null }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[100] flex justify-center px-4 pt-4">
      {message && (
        <div
          role="status"
          aria-live="polite"
          className="animate-suggestion-in pointer-events-auto w-full max-w-md rounded-2xl border border-accent-gold/40 bg-black/90 px-5 py-3 text-center text-sm font-semibold text-accent-gold shadow-2xl"
        >
          {message}
        </div>
      )}
    </div>
  );
}
