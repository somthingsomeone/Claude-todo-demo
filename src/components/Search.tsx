import Link from "next/link";
import { SPECIALTIES, type SpecialtySlug, specialtyPath } from "@/lib/doctors";
import { SearchIcon } from "./Icons";

/** The search field. Works without JavaScript (a plain GET to /search). */
export function SearchField({ query = "" }: { query?: string }) {
  return (
    <form className="search" role="search" action="/search" method="get">
      <label htmlFor="q" className="sr-only">
        ابحث عن طبيب
      </label>
      <input
        id="q"
        name="q"
        type="search"
        defaultValue={query}
        placeholder="اسم الطبيب أو العيادة أو الحالة"
        autoComplete="off"
        enterKeyHint="search"
      />
      <button type="submit" className="search__go" aria-label="ابحث">
        <SearchIcon size={22} />
      </button>
    </form>
  );
}

/** The five specialties as text chips; the one you are browsing comes first and stays marked. */
export function SpecialtyChips({ current }: { current?: SpecialtySlug }) {
  return (
    <nav aria-label="التخصصات">
      <ul className="chips-nav">
        {(current
          ? [...SPECIALTIES].sort(
              (a, b) => Number(b.slug === current) - Number(a.slug === current),
            )
          : SPECIALTIES
        ).map((s) => (
          <li key={s.slug}>
            <Link
              href={specialtyPath(s.slug)}
              className="chip"
              aria-current={s.slug === current ? "page" : undefined}
            >
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const TRY = [
  "حب الشباب",
  "تقويم الأسنان",
  "إزالة الشعر بالليزر",
  "آلام الظهر",
  "ضعف النظر",
];

/** The home page's first sheet: a generous search with example searches and the specialties. */
export function SearchSheet() {
  return (
    <section className="sheet" aria-labelledby="sheet-title">
      <div className="wrap">
        <div className="sheet__inner">
          <h1 id="sheet-title" className="sheet__title">
            ابحث عن <em>طبيبك</em> في الرياض
          </h1>
          <p className="sheet__lede">
            أطباء سعوديون يُدرَجون بموافقتهم، وتتواصل مع العيادة مباشرة عبر
            واتساب أو الاتصال.
          </p>
          <SearchField />
          <p className="try">
            <span className="try__label">جرّب:</span>
            {TRY.map((t) => (
              <Link key={t} href={`/search?q=${encodeURIComponent(t)}`}>
                {t}
              </Link>
            ))}
          </p>
          <SpecialtyChips />
        </div>
      </div>
    </section>
  );
}
