import Link from "next/link";
import type { ReactNode } from "react";
import { isSiteLive } from "@/lib/site";

/** Text page (about, privacy, terms…) with a breadcrumb. `bare` skips the text card. */
export function InfoPage({ title, draft, bare, children }: { title: string; draft?: boolean; bare?: boolean; children: ReactNode }) {
  return (
    <article className="wrap page">
      <nav className="crumbs" aria-label="مسار الصفحة">
        <Link href="/">الرئيسية</Link>
        <span className="crumbs__sep" aria-hidden="true">
          /
        </span>
        <span aria-current="page">{title}</span>
      </nav>
      <h1 className="page__title">{title}</h1>
      <div className="rule" aria-hidden="true" />
      {draft && !isSiteLive() && <p className="label draft-note">مسودة بانتظار مراجعة محامٍ سعودي</p>}
      {bare ? children : <div className="prose">{children}</div>}
    </article>
  );
}
