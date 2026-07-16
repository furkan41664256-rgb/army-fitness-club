import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportHiggsfieldError } from "../lib/higgsfield-error-reporting";
import appMetaJson from "../app-meta.json";

import { SmoothScroll } from "../components/army/effects/SmoothScroll";
import { ScrollProgress } from "../components/army/effects/ScrollProgress";
import { Cursor } from "../components/army/effects/Cursor";
import { MouseGlow } from "../components/army/effects/MouseGlow";
import { ParticleField } from "../components/army/effects/ParticleField";
import { ClientOnly } from "../components/army/ui/ClientOnly";
import { Navbar } from "../components/army/Navbar";
import { Footer } from "../components/army/Footer";
import { Loader } from "../components/army/Loader";
import { StructuredData } from "../components/army/StructuredData";

declare const __HF_DESIGN_INSPECTOR__: boolean;

const DEFAULT_TITLE = "Army Fitness Club | Luxury Gym in Mersin";
const DEFAULT_DESCRIPTION =
  "Army Fitness Club is a premium fitness center in Mersin, Turkey. Train like a soldier with elite coaches, Technogym-grade equipment and 24/7 motivation.";

type AppMeta = {
  og_title?: string | null;
  og_description?: string | null;
  og_image_url?: string | null;
  favicon_url?: string | null;
  og_video_url?: string | null;
};

const appMeta = appMetaJson as AppMeta;

const APP_HOST_ZONES = ["higgsfield.app", "higgsfield-dev.app"];

function toOwnAssetUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  if (value.startsWith("/")) return value;
  try {
    const u = new URL(value);
    const isAppHost = APP_HOST_ZONES.some(
      (zone) => u.hostname === zone || u.hostname.endsWith(`.${zone}`),
    );
    if (isAppHost) return u.pathname + u.search;
    return value;
  } catch {
    return value;
  }
}

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap";

function buildHead(meta: AppMeta) {
  const title = meta.og_title ?? DEFAULT_TITLE;
  const description = meta.og_description ?? DEFAULT_DESCRIPTION;
  const ogImage = toOwnAssetUrl(meta.og_image_url);
  const favicon = toOwnAssetUrl(meta.favicon_url);
  const ogVideo = toOwnAssetUrl(meta.og_video_url);

  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title },
      { name: "description", content: description },
      { name: "author", content: "Army Fitness Club" },
      { name: "theme-color", content: "#050505" },
      { name: "keywords", content: "gym Mersin, fitness club, personal trainer Mersin, luxury gym Turkey, Army Fitness Club" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "tr_TR" },
      { name: "twitter:card", content: ogImage ? "summary_large_image" : "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(ogImage
        ? [
            { property: "og:image", content: ogImage },
            { name: "twitter:image", content: ogImage },
          ]
        : []),
      ...(ogVideo ? [{ property: "og:video", content: ogVideo }] : []),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
      { rel: "stylesheet", href: FONT_HREF },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "icon", type: "image/svg+xml", href: "/assets/favicon.svg" },
      ...(favicon
        ? [
            { rel: "icon", href: favicon, sizes: "192x192" },
            { rel: "icon", href: favicon, sizes: "512x512" },
            { rel: "apple-touch-icon", href: "/assets/apple-touch-icon.png", sizes: "180x180" },
          ]
        : []),
    ],
  };
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-5 px-6 text-center">
      <span className="font-mono text-sm uppercase tracking-[0.3em] text-signal">Error 404</span>
      <h1 className="font-display text-5xl font-extrabold tracking-tighter md:text-7xl">
        Lost the trail.
      </h1>
      <p className="max-w-md text-text-dim">
        This page does not exist or has been moved. Fall back to base.
      </p>
      <Link
        to="/"
        className="mt-2 inline-flex items-center gap-2 rounded-full border border-signal/60 px-6 py-3 font-mono text-xs uppercase tracking-widest text-signal transition hover:bg-signal hover:text-ink"
      >
        Return Home
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportHiggsfieldError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="font-display text-4xl font-bold tracking-tight">Mission interrupted</h1>
      <p className="max-w-sm text-text-dim">
        Something went wrong on our end. Try again or head back home.
      </p>
      <div className="mt-2 flex gap-3">
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="rounded-full bg-signal px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition hover:brightness-110"
        >
          Try again
        </button>
        <Link
          to="/"
          className="rounded-full border border-white/15 px-6 py-3 font-mono text-xs uppercase tracking-widest text-white/80 transition hover:border-white/40"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => buildHead(appMeta),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="default-dark" style={{ colorScheme: "dark" }}>
      <head>
        <HeadContent />
      </head>
      <body
        className="min-h-dvh bg-ink text-white antialiased"
        style={{ backgroundColor: "#050505", color: "#ffffff" }}
      >
        <StructuredData />
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    if (!__HF_DESIGN_INSPECTOR__) return;
    void import("../module/design-inspector/runtime")
      .then(({ installHiggsfieldDesignInspector }) => {
        installHiggsfieldDesignInspector();
      })
      .catch((error) => {
        reportHiggsfieldError(
          error instanceof Error ? error : new Error("Failed to load design inspector"),
          { boundary: "higgsfield_design_inspector_import" },
        );
      });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <SmoothScroll>
        <Loader />
        <ClientOnly>
          <ScrollProgress />
        </ClientOnly>
        <ClientOnly>
          <Cursor />
          <ParticleField />
          <MouseGlow />
        </ClientOnly>
        <Navbar />
        <main className="relative z-10">
          <Outlet />
        </main>
        <Footer />
      </SmoothScroll>
    </QueryClientProvider>
  );
}
