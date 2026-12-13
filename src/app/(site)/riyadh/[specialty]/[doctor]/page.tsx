import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { connection } from "next/server";
import { FavoriteButton } from "@/components/FavoriteButton";
import { ArrowIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { ShareButton } from "@/components/ShareButton";
import { DoctorPhoto } from "@/components/DoctorPhoto";
import { ContactButtons } from "@/components/ContactButtons";
import { getDb } from "@/lib/db/client";
import { getPublicDoctor } from "@/lib/data/doctors";
import { displayName, formatDate, doctorPath, specialtyName, specialtyPath } from "@/lib/doctors";
import { doctorBreadcrumb, doctorDescription, doctorJsonLd, pageMetadata } from "@/lib/seo";
import { SPECIALTY_PAGES } from "@/lib/specialty-content";

async function load(props: PageProps<"/riyadh/[specialty]/[doctor]">) {
  await connection();
  const { specialty, doctor } = await props.params;
  const d = await getPublicDoctor(await getDb(), doctor);
  return { d, specialty };
}

export async function generateMetadata(props: PageProps<"/riyadh/[specialty]/[doctor]">): Promise<Metadata> {
  const { d } = await load(props);
  if (!d) return { title: "الصفحة غير موجودة", robots: { index: false, follow: false } };
  return pageMetadata({
    title: `${displayName(d)}، ${d.role} في الرياض`,
    description: doctorDescription(d),
    path: doctorPath(d),
    noindex: d.demo, // demo profiles never go to search engines
  });
}

export default async function DoctorPage(props: PageProps<"/riyadh/[specialty]/[doctor]">) {
  const { d, specialty } = await load(props);
  if (!d) notFound();
  if (d.specialty !== specialty) permanentRedirect(doctorPath(d));

  const mapUrl = d.mapUrl;
  const src = `المصدر: ${d.source} · آخر تحقق ${formatDate(d.checkedAt)}`;
  const page = SPECIALTY_PAGES[d.specialty];

  return (
    <article className="wrap detail">
      <JsonLd data={[doctorJsonLd(d), doctorBreadcrumb(d)]} />

      <div className="detail-bar">
        <Link href={specialtyPath(d.specialty)} className="round-btn glass" aria-label={`رجوع إلى ${page.title}`}>
          <ArrowIcon size={22} />
        </Link>
        <div className="detail-bar__end">
          <ShareButton title={displayName(d)} />
          <FavoriteButton slug={d.slug} name={displayName(d)} className="round-btn glass" />
        </div>
      </div>

      <header className="letterhead">
        <DoctorPhoto doctor={d} size="lg" />
        <h1 className="letterhead__name">{displayName(d)}</h1>
        <p className="letterhead__role">
          {d.role} · {d.hospital}
        </p>
        <p className="letterhead__tags">
          <Link href={specialtyPath(d.specialty)} className="label">
            {specialtyName(d.specialty)}
          </Link>
          {d.demo && <span className="label label--demo">ملف تجريبي</span>}
        </p>
      </header>
      <div className="rule" aria-hidden="true" />

      {d.bio && (
        <section className="part" aria-labelledby="bio-title">
          <h2 id="bio-title" className="part__title">
            نبذة
          </h2>
          <p>{d.bio}</p>
        </section>
      )}

      {d.treats.length > 0 && (
        <section className="part" aria-labelledby="treats-title">
          <h2 id="treats-title" className="part__title">
            {d.specialty === "physio" ? "يساعد في" : "يعالج"}
          </h2>
          <ul className="treats">
            {d.treats.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="part" aria-labelledby="facts-title">
        <h2 id="facts-title" className="part__title">
          المعلومات
        </h2>
        <dl className="facts">
          <div>
            <dt>العيادة</dt>
            <dd>{d.hospital}</dd>
          </div>
          <div>
            <dt>الحي</dt>
            <dd>
              {d.district}
              {mapUrl && !d.demo && (
                <>
                  {" · "}
                  <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="link">
                    الخريطة
                  </a>
                </>
              )}
            </dd>
          </div>
          {d.yearsExperience !== null && (
            <div>
              <dt>الخبرة</dt>
              <dd>{d.yearsExperience} سنة</dd>
            </div>
          )}
          {d.languages.length > 0 && (
            <div>
              <dt>اللغات</dt>
              <dd>{d.languages.join("، ")}</dd>
            </div>
          )}
        </dl>
        {/* one source for the whole profile: every fact above comes from it */}
        <span className="src">{src}</span>
      </section>

      <p className="fix">
        <Link href={`/corrections?profile=${d.slug}`} className="link">
          طلب تصحيح أو إزالة
        </Link>
        <small>إن وجدت معلومة غير دقيقة في هذا الملف فراسلنا بالبريد.</small>
      </p>

      <div className="dock glass">
        <ContactButtons doctor={d} long />
      </div>
    </article>
  );
}
