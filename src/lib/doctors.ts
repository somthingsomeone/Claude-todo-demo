/**
 * Directory types and helpers shared by the public pages (server and browser).
 * Profiles themselves live in the database (see lib/data/doctors.ts).
 */

export type SpecialtySlug = "dermatology" | "cosmetic" | "eyes" | "dental" | "physio";

export interface Specialty {
  slug: SpecialtySlug;
  name: string;
}

export const SPECIALTIES: Specialty[] = [
  { slug: "dermatology", name: "جلدية" },
  { slug: "cosmetic", name: "تجميل وليزر" },
  { slug: "eyes", name: "عيون" },
  { slug: "dental", name: "أسنان" },
  { slug: "physio", name: "علاج طبيعي" },
];

export interface Doctor {
  slug: string;
  name: string;
  /** "د." for doctors. Physiotherapists are "أخصائي/أخصائية علاج طبيعي" unless a documented title supports "د.". */
  title: string;
  specialty: SpecialtySlug;
  /** e.g. "استشاري جلدية" */
  role: string;
  /** Clinic or hospital name. */
  hospital: string;
  /** The clinic's page slug, when the doctor is linked to a clinic record. */
  clinicSlug: string | null;
  district: string;
  bio: string;
  treats: string[];
  /** Only set when the doctor gave permission to show their photo. */
  photo: string | null;
  languages: string[];
  mapUrl: string | null;
  yearsExperience: number | null;
  /** International format without "+", e.g. 9665XXXXXXXX. Empty when unknown. */
  whatsapp: string;
  /** Clinic phone for calls (digits, 966… or 9200…); empty means call the WhatsApp number. */
  phone: string;
  source: string;
  checkedAt: string;
  /** Last time the profile was edited (YYYY-MM-DD). */
  updatedAt: string;
  demo: boolean;
}

export const CITY = { slug: "riyadh", name: "الرياض" } as const;

/** Clean, descriptive URLs: /riyadh/eyes/<doctor>. */
export const doctorPath = (d: Pick<Doctor, "slug" | "specialty">) => `/${CITY.slug}/${d.specialty}/${d.slug}`;
export const specialtyPath = (s: SpecialtySlug) => `/${CITY.slug}/${s}`;

export function isSpecialty(value: string | null | undefined): value is SpecialtySlug {
  return SPECIALTIES.some((s) => s.slug === value);
}

export function specialtyName(slug: SpecialtySlug): string {
  return SPECIALTIES.find((s) => s.slug === slug)?.name ?? "";
}

/** "د. سارة القحطاني" for doctors; physiotherapists show the name only (their title is shown on its own). */
export function displayName(d: Doctor): string {
  return d.title === "د." ? `د. ${d.name}` : d.name;
}

const ARABIC_VARIANTS: [RegExp, string][] = [
  [/[أإآ]/g, "ا"],
  [/ة/g, "ه"],
  [/ى/g, "ي"],
  [/[ً-ْـ]/g, ""], // harakat + tatweel
];

export function normalizeArabic(text: string): string {
  let out = text.trim().toLowerCase();
  for (const [re, rep] of ARABIC_VARIANTS) out = out.replace(re, rep);
  return out.replace(/\s+/g, " ");
}

export function filterDoctors(
  doctors: Doctor[],
  { specialty, query }: { specialty?: SpecialtySlug | null; query?: string },
): Doctor[] {
  const q = normalizeArabic(query ?? "");
  return doctors.filter((d) => {
    if (specialty && d.specialty !== specialty) return false;
    if (!q) return true;
    const haystack = normalizeArabic(
      [d.name, d.role, d.hospital, d.district, specialtyName(d.specialty), ...d.treats].join(" "),
    );
    return q.split(" ").every((word) => haystack.includes(word));
  });
}

export const WHATSAPP_MESSAGE = "السلام عليكم، وصلتُ إليكم عن طريق بانيفو (PANIVO)، وأودّ الاستفسار عن موعد.";

/** tel: link for the call button: the clinic phone, else the clinic's WhatsApp number. */
export function callLink(d: Pick<Doctor, "phone" | "whatsapp">): string | null {
  const n = d.phone || d.whatsapp;
  if (!n) return null;
  return n.startsWith("966") ? `tel:+${n}` : `tel:${n}`;
}

export function whatsappLink(d: Doctor): string | null {
  if (!d.whatsapp) return null;
  return `https://wa.me/${d.whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
}

/** Formats YYYY-MM-DD as 2026/10/18 (Latin digits, as on Saudi forms). */
export function formatDate(iso: string) {
  return iso.replaceAll("-", "/");
}
