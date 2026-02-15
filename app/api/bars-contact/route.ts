import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE_URL } from "@/lib/constants";

export const runtime = "nodejs";

type BarsPayload = {
  establishmentName?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  address?: string;
  message?: string;
  consent?: boolean;
  website?: string;
  submittedAt?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 6;
const MIN_FORM_FILL_MS = 1500;
const MAX_TEXT_LENGTH = {
  establishmentName: 120,
  contactName: 120,
  email: 190,
  phone: 40,
  address: 220,
  message: 2500,
  website: 0,
  submittedAt: 40
} as const;
const requestLog = new Map<string, { count: number; windowStart: number }>();

function normalizePayload(payload: BarsPayload): BarsPayload {
  return {
    establishmentName: payload.establishmentName?.trim(),
    contactName: payload.contactName?.trim(),
    email: payload.email?.trim(),
    phone: payload.phone?.trim(),
    address: payload.address?.trim(),
    message: payload.message?.trim(),
    consent: Boolean(payload.consent),
    website: payload.website?.trim(),
    submittedAt: payload.submittedAt?.trim()
  };
}

function validate(payload: BarsPayload) {
  if (payload.establishmentName && payload.establishmentName.length > MAX_TEXT_LENGTH.establishmentName) {
    return "Le nom de l'établissement est trop long.";
  }

  if (payload.contactName && payload.contactName.length > MAX_TEXT_LENGTH.contactName) {
    return "Le nom du contact est trop long.";
  }

  if (payload.email && payload.email.length > MAX_TEXT_LENGTH.email) {
    return "L'email est trop long.";
  }

  if (payload.phone && payload.phone.length > MAX_TEXT_LENGTH.phone) {
    return "Le téléphone est trop long.";
  }

  if (payload.address && payload.address.length > MAX_TEXT_LENGTH.address) {
    return "L'adresse est trop longue.";
  }

  if (payload.message && payload.message.length > MAX_TEXT_LENGTH.message) {
    return "Le message est trop long.";
  }

  if (payload.submittedAt && payload.submittedAt.length > MAX_TEXT_LENGTH.submittedAt) {
    return "Requête invalide.";
  }

  if (!payload.establishmentName) {
    return "Le nom de l'établissement est obligatoire.";
  }

  if (!payload.contactName) {
    return "Le nom du contact est obligatoire.";
  }

  if (!payload.email) {
    return "L'email est obligatoire.";
  }

  if (!emailPattern.test(payload.email)) {
    return "Saisissez un email valide.";
  }

  if (!payload.message) {
    return "Le message est obligatoire.";
  }

  if (!payload.consent) {
    return "Le consentement est obligatoire pour être recontacté.";
  }

  return null;
}

function hasSmtpConfig() {
  return (
    process.env.SMTP_HOST &&
    process.env.SMTP_PORT &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.SMTP_FROM
  );
}

function getSmtpConfig() {
  return {
    host: process.env.SMTP_HOST?.trim(),
    port: Number(process.env.SMTP_PORT?.trim() || ""),
    user: process.env.SMTP_USER?.trim(),
    pass: process.env.SMTP_PASS?.trim(),
    from: process.env.SMTP_FROM?.trim()
  };
}

function getPublicSiteOrigin() {
  const fallback = "https://nocturne-codex.vercel.app";

  try {
    return new URL(SITE_URL.trim()).origin;
  } catch {
    return fallback;
  }
}

function getClientIp(request: Request) {
  const xForwardedFor = request.headers.get("x-forwarded-for");
  if (xForwardedFor) {
    return xForwardedFor.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string, now = Date.now()) {
  const current = requestLog.get(ip);

  if (!current || now - current.windowStart > RATE_LIMIT_WINDOW_MS) {
    requestLog.set(ip, { count: 1, windowStart: now });
    return false;
  }

  current.count += 1;
  requestLog.set(ip, current);

  return current.count > RATE_LIMIT_MAX_REQUESTS;
}

function isSuspiciouslyFastSubmission(submittedAt: string | undefined, now = Date.now()) {
  if (!submittedAt) {
    return false;
  }

  const submittedAtMs = Number(submittedAt);
  if (!Number.isFinite(submittedAtMs)) {
    return false;
  }

  const elapsed = now - submittedAtMs;
  if (elapsed < 0) {
    return false;
  }

  return elapsed < MIN_FORM_FILL_MS;
}

export async function POST(request: Request) {
  let payload: BarsPayload;

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { message: "Trop de tentatives. Merci de réessayer dans quelques minutes." },
      { status: 429 }
    );
  }

  try {
    payload = normalizePayload((await request.json()) as BarsPayload);
  } catch {
    return NextResponse.json({ message: "Requête invalide." }, { status: 400 });
  }

  // Champ piège anti-bot : doit rester vide côté utilisateur réel.
  if (payload.website && payload.website.length > MAX_TEXT_LENGTH.website) {
    return NextResponse.json({ message: "Votre demande a bien été envoyée." });
  }

  // Les bots soumettent souvent le formulaire en moins d'une seconde.
  if (isSuspiciouslyFastSubmission(payload.submittedAt)) {
    return NextResponse.json({ message: "Votre demande a bien été envoyée." });
  }

  const error = validate(payload);

  if (error) {
    return NextResponse.json({ message: error }, { status: 400 });
  }

  const inboxEmail = process.env.NOCTURNE_INBOX_EMAIL;
  if (!inboxEmail) {
    return NextResponse.json(
      { message: "NOCTURNE_INBOX_EMAIL manquant côté serveur." },
      { status: 500 }
    );
  }

  const textMessage = [
    `Nom de l'établissement: ${payload.establishmentName}`,
    `Nom du contact: ${payload.contactName}`,
    `Email: ${payload.email}`,
    `Téléphone: ${payload.phone || "Non renseigné"}`,
    `Quartier/Adresse: ${payload.address || "Non renseigné"}`,
    `Consentement: ${payload.consent ? "Oui" : "Non"}`,
    "",
    "Message:",
    payload.message
  ].join("\n");

  try {
    if (hasSmtpConfig()) {
      const smtp = getSmtpConfig();
      try {
        const transporter = nodemailer.createTransport({
          host: smtp.host,
          port: smtp.port,
          secure: smtp.port === 465,
          auth: {
            user: smtp.user,
            pass: smtp.pass
          }
        });

        await transporter.sendMail({
          from: smtp.from,
          to: inboxEmail,
          replyTo: payload.email,
          subject: "Nouvelle demande bar - Nocturne",
          text: textMessage
        });

        if (payload.email) {
          await transporter.sendMail({
            from: smtp.from,
            to: payload.email,
            subject: "Nocturne - Demande bien reçue",
            text:
              "Merci pour votre message. Nous avons bien reçu votre demande et nous revenons vers vous rapidement."
          });
        }

        return NextResponse.json({ message: "Votre demande a bien été envoyée." });
      } catch (smtpError) {
        console.error("[bars-contact] SMTP error, fallback attempt", smtpError);
      }
    }

    if (process.env.FORMSPREE_ENDPOINT) {
      const siteOrigin = getPublicSiteOrigin();

      const res = await fetch(process.env.FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: siteOrigin,
          Referer: `${siteOrigin}/`,
          "User-Agent": "NocturneVitrine/1.0"
        },
        body: JSON.stringify({
          _subject: "Nouvelle demande bar - Nocturne",
          _captcha: "false",
          establishmentName: payload.establishmentName,
          contactName: payload.contactName,
          email: payload.email,
          phone: payload.phone,
          address: payload.address,
          message: payload.message,
          consent: payload.consent
        })
      });

      let providerResponse: { success?: boolean | string; message?: string } | null = null;
      let rawBody = "";

      try {
        rawBody = await res.text();
        providerResponse = JSON.parse(rawBody) as { success?: boolean | string; message?: string };
      } catch {
        providerResponse = null;
      }

      const providerSuccess =
        providerResponse?.success === true || providerResponse?.success === "true";

      if (!res.ok || (providerResponse && providerResponse.success !== undefined && !providerSuccess)) {
        const fallbackMessage =
          rawBody.includes("Activation")
            ? "Le formulaire email est presque prêt: ouvrez l'email d'activation reçu et cliquez sur le lien."
            : "Impossible d'envoyer via l'endpoint de fallback.";

        return NextResponse.json(
          {
            message:
              providerResponse?.message ||
              fallbackMessage
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        message: "Votre demande a bien été envoyée (Formspree)."
      });
    }

    return NextResponse.json(
      {
        message:
          "Configuration email manquante: configurez SMTP_* (recommandé) ou FORMSPREE_ENDPOINT."
      },
      { status: 500 }
    );
  } catch (error) {
    console.error("[bars-contact] send error", error);
    return NextResponse.json(
      { message: "Erreur serveur lors de l'envoi du message." },
      { status: 500 }
    );
  }
}
