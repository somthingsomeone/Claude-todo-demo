"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { activeIndex, NAV_ITEMS } from "./BottomNav";

/** The top bar's end: «ما هو بانيفو؟», and the three tabs from 64rem up (the floating tab bar carries them below that). */
export function TopNav() {
  const pathname = usePathname();
  const active = activeIndex(pathname);
  return (
    <div className="topbar__end">
      <nav className="topbar__tabs" aria-label="التنقل الرئيسي">
        {NAV_ITEMS.map(({ href, label }, i) => (
          <Link
            key={href}
            href={href}
            className="topbar__tab"
            aria-current={i === active ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      <Link href="/intro" className="more">
        ما هو بانيفو؟
      </Link>
    </div>
  );
}
