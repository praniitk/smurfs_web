export default function Footer() {
  return (
    <footer className="border-t border-console-hairline mt-24">
      <div className="mx-auto max-w-6xl px-5 py-8 flex flex-col sm:flex-row justify-between gap-3 font-mono text-[11px] text-console-dim">
        <span>© {new Date().getFullYear()} Smurfs' Lab — built in phases.</span>
        <span>Deployed on Vercel · domain via GoDaddy</span>
      </div>
    </footer>
  );
}
