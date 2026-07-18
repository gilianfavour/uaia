export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[var(--background)] text-slate-700">{children}</div>;
}
