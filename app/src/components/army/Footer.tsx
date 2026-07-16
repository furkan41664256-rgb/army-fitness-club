import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Logo, Wordmark } from "./Logo";
import { Icon } from "./Icon";
import { nav, programs, club } from "../../lib/site";
import { submitLead } from "../../lib/api/contact.functions";

const socials = [
  { name: "Instagram", href: club.instagram, icon: "Instagram" },
  { name: "Facebook", href: club.facebook, icon: "Facebook" },
  { name: "YouTube", href: club.youtube, icon: "Youtube" },
  { name: "WhatsApp", href: club.whatsappHref, icon: "MessageCircle" },
];

function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await submitLead({ data: { email, type: "newsletter" } });
      setDone(true);
    } catch {
      setDone(true);
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <p className="font-mono text-xs uppercase tracking-widest text-signal">
        Listedesiniz.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-sm items-center gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="E-posta adresiniz"
        aria-label="E-posta adresiniz"
        className="w-full rounded-full border border-white/12 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-signal/60"
      />
      <button
        type="submit"
        disabled={loading}
        aria-label="Abone ol"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-signal text-ink transition hover:brightness-110 disabled:opacity-60"
      >
        <Icon name="ArrowRight" size={16} />
      </button>
    </form>
  );
}

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <Logo className="h-9 w-9" />
              <Wordmark className="text-xl" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-text-dim">
              Asker gibi antrenman yap. {club.addressShort} merkezinde lüks fitness.
            </p>
            <div className="mt-6">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                Bültenimize katıl
              </p>
              <Newsletter />
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
              Menü
            </h4>
            <ul className="space-y-2.5">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-sm text-text-dim transition hover:text-signal">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
              Programlar
            </h4>
            <ul className="space-y-2.5">
              {programs.slice(0, 6).map((p) => (
                <li key={p.name}>
                  <Link to="/classes" className="text-sm text-text-dim transition hover:text-signal">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
              İletişim
            </h4>
            <ul className="space-y-3 text-sm text-text-dim">
              <li className="flex items-start gap-2.5">
                <Icon name="MapPin" size={15} className="mt-0.5 shrink-0 text-signal" />
                <span>{club.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="Phone" size={15} className="shrink-0 text-signal" />
                <a href={club.phoneHref} className="transition hover:text-signal">{club.phone}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="Mail" size={15} className="shrink-0 text-signal" />
                <a href={`mailto:${club.email}`} className="transition hover:text-signal">{club.email}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="Clock" size={15} className="shrink-0 text-signal" />
                <span>Hafta 7 gün açık</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-white/8 pt-8 sm:flex-row">
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-white/70 transition hover:border-signal/60 hover:text-signal"
              >
                <Icon name={s.icon} size={16} />
              </a>
            ))}
          </div>
          <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-wider text-white/40">
            <Link to="/privacy" className="transition hover:text-white/70">Gizlilik</Link>
            <Link to="/terms" className="transition hover:text-white/70">Şartlar</Link>
            <span>© {new Date().getFullYear()} {club.name}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
