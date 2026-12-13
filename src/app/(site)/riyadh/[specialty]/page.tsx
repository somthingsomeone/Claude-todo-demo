import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { DoctorCard } from "@/components/DoctorCard";
import { PlusIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { SpecialtyChips } from "@/components/Search";
import { getDb } from "@/lib/db/client";
import { listPublicDoctors } from "@/lib/data/doctors";
import { isSpecialty, specialtyPath } from "@/lib/doctors";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { SPECIALTY_ORDER, SPECIALTY_PAGES } from "@/lib/specialty-content";

export function generateStaticParams() {
  return SPECIALTY_ORDER.map((specialty) => ({ specialty }));
}

export async function generateMetadata(props: PageProps<"/riyadh/[specialty]">): Promise<Metadata> {
  const { specialty } = await props.params;
  if (!isSpecialty(specialty)) return { title: "الصفحة غير موجودة", robots: { index: false, follow: false } };
  const page = SPECIALTY_PAGES[specialty];
  return pageMetadata({ title: page.title, description: page.description, path: specialtyPath(specialty) });
}

export default async function SpecialtyLanding(props: PageProps<"/riyadh/[specialty]">) {
  const { specialty } = await props.params;
  if (!isSpecialty(specialty)) notFound();
  const page = SPECIALTY_PAGES[specialty];
  await connection();
  const doctors = await listPublicDoctors(await getDb(), { specialty });

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "الرئيسية", path: "/" },
            { name: page.title, path: specialtyPath(specialty) },
          ]),
          faqJsonLd(page.faqs),
        ]}
      />

      <div className="wrap page">
        <nav className="crumbs" aria-label="مسار الصفحة">
          <Link href="/">الرئيسية</Link>
          <span className="crumbs__sep" aria-hidden="true">/</span>
          <span aria-current="page">{page.title}</span>
        </nav>
        <h1 className="page__title">{page.title}</h1>
        <div className="rule" aria-hidden="true" />
        <p className="page__lede">{page.intro}</p>
        <SpecialtyChips current={specialty} />

        <section className="sect" aria-labelledby="list-title">
          <div className="sect__head">
            <h2 id="list-title" className="sect__title">
              {doctors.length > 0 ? `${doctors.length} ${doctors.length === 1 ? "طبيب" : doctors.length === 2 ? "طبيبان" : "أطباء"}` : "الأطباء"}
            </h2>
          </div>
          <div className="rule" aria-hidden="true" />
          {doctors.length > 0 ? (
            <div className="cards">
              {doctors.map((d) => (
                <DoctorCard key={d.slug} doctor={d} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <p className="empty__title">لا توجد ملفات منشورة في هذا التخصص بعد</p>
              <p className="muted">نضيف الأطباء بعد موافقتهم والتحقق من معلوماتهم.</p>
              <Link href="/" className="btn btn--quiet">
                تصفّح التخصصات الأخرى
              </Link>
            </div>
          )}
        </section>

        <section className="sect" aria-labelledby="faq-title">
          <div className="sect__head">
            <h2 id="faq-title" className="sect__title">
              أسئلة شائعة
            </h2>
          </div>
          <div className="rule" aria-hidden="true" />
          <div className="faq">
            {page.faqs.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <PlusIcon size={22} className="icon" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p className="updated">
            معلومات عامة وليست استشارة طبية. للتشخيص والعلاج راجع طبيبك، وفي الحالات الطارئة اتصل بالرقم 997 أو 911.
          </p>
        </section>
      </div>
    </>
  );
}
