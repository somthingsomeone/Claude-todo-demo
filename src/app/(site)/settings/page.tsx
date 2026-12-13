import type { Metadata } from "next";
import Link from "next/link";
import { ClearFavorites } from "@/components/ClearFavorites";
import { ChevronIcon } from "@/components/Icons";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "الإعدادات",
  description: "التعريف ببانيفو، والشروط والخصوصية، وطلب التصحيح.",
  path: "/settings",
  noindex: true,
});

const LINKS = [
  { href: "/intro", label: "ما هو بانيفو؟" },
  { href: "/about", label: "من نحن وكيف نتحقق" },
  { href: "/terms", label: "الشروط والأحكام" },
  { href: "/privacy", label: "سياسة الخصوصية" },
  { href: "/corrections", label: "طلب تصحيح أو إزالة" },
];

export default function SettingsPage() {
  return (
    <section className="wrap page" aria-labelledby="settings-title">
      <h1 id="settings-title" className="page__title">
        الإعدادات
      </h1>
      <div className="rule" aria-hidden="true" />
      <ul className="group">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="row row--link">
              <span className="row__text">{label}</span>
              <ChevronIcon size={18} className="row__chev" />
            </Link>
          </li>
        ))}
      </ul>
      <ClearFavorites />
      <p className="updated">لا يحتاج استخدام بانيفو إلى حساب. المحفوظات تبقى على جهازك فقط.</p>
    </section>
  );
}
