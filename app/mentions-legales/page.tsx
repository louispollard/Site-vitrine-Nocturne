import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Mentions légales",
  alternates: {
    canonical: "/mentions-legales"
  }
};

export default function MentionsLegalesPage() {
  const lastUpdated = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(new Date());

  return (
    <div className="container-xl space-y-10 py-12 sm:space-y-12 sm:py-16">
      <section className="brand-outline rounded-[2rem] bg-hero-grid p-7 sm:p-10">
        <p className="section-kicker">Informations légales</p>
        <h1 className="mt-5 font-display text-4xl font-black leading-tight sm:text-6xl">
          Mentions légales
        </h1>
        <p className="section-body mt-4 max-w-3xl">
          Cette page présente les informations légales du site Nocturne.
        </p>
      </section>

      <section className="glass-card p-7 sm:p-10">
        <h2 className="text-2xl font-black sm:text-3xl">Éditeur du site</h2>
        <dl className="mt-6 space-y-4 text-sm sm:text-base">
          <div className="grid gap-1 sm:grid-cols-[220px_1fr]">
            <dt className="font-semibold text-foreground">Nom du service</dt>
            <dd className="text-muted">Nocturne</dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[220px_1fr]">
            <dt className="font-semibold text-foreground">Contact</dt>
            <dd className="text-muted">
              <Link href={`mailto:${CONTACT_EMAIL}`} className="underline decoration-border hover:text-foreground">
                {CONTACT_EMAIL}
              </Link>
            </dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[220px_1fr]">
            <dt className="font-semibold text-foreground">Responsable de publication</dt>
            <dd className="text-muted">Nocturne</dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[220px_1fr]">
            <dt className="font-semibold text-foreground">Raison sociale</dt>
            <dd className="text-muted">NOCTURNE</dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[220px_1fr]">
            <dt className="font-semibold text-foreground">Forme juridique</dt>
            <dd className="text-muted">Société par actions simplifiée (SAS)</dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[220px_1fr]">
            <dt className="font-semibold text-foreground">Adresse du siège</dt>
            <dd className="text-muted">3 Avenue Bernard Hirsch, 95000 Cergy</dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[220px_1fr]">
            <dt className="font-semibold text-foreground">Numéro d&apos;immatriculation</dt>
            <dd className="text-muted">100 709 021 R.C.S. Pontoise</dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[220px_1fr]">
            <dt className="font-semibold text-foreground">TVA intracommunautaire</dt>
            <dd className="text-muted">Non applicable à ce jour</dd>
          </div>
        </dl>
      </section>

      <section className="glass-card p-7 sm:p-10">
        <h2 className="text-2xl font-black sm:text-3xl">Hébergement</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Le site est hébergé par Vercel. Pour plus d&apos;informations :{" "}
          <Link
            href="https://vercel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-border hover:text-foreground"
          >
            vercel.com
          </Link>
          .
        </p>
      </section>

      <section className="glass-card p-7 sm:p-10">
        <h2 className="text-2xl font-black sm:text-3xl">Propriété intellectuelle</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Les éléments présents sur ce site (textes, identité visuelle, éléments graphiques,
          composants et structure) sont protégés par le droit applicable. Toute reproduction,
          représentation, adaptation ou exploitation, totale ou partielle, sans autorisation
          préalable est interdite.
        </p>
      </section>

      <section className="glass-card p-7 sm:p-10">
        <h2 className="text-2xl font-black sm:text-3xl">Responsabilité</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Nocturne s&apos;efforce de fournir des informations exactes et à jour sur ce site,
          sans garantie d&apos;exhaustivité ou d&apos;absence d&apos;erreur. L&apos;éditeur ne peut être tenu
          responsable d&apos;un usage inadapté des informations publiées.
        </p>
      </section>

      <section className="glass-card p-7 sm:p-10">
        <h2 className="text-2xl font-black sm:text-3xl">Données personnelles</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Les modalités de traitement des données personnelles sont décrites dans la page{" "}
          <Link href="/confidentialite" className="underline decoration-border hover:text-foreground">
            Confidentialité
          </Link>
          .
        </p>
        <p className="mt-4 text-xs text-muted">Dernière mise à jour : {lastUpdated}.</p>
      </section>
    </div>
  );
}
