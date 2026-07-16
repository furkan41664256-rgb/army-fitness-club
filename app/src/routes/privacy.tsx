import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { club } from "../lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Privacy policy for Army Fitness Club, Mersin." },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-text-faint">
            Last updated: July 2026
          </p>
          <div className="prose-army mt-8 space-y-6">
            <p>{club.name} ("we", "us") respects your privacy. This policy explains what we collect and how we use it.</p>
            <h2 className="font-display text-xl font-bold">Information we collect</h2>
            <p>When you submit a form (contact, free trial, newsletter), we collect the name, email, phone and message you provide. We do not use third-party tracking cookies for advertising.</p>
            <h2 className="font-display text-xl font-bold">How we use it</h2>
            <p>We use your information solely to respond to enquiries, schedule trials, and send membership updates you have requested. We never sell your data.</p>
            <h2 className="font-display text-xl font-bold">Storage</h2>
            <p>Submissions are stored securely on our hosting provider and retained only as long as needed to serve you. You may request deletion at any time.</p>
            <h2 className="font-display text-xl font-bold">Your rights</h2>
            <p>Under applicable law you may access, correct or delete your personal data. To do so, email {club.email}.</p>
            <h2 className="font-display text-xl font-bold">Contact</h2>
            <p>Questions about this policy? Reach us at {club.email} or {club.phone}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
