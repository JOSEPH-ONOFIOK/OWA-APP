/** The admin console is designed for a computer, so small screens get a short notice instead. */
export default function ConsoleLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="lg:hidden min-h-dvh flex flex-col items-center justify-center px-8 text-center bg-white">
        <h1 className="text-xl font-bold text-slate-950">OWA Admin works on a computer</h1>
        <p className="mt-2 text-sm text-slate-500 max-w-xs">Please open this page on a larger screen to manage the transport network.</p>
      </div>
      <div className="owa-v2-console hidden lg:block">{children}</div>
    </>
  );
}
