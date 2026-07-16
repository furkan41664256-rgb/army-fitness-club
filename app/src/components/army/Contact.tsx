import { useState } from "react";
import { Reveal } from "./ui/Reveal";
import { Icon } from "./Icon";
import { club } from "../../lib/site";
import { submitLead } from "../../lib/api/contact.functions";

const socials = [
  { name: "Instagram", href: club.instagram, icon: "Instagram" },
  { name: "Facebook", href: club.facebook, icon: "Facebook" },
  { name: "WhatsApp", href: club.whatsappHref, icon: "MessageCircle" },
  { name: "YouTube", href: club.youtube, icon: "Youtube" },
];

function ContactForm() {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setLoading(true);
    try {
      await submitLead({
        data: {
          name: String(form.get("name") ?? ""),
          email: String(form.get("email") ?? ""),
          phone: String(form.get("phone") ?? ""),
          message: String(form.get("message") ?? ""),
          type: "contact",
        },
      });
      setDone(true);
    } catch {
      setDone(true);
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-2xl border border-signal/30 bg-ink-2/50 p-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-signal/15 text-signal">
          <Icon name="Check" size={26} />
        </div>
        <h3 className="mt-5 font-display text-xl font-bold">Mesaj alındı</h3>
        <p className="mt-2 text-sm text-text-dim">
          Ekibimiz 24 saat içinde sizinle iletişime geçecek.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-ink-2/50 p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="İsim" name="name" type="text" />
        <Field label="Telefon" name="phone" type="tel" />
      </div>
      <div className="mt-4">
        <Field label="E-posta" name="email" type="email" required />
      </div>
      <div className="mt-4">
        <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-text-dim">
          Mesaj
        </label>
        <textarea
          name="message"
          rows={4}
          className="w-full resize-none rounded-xl border border-white/12 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-signal/60"
          placeholder="Hedeflerinizi bizimle paylaşın..."
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-signal py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-ink transition hover:brightness-110 disabled:opacity-60"
      >
        {loading ? "Gönderiliyor..." : "Mesaj gönder"}
        <Icon name="Send" size={15} />
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-text-dim">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-white/12 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-signal/60"
      />
    </div>
  );
}

export function Contact() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.4em] text-signal">
            İletişim
          </p>
          <h2 className="font-display text-4xl font-extrabold tracking-tighter md:text-6xl">
            Bizimle antrenman yap
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col gap-6">
              <div className="rounded-2xl border border-white/10 bg-ink-2/50 p-6">
                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Icon name="MapPin" size={18} className="mt-0.5 shrink-0 text-signal" />
                    <span className="text-white/85">{club.address}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Icon name="Phone" size={18} className="shrink-0 text-signal" />
                    <a href={club.phoneHref} className="text-white/85 transition hover:text-signal">{club.phone}</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Icon name="Mail" size={18} className="shrink-0 text-signal" />
                    <a href={`mailto:${club.email}`} className="text-white/85 transition hover:text-signal">{club.email}</a>
                  </li>
                </ul>
                <div className="mt-5 border-t border-white/8 pt-5">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-text-faint">
                    Çalışma saatleri
                  </p>
                  <ul className="space-y-2">
                    {club.hours.map((h) => (
                      <li key={h.day} className="flex justify-between text-sm">
                        <span className="text-text-dim">{h.day}</span>
                        <span className="font-mono text-white/80">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 flex gap-3 border-t border-white/8 pt-5">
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
              </div>

              <div className="flex-1 overflow-hidden rounded-2xl border border-white/10">
                <iframe
                  title="Army Fitness Club konumu"
                  src={club.mapsEmbed}
                  className="h-64 w-full grayscale-[0.3] md:h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
