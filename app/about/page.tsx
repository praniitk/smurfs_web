import ContactForm from './ContactForm';

export const metadata = { title: 'About / Contact — Shripati Console' };

export default function AboutPage() {
  return (
    <div className="py-14 grid md:grid-cols-2 gap-16">
      <section>
        <p className="font-mono text-[11px] tracking-widest2 text-console-amber mb-4">ABOUT</p>
        <h1 className="font-display text-4xl mb-5">About this console</h1>
        <p className="text-console-dim leading-relaxed mb-4">
          This site is a personal console with four running channels: a
          full-resolution store gallery, a stocks watchlist, a log of ML
          studies, and notes from ongoing AI agent research. It's built and
          shipped in phases — the overview page always reflects whichever
          channels are live.
        </p>
        <p className="text-console-dim leading-relaxed">
          Built with Next.js, deployed on Vercel, and pointed at a domain
          registered through GoDaddy.
        </p>
      </section>

      <section>
        <p className="font-mono text-[11px] tracking-widest2 text-console-amber mb-4">CONTACT</p>
        <h2 className="font-display text-3xl mb-5">Get in touch</h2>
        <ContactForm />
      </section>
    </div>
  );
}
