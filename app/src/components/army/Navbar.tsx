import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Logo, Wordmark } from "./Logo";
import { Icon } from "./Icon";
import { Magnetic } from "./ui/Magnetic";
import { nav, club } from "../../lib/site";
import { cn } from "../../lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "glass-strong border-b border-white/10 py-3"
            : "border-b border-transparent py-5",
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link to="/" className="group flex items-center gap-2.5" aria-label="Army Fitness Club anasayfa">
            <Logo className="h-8 w-8 transition-transform duration-500 group-hover:rotate-3" />
            <Wordmark className="text-lg" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item, i) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    "group relative flex items-center gap-1.5 px-3 py-2 font-mono text-xs tracking-wide transition-colors",
                    isActive(item.to) ? "text-signal" : "text-white/70 hover:text-white",
                  )}
                >
                  <span className="text-[10px] text-white/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-0.5 left-3 h-px bg-signal transition-all duration-300",
                      isActive(item.to) ? "w-[calc(100%-1.5rem)]" : "w-0 group-hover:w-[calc(100%-1.5rem)]",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic className="hidden sm:block" strength={0.5}>
              <a
                href={club.phoneHref}
                aria-label="Bizi arayın"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-signal/60 hover:text-signal"
              >
                <Icon name="Phone" size={17} />
              </a>
            </Magnetic>
            <Magnetic className="hidden sm:block" strength={0.4}>
              <a
                href={club.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-signal px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-ink transition hover:brightness-110"
              >
                <Icon name="MessageCircle" size={15} />
                WhatsApp
              </a>
            </Magnetic>

            <button
              onClick={() => setOpen(true)}
              aria-label="Menüyü aç"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
            >
              <Icon name="Menu" size={18} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between px-5 py-5">
              <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
                <Logo className="h-8 w-8" />
                <Wordmark className="text-lg" />
              </Link>
              <button
                onClick={() => setOpen(false)}
                aria-label="Menüyü kapat"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15"
              >
                <Icon name="X" size={18} />
              </button>
            </div>
            <ul className="flex flex-1 flex-col justify-center gap-2 px-6">
              {nav.map((item, i) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.05 }}
                >
                  <Link
                    to={item.to}
                    className="flex items-baseline gap-4 border-b border-white/5 py-4"
                  >
                    <span className="font-mono text-xs text-signal">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-3xl font-bold tracking-tight">
                      {item.label}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="flex gap-3 px-6 pb-10">
              <a href={club.phoneHref} className="flex-1 rounded-full border border-white/15 py-3 text-center font-mono text-xs uppercase tracking-wider">
                Ara
              </a>
              <a href={club.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-full bg-signal py-3 text-center font-mono text-xs uppercase tracking-wider text-ink">
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
