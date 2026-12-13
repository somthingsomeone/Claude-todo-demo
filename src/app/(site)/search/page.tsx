import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { DoctorCard } from "@/components/DoctorCard";
import { SearchField, SpecialtyChips } from "@/components/Search";
import { getDb } from "@/lib/db/client";
import { listPublicDoctors } from "@/lib/data/doctors";
import { filterDoctors } from "@/lib/doctors";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "البحث",
  description: "ابحث في بانيفو باسم الطبيب أو العيادة أو الحالة.",
  path: "/search",
  noindex: true,
});

/** Server-rendered search: works without JavaScript and keeps the query in the address. */
export default async function SearchPage(props: PageProps<"/search">) {
  await connection();
  const raw = (await props.searchParams).q;
  const q = (typeof raw === "string" ? raw : "").slice(0, 80).trim();
  const all = await listPublicDoctors(await getDb());
  const results = q ? filterDoctors(all, { query: q }) : all;

  return (
    <div className="wrap page">
      <h1 className="page__title">البحث</h1>
      <div className="rule" aria-hidden="true" />
      <SearchField query={q} />
      <SpecialtyChips />
      <section className="sect" aria-labelledby="results-title">
        <div className="sect__head">
          <h2 id="results-title" className="sect__title">
            {q ? `نتائج «${q}»` : "جميع الأطباء"}
          </h2>
          <span className="more">{results.length} {results.length === 1 ? "نتيجة" : "نتائج"}</span>
        </div>
        <div className="rule" aria-hidden="true" />
        {results.length > 0 ? (
          <div className="cards">
            {results.map((d) => (
              <DoctorCard key={d.slug} doctor={d} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <p className="empty__title">لا توجد نتائج</p>
            <p className="muted">جرّب كلمة أخرى، مثل اسم الحي أو الحالة.</p>
            <Link href="/search" className="btn btn--quiet">
              عرض جميع الأطباء
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
