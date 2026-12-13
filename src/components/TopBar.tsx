import Link from "next/link";
import { TopNav } from "./TopNav";
import { Wordmark } from "@/components/Wordmark";

/**
 * Glass top bar: the wordmark (supplied artwork, untouched) at the start; at the end a link for
 * first-time visitors. On wide screens it also carries the three tabs.
 */
export function TopBar() {
  return (
    <header className="topbar glass">
      <div className="wrap topbar__inner">
        <Link href="/" className="topbar__brand" aria-label="بانيفو — الرئيسية">
          <Wordmark />
        </Link>
        <TopNav />
      </div>
    </header>
  );
}
