import Link from "next/link";
import { CONTACT_EMAIL, INSTAGRAM_URL, LINKTREE_URL } from "@/lib/constants";
import { Logo } from "@/components/logo";
import { DownloadLink } from "@/components/download-link";

export function SiteFooter() {
  const hasInstagramUrl = INSTAGRAM_URL.startsWith("http");
  const hasContactEmail = CONTACT_EMAIL.includes("@") && !CONTACT_EMAIL.includes("{");

  return (
    <footer className="mt-24 border-t border-border/70 bg-backgroundAlt/35 py-12">
      <div className="container-xl space-y-9">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-start">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Nocturne réunit offres et événements du soir dans une expérience simple à lire,
              simple à utiliser.
            </p>
            <div className="flex flex-wrap gap-2 text-xs text-muted">
              <span className="rounded-full border border-border/80 px-3 py-1">@nocturne_app</span>
              <span className="rounded-full border border-border/80 px-3 py-1">{CONTACT_EMAIL}</span>
            </div>
          </div>

          <nav
            aria-label="Liens du footer"
            className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-muted sm:grid-cols-3"
          >
            {hasInstagramUrl ? (
              <Link
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                Instagram
              </Link>
            ) : (
              <span className="opacity-70">Instagram</span>
            )}
            <DownloadLink source="footer" scroll className="hover:text-foreground">
              Télécharger l&apos;app
            </DownloadLink>
            <Link href={LINKTREE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              Linktree
            </Link>
            {hasContactEmail ? (
              <Link href={`mailto:${CONTACT_EMAIL}`} className="hover:text-foreground">
                Contact
              </Link>
            ) : (
              <span className="opacity-70">Contact</span>
            )}
            <Link href="/clients" scroll className="hover:text-foreground">
              Clients
            </Link>
            <Link href="/bars" scroll className="hover:text-foreground">
              Bars
            </Link>
            <Link href="/nocturnes" scroll className="hover:text-foreground">
              Nocturnes
            </Link>
            <Link href="/mentions-legales" scroll className="hover:text-foreground">
              Mentions légales
            </Link>
            <Link href="/confidentialite" scroll className="hover:text-foreground">
              Confidentialité
            </Link>
          </nav>
        </div>

        <div className="soft-divider" />
        <p className="text-xs text-muted">© Nocturne</p>
      </div>
    </footer>
  );
}
