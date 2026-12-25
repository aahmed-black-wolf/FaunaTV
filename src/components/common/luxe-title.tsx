export function LuxeTitle({ title }: { title: string }) {
  const cut = title.trimEnd().lastIndexOf(" ");
  if (cut < 0) return <span className="text-luxe">{title}</span>;
  return (
    <>
      <span className="text-silk">{title.slice(0, cut + 1)}</span>
      <span className="text-luxe">{title.slice(cut + 1)}</span>
    </>
  );
}
