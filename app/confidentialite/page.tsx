import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Confidentialité",
  alternates: {
    canonical: "/confidentialite"
  }
};

export default function ConfidentialitePage() {
  const lastUpdated = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(new Date());

  return (
    <div className="container-xl space-y-10 py-12 sm:space-y-12 sm:py-16">
      <section className="brand-outline rounded-[2rem] bg-hero-grid p-7 sm:p-10">
        <p className="section-kicker">Données personnelles</p>
        <h1 className="mt-5 font-display text-4xl font-black leading-tight sm:text-6xl">
          Politique de confidentialité
        </h1>
        <p className="section-body mt-4 max-w-3xl">
          Cette politique explique comment Nocturne traite les données personnelles collectées
          via ce site.
        </p>
      </section>

      <section className="glass-card p-7 sm:p-10">
        <h2 className="text-2xl font-black sm:text-3xl">Responsable du traitement</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Le responsable du traitement des données est NOCTURNE, Société par actions
          simplifiée (SAS), immatriculée sous le numéro 100 709 021 R.C.S. Pontoise,
          dont le siège social est situé 3 Avenue Bernard Hirsch, 95000 Cergy.
        </p>
      </section>

      <section className="glass-card p-7 sm:p-10">
        <h2 className="text-2xl font-black sm:text-3xl">Données collectées</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Lorsque vous utilisez le formulaire bars, nous collectons les informations que vous
          fournissez : nom de l&apos;établissement, nom du contact, email, téléphone (optionnel),
          quartier/adresse (optionnel), message et consentement de recontact.
        </p>
      </section>

      <section className="glass-card p-7 sm:p-10">
        <h2 className="text-2xl font-black sm:text-3xl">Finalités du traitement</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Les données sont utilisées pour répondre à votre demande, vous recontacter à propos
          de Nocturne et assurer le suivi des échanges.
        </p>
      </section>

      <section className="glass-card p-7 sm:p-10">
        <h2 className="text-2xl font-black sm:text-3xl">Base légale</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Le traitement repose sur votre consentement, donné via la case à cocher du formulaire
          de contact.
        </p>
      </section>

      <section className="glass-card p-7 sm:p-10">
        <h2 className="text-2xl font-black sm:text-3xl">Destinataires des données</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Les données sont destinées à l&apos;équipe Nocturne et aux prestataires techniques
          strictement nécessaires au fonctionnement du service (hébergement et envoi d&apos;emails).
        </p>
      </section>

      <section className="glass-card p-7 sm:p-10">
        <h2 className="text-2xl font-black sm:text-3xl">Durée de conservation</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Les données sont conservées pendant le temps nécessaire au traitement de votre demande,
          puis supprimées ou archivées selon les obligations légales applicables.
        </p>
      </section>

      <section className="glass-card p-7 sm:p-10">
        <h2 className="text-2xl font-black sm:text-3xl">Vos droits</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Vous pouvez demander l&apos;accès, la rectification, l&apos;effacement, la limitation ou
          l&apos;opposition au traitement de vos données, ainsi que le retrait de votre consentement.
          Vous pouvez exercer ces droits par email :{" "}
          <Link href={`mailto:${CONTACT_EMAIL}`} className="underline decoration-border hover:text-foreground">
            {CONTACT_EMAIL}
          </Link>
          .
        </p>
      </section>

      <section className="glass-card p-7 sm:p-10">
        <h2 className="text-2xl font-black sm:text-3xl">Cookies</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Le site peut utiliser des cookies techniques nécessaires à son fonctionnement. En cas
          d&apos;ajout de cookies non essentiels, cette page sera mise à jour.
        </p>
      </section>

      <section className="glass-card p-7 sm:p-10">
        <h2 className="text-2xl font-black sm:text-3xl">Contact</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Pour toute question relative à la confidentialité :{" "}
          <Link href={`mailto:${CONTACT_EMAIL}`} className="underline decoration-border hover:text-foreground">
            {CONTACT_EMAIL}
          </Link>
          .
        </p>
        <p className="mt-4 text-xs text-muted">Dernière mise à jour : {lastUpdated}.</p>
      </section>
    </div>
  );
}
